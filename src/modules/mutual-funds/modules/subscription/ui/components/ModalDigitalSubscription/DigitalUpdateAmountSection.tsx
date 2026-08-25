import { useEffect, useRef } from "react";
import { Control } from "react-hook-form";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CheckAproveIcon } from "@global/icons/CheckAproveIcon";
import { WarningIcon } from "@global/icons";
import { MONTO_MINIMO_VALIDACION } from "modules/mutual-funds/const";
import { DigitalValidationFormValues } from "../../../interfaces/digital-subscription.interface";

interface Props {
    control: Control<DigitalValidationFormValues>;
    isMontoValidado: boolean;
    isMontoValido: boolean;
    isValidarEnabled: boolean;
    onValidar: () => void;
    /** Confirmar (validación verde) o Devolver (validación roja) */
    onAction: () => void;
}

/**
 * Card "Actualizar monto": se muestra al presionar "Confirmar" con
 * "Actualizar monto registrado" seleccionado (la vista hace scroll a la card).
 * - "Validar" ejecuta el método Validar Monto (> S/ 10 000 = verde, sino rojo).
 * - Tras validar, el input queda no editable y "Validar" se deshabilita.
 * - El botón final refleja el resultado: verde -> "Confirmar", rojo -> "Devolver".
 */
export const DigitalUpdateAmountSection = ({
    control,
    isMontoValidado,
    isMontoValido,
    isValidarEnabled,
    onValidar,
    onAction,
}: Props) => {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, []);

    const actionLabel = (!isMontoValidado || isMontoValido) ? "Confirmar" : "Devolver";

    return (
        <section
            ref={sectionRef}
            className="rounded-2xl border border-zinc-400 border-opacity-50 w-full py-4 px-4 space-y-4"
        >
            <h3 className="font-bold text-xl">Actualizar monto:</h3>

            <div className="flex items-start gap-x-4">
                <div className="flex-1">
                    <CustomInput
                        control={control}
                        name="montoAbonado"
                        label="Monto abonado"
                        type="number"
                        currencySymbol="S/"
                        disabled={isMontoValidado}
                    />
                </div>
                <CustomButton
                    type="button"
                    variant="outline"
                    className="h-[48px] shrink-0"
                    disabled={!isValidarEnabled}
                    onClick={onValidar}
                >
                    Validar
                </CustomButton>
            </div>

            {isMontoValidado && (
                <div
                    className={`flex items-center gap-x-2 text-sm font-medium ${
                        isMontoValido ? "text-[#12AC59]" : "text-[#CC1818]"
                    }`}
                >
                    {isMontoValido ? (
                        <CheckAproveIcon size={20} iconColor="#12AC59" />
                    ) : (
                        <WarningIcon className="!text-[20px]" />
                    )}
                    <span>
                        {isMontoValido
                            ? `El monto ingresado es mayor al monto mínimo (S/ ${MONTO_MINIMO_VALIDACION.toLocaleString("es-PE")}).`
                            : `El monto ingresado es menor o igual al monto mínimo (S/ ${MONTO_MINIMO_VALIDACION.toLocaleString("es-PE")}).`}
                    </span>
                </div>
            )}

            <CustomButton
                type="button"
                variant={actionLabel === "Devolver" ? "danger" : "primary"}
                className="w-full"
                disabled={!isMontoValidado}
                onClick={onAction}
            >
                {actionLabel}
            </CustomButton>
        </section>
    );
};
