"use client";

import { Dialog, DialogContent, IconButton } from "@mui/material";
import { useEffect, useMemo, useState } from "react";
import { CustomSelectStandalone } from "@ui/Atoms/CustomSelectStandalone/CustomSelectStandalone";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CloseTransparentIcon } from "@global/icons";
import {
  useBancosByPagador,
  useCuentasPagador,
} from "modules/notarias-proveedores/hooks/usePagosMasivos";

interface Props {
  open: boolean;
  onClose: () => void;
  comprobantes: string[];
  pagadorId: number | null;
  libreria?: string;
  isLoading?: boolean;
  onConfirm: (bancoId: number, cuentaCodigo: string, cuentaDesc: string) => void;
}

export const PagoMasivoConfirmModal = ({
  open,
  onClose,
  comprobantes,
  pagadorId,
  libreria,
  isLoading,
  onConfirm,
}: Props) => {
  const [bancoId, setBancoId] = useState<number | null>(null);
  const [cuentaCodigo, setCuentaCodigo] = useState<string>("");

  const { data: bancos = [], isFetching: loadingBancos } = useBancosByPagador(pagadorId);
  const { data: cuentas = [], isFetching: loadingCuentas } = useCuentasPagador(libreria, bancoId);

  useEffect(() => {
    if (!open) {
      setBancoId(null);
      setCuentaCodigo("");
    }
  }, [open]);

  useEffect(() => {
    setCuentaCodigo("");
  }, [bancoId]);

  const cuentaDesc = useMemo(
    () => cuentas.find((c) => c.codigo === cuentaCodigo)?.descripcion ?? "",
    [cuentas, cuentaCodigo]
  );

  const canConfirm = Boolean(bancoId && cuentaCodigo);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{ sx: { borderRadius: "16px", p: 1 } }}
    >
      <div className="flex justify-end px-2 pt-2">
        <IconButton onClick={onClose} size="small">
          <CloseTransparentIcon sx={{ fontSize: 28, color: "#14205B" }} />
        </IconButton>
      </div>

      <DialogContent sx={{ px: 4, pb: 4 }}>
        <h2 className="text-[#14205B] text-2xl font-bold text-center mb-4">Confirmación</h2>

        <p className="text-center text-[#14205B] mb-6 text-base">
          ¿Está seguro de procesar los siguientes comprobantes:{" "}
          <span className="font-medium">{comprobantes.join(", ")}</span>?
        </p>

        <div className="space-y-4">
          <CustomSelectStandalone
            label="Banco"
            width="100%"
            value={bancoId != null ? String(bancoId) : ""}
            onChange={(v) => setBancoId(v ? Number(v) : null)}
            options={bancos.map((b) => ({ value: String(b.id), label: b.label.trim() }))}
            isLoading={loadingBancos}
          />

          <CustomSelectStandalone
            label="Cuenta"
            width="100%"
            value={cuentaCodigo}
            onChange={(v) => setCuentaCodigo(v)}
            options={cuentas.map((c) => ({ value: c.codigo, label: c.descripcion }))}
            isLoading={loadingCuentas}
            disabled={!bancoId}
          />
        </div>

        <div className="flex gap-3 mt-6">
          <CustomButton
            type="button"
            variant="outline"
            sizes="sm"
            onClick={onClose}
            className="flex-1 !h-[50px]"
          >
            Cancelar
          </CustomButton>
          <CustomButton
            type="button"
            variant="primary"
            sizes="sm"
            disabled={!canConfirm || isLoading}
            onClick={() => bancoId && onConfirm(bancoId, cuentaCodigo, cuentaDesc)}
            className="flex-1 !h-[50px]"
          >
            {isLoading ? "Procesando..." : "Procesar"}
          </CustomButton>
        </div>
      </DialogContent>
    </Dialog>
  );
};
