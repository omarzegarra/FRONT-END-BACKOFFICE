"use client";

import { useRef } from "react";
import { Typography } from "@mui/material";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomSearchSelectForms } from "@ui/Atoms/CustomSearchSelectForm/CustomSearchSelectForms";
import { CircleCheckIcon } from "@global/icons/CircleCheckIcon";
import { useCambioFuncionario } from "../../provider/CambioFuncionarioProvider";
import { useModalCambioFuncionario } from "./useModalCambioFuncionario";

const OtpBoxes = ({
  otp,
  setOtp,
  disabled,
}: {
  otp: string;
  setOtp: (v: string) => void;
  disabled: boolean;
}) => {
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  const digits = Array.from({ length: 6 }, (_, i) => otp[i] ?? "");

  const handleChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[index] = digit;
    setOtp(next.join(""));
    if (digit && index < 5) refs.current[index + 1]?.focus();
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace") {
      if (digits[index]) {
        const next = [...digits];
        next[index] = "";
        setOtp(next.join(""));
      } else if (index > 0) {
        refs.current[index - 1]?.focus();
      }
    } else if (e.key === "ArrowLeft" && index > 0) {
      refs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < 5) {
      refs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    setOtp(pasted.padEnd(6, "").slice(0, 6).replace(/\s/g, ""));
    setOtp(pasted);
    const focusIndex = Math.min(pasted.length, 5);
    refs.current[focusIndex]?.focus();
  };

  return (
    <div className="flex gap-3 justify-center">
      {digits.map((digit, i) => (
        <input
          key={i}
          ref={(el) => { refs.current[i] = el; }}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={digit}
          disabled={disabled}
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onPaste={handlePaste}
          onFocus={(e) => e.target.select()}
          className="w-12 h-14 border-2 border-[#A3B0D0] rounded-[10px] text-center text-2xl font-mono font-semibold text-[#14205B] bg-white focus:outline-none focus:border-[#14205B] transition-colors disabled:opacity-50"
        />
      ))}
    </div>
  );
};

export const ModalCambioFuncionario = () => {
  const { isModalOpen, modalStep, selectedClients, solicitarData } =
    useCambioFuncionario();

  const {
    control,
    handleSubmit,
    onSolicitar,
    onConfirmar,
    otp,
    setOtp,
    countdown,
    isSolicitando,
    isConfirmando,
    dataFuncionarios,
    isFetchingFuncionarios,
    watchFuncionario,
    handleClose,
  } = useModalCambioFuncionario();

  return (
    <CustomModal open={isModalOpen} onClose={handleClose} width="680px">
      <div className="p-6 pt-10">
        {modalStep === "select" && (
          <>
            <Typography className="!text-[#14205B] !text-lg !font-semibold !mb-4">
              Cambio de Funcionario
            </Typography>

            <div className="mb-4">
              <p className="text-sm text-gray-500 mb-2">
                Clientes seleccionados:{" "}
                <span className="font-semibold text-[#14205B]">
                  {selectedClients.length}
                </span>
              </p>
              <div className="max-h-[200px] overflow-y-auto border border-[#E7E8EB] rounded-[10px]">
                {selectedClients.map((client) => (
                  <div
                    key={client.codigoCorporativo}
                    className="flex items-center px-4 py-2 border-b border-[#E7E8EB] last:border-b-0 text-sm"
                  >
                    <span className="text-[#14205B] font-medium">
                      Cód. Cliente: {client.codigoCliente}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <p className="text-sm font-medium text-[#14205B] mb-1">Nuevo Funcionario</p>
              <CustomSearchSelectForms
                name="funcionario"
                control={control}
                options={dataFuncionarios}
                width="100%"
                isLoading={isFetchingFuncionarios}
                placeholder="Buscar funcionario..."
                disablePortal={false}
              />
            </div>

            <div className="flex gap-3 justify-end">
              <CustomButton
                type="button"
                variant="outline"
                sizes="sm"
                onClick={handleClose}
              >
                Cancelar
              </CustomButton>
              <CustomButton
                type="button"
                variant="primary"
                sizes="sm"
                disabled={!watchFuncionario || isSolicitando}
                onClick={handleSubmit(onSolicitar)}
              >
                {isSolicitando ? "Procesando..." : "Solicitar cambio"}
              </CustomButton>
            </div>
          </>
        )}

        {modalStep === "otp" && (
          <>
            <Typography className="!text-[#14205B] !text-lg !font-semibold !mb-4">
              Verificación OTP
            </Typography>

            <div className="mb-4 text-sm text-gray-600 bg-[#F1F7FF] rounded-[10px] p-4">
              <p>
                Se envió un código OTP al correo:{" "}
                <span className="font-semibold text-[#14205B]">
                  {solicitarData?.correo}
                </span>
              </p>
              <p className="mt-1">
                Clientes a actualizar:{" "}
                <span className="font-semibold text-[#14205B]">
                  {solicitarData?.cantidadClientes}
                </span>
              </p>
            </div>

            <div className="mb-2">
              <label className="text-sm font-medium text-[#14205B] block text-center mb-3">
                Ingresa el código de 6 dígitos
              </label>
              <OtpBoxes otp={otp} setOtp={setOtp} disabled={isConfirmando} />
            </div>

            <div className="mb-6 text-center mt-2">
              {countdown > 0 ? (
                <span className="text-sm text-gray-500">
                  El código expira en{" "}
                  <span className="font-semibold text-red-500">{countdown}s</span>
                </span>
              ) : (
                <span className="text-sm text-red-500 font-semibold">
                  El código ha expirado. Cierre y vuelva a intentarlo.
                </span>
              )}
            </div>

            <div className="flex gap-3 justify-end">
              <CustomButton
                type="button"
                variant="outline"
                sizes="sm"
                onClick={handleClose}
              >
                Cancelar
              </CustomButton>
              <CustomButton
                type="button"
                variant="primary"
                sizes="sm"
                disabled={otp.length !== 6 || countdown === 0 || isConfirmando}
                onClick={onConfirmar}
              >
                {isConfirmando ? "Confirmando..." : "Confirmar"}
              </CustomButton>
            </div>
          </>
        )}

        {modalStep === "success" && (
          <div className="text-center py-12 px-4">
            <CircleCheckIcon sx={{ fontSize: 96, color: "transparent" }} />
            <Typography className="!text-[#14205B] !text-xl !font-bold !mt-4">
              ¡Cambio realizado exitosamente!
            </Typography>
          </div>
        )}
      </div>
    </CustomModal>
  );
};
