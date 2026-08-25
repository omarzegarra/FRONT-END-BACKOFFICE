"use client";

import { ChangeEvent, DragEvent, useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { CircularProgress, IconButton } from "@mui/material";
import {
  BackArrow,
  ClipFileIcon,
  CloudUploadIcon,
  DocumentTextIcon,
  TrashIcon,
} from "@global/icons";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import {
  confirmarSolicitudPago,
  getSolicitud,
  uploadAdjuntoPago,
} from "modules/notarias-proveedores/services/solicitud.service";

const formatMonto = (value: number) =>
  new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);

const formatFileSize = (bytes: number) => {
  if (bytes < 1024) return `${bytes}b`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)}kb`;
  return `${(bytes / 1024 / 1024).toFixed(2)}mb`;
};

const InfoCard = ({ label, value }: { label: string; value?: string | null }) => (
  <div className="bg-white rounded-xl px-4 py-3 border border-[#E7E9EB]">
    <p className="text-xs text-gray-400 mb-1">{label}</p>
    <p className="text-sm text-[#14205B] font-medium truncate">{value || "-"}</p>
  </div>
);

interface DropZoneProps {
  title: string;
  monto: number;
  pendingFiles: File[];
  existingFiles: { name: string; id?: string; url?: string }[];
  disabled?: boolean;
  onAddFiles: (files: File[]) => void;
  onRemovePending: (index: number) => void;
  onRemoveExisting: (index: number) => void;
}

const DropZone = ({
  title,
  monto,
  pendingFiles,
  existingFiles,
  disabled = false,
  onAddFiles,
  onRemovePending,
  onRemoveExisting,
}: DropZoneProps) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const fileArray = Array.from(e.dataTransfer.files ?? []);
    if (fileArray.length > 0) onAddFiles(fileArray);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const fileArray = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (fileArray.length > 0) onAddFiles(fileArray);
  };

  return (
    <div className={`bg-white rounded-xl p-5 border border-[#E7E9EB] flex-1 ${disabled ? "opacity-50 pointer-events-none" : ""}`}>
      <p className="text-[#14205B] text-xl font-bold mb-4">{title}</p>

      <div className="bg-[#F5F7FF] rounded-lg p-4 mb-4">
        <p className="text-xs text-[#14205B] mb-1">Monto</p>
        <p className="text-[#1164E7] text-2xl font-bold">S/{formatMonto(monto)}</p>
      </div>

      {disabled ? (
        <div className="flex items-center justify-center rounded-lg border border-dashed border-[#D1D5DB] py-10 mb-4">
          <p className="text-sm text-gray-400">No aplica</p>
        </div>
      ) : (
        <label
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`flex flex-col items-center justify-center gap-2 cursor-pointer rounded-lg border border-dashed py-10 mb-4 transition-colors ${
            isDragging ? "bg-[#EBF7FF] border-[#1164E7]" : "bg-white border-[#B2D0FF]"
          }`}
        >
          <CloudUploadIcon sx={{ fontSize: 36, color: "#1164E7" }} />
          <p className="text-[#14205B] font-semibold text-base">Arrastra o sube tus archivos</p>
          <p className="text-xs text-gray-400">Aceptamos .gif, .jpg, and .png</p>
          <input
            type="file"
            multiple
            className="hidden"
            accept=".gif,.jpg,.jpeg,.png,.pdf"
            onChange={handleFileChange}
          />
        </label>
      )}

      {!disabled && (
        <div className="space-y-2">
          {existingFiles.map((file, index) => (
            <div
              key={`ex-${file.name}-${index}`}
              className="flex items-center justify-between gap-3 border border-[#E7E9EB] rounded-lg px-3 py-2"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-lg border border-[#E7E9EB] flex items-center justify-center shrink-0">
                  <DocumentTextIcon sx={{ fontSize: 18, color: "#1164E7" }} />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-[#14205B] truncate">{file.name}</p>
                </div>
              </div>
              <IconButton size="small" onClick={() => onRemoveExisting(index)}>
                <TrashIcon className="w-5 h-5 text-[#EC0000]" />
              </IconButton>
            </div>
          ))}

          {pendingFiles.map((file, index) => (
            <div
              key={`pd-${file.name}-${index}`}
              className="flex items-center justify-between gap-3 border border-[#E7E9EB] rounded-lg px-3 py-2"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-lg border border-[#E7E9EB] flex items-center justify-center shrink-0">
                  <ClipFileIcon sx={{ fontSize: 18, color: "#1164E7" }} />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-[#14205B] truncate">{file.name}</p>
                  <p className="text-xs text-gray-400">{formatFileSize(file.size)}</p>
                </div>
              </div>
              <IconButton size="small" onClick={() => onRemovePending(index)}>
                <TrashIcon className="w-5 h-5 text-[#EC0000]" />
              </IconButton>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export const PagarSolicitudPage = () => {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const idSolicitud = Number(params?.id ?? 0);
  const userCode = useAuthStore((s) => s.code);
  const queryClient = useQueryClient();

  const handleBack = () => router.back();

  const { data: solicitud, isFetching: loading } = useQuery({
    queryKey: ["notarias-solicitud-pago-detail", idSolicitud],
    queryFn: async () => {
      const res = await getSolicitud({ id: idSolicitud });
      return res.data;
    },
    enabled: Boolean(idSolicitud),
  });

  const [registralPending, setRegistralPending] = useState<File[]>([]);
  const [notarialPending, setNotarialPending] = useState<File[]>([]);
  const [existingFiles, setExistingFiles] = useState<{ name: string; id?: string; url?: string }[]>([]);

  const hasComprobantes = (solicitud?.comprobantes ?? []).some((c) => c.id != null);
  const hasPagosRegistrales = (solicitud?.pagosRegistrales ?? []).some((p) => p.id != null);

  useEffect(() => {
    if (solicitud?.pagos) {
      setExistingFiles(solicitud.pagos);
    }
  }, [solicitud?.pagos]);

  const montoComprobante = useMemo(
    () => (solicitud?.comprobantes ?? []).reduce((s, c) => s + Number(c.clTotal ?? 0), 0),
    [solicitud?.comprobantes]
  );
  const montoPagoRegistral = useMemo(
    () => (solicitud?.pagosRegistrales ?? []).reduce((s, p) => s + Number(p.importe ?? 0), 0),
    [solicitud?.pagosRegistrales]
  );

  const confirmarMutation = useMutation({
    mutationFn: async (vars: { files: File[]; existing: { name: string; id?: string; url?: string }[] }) => {
      const uploaded: { name: string; id?: string; url?: string }[] = [];
      for (const file of vars.files) {
        const res: any = await uploadAdjuntoPago(file);
        uploaded.push({ name: res?.data?.name, id: res?.data?.id, url: res?.data?.url });
      }
      return confirmarSolicitudPago({
        id: idSolicitud,
        pagos: [...vars.existing, ...uploaded],
        usuMod: String(userCode ?? "SYSTEM"),
      });
    },
    onSuccess: () => {
      toast.success("Solicitud confirmada correctamente");
      queryClient.invalidateQueries({ queryKey: ["notarias-confirmar-pago-list"] });
      handleBack();
    },
    onError: () => {
      toast.error("Error al confirmar la solicitud");
    },
  });

  const isConfirming = confirmarMutation.isPending;

  const comprobanteOk = !hasComprobantes || (registralPending.length + existingFiles.length > 0);
  const pagoRegistralOk = !hasPagosRegistrales || notarialPending.length > 0;
  const canConfirm = !isConfirming && (hasComprobantes || hasPagosRegistrales) && comprobanteOk && pagoRegistralOk;

  const handleConfirm = () => {
    confirmarMutation.mutate({
      files: [...registralPending, ...notarialPending],
      existing: existingFiles,
    });
  };

  return (
    <div className="w-full p-4 md:p-6">
      <div className="bg-white rounded-[16px] px-6 py-5 mb-4 border border-[#E7E9EB]">
        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={handleBack}
            className="flex items-center gap-2 text-[#14205B] font-semibold text-[18px] leading-[24px] tracking-[-0.6px] w-fit hover:opacity-80"
          >
            <BackArrow sx={{ fontSize: 20 }} />
            Detalle del comprobante de pago #{idSolicitud}
          </button>
          <p className="text-[16px] text-[#14205B] leading-[24px] tracking-[-0.2px]">
            Confirma el pago de la solicitud
          </p>
        </div>
      </div>

      {loading || !solicitud ? (
        <div className="flex items-center justify-center min-h-[400px]">
          <CircularProgress />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-4">
            <InfoCard label="Empresa" value={solicitud.empresa} />
            <InfoCard label="Proveedor" value={solicitud.proveedorIdDesc} />
            <InfoCard label="Cliente a facturar" value={solicitud.clienteFacturaIdDesc} />
            <InfoCard label="RUC" value={solicitud.proveedorRuc} />
          </div>

          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <DropZone
              title="Comprobante"
              monto={montoComprobante}
              disabled={!hasComprobantes}
              pendingFiles={registralPending}
              existingFiles={existingFiles}
              onAddFiles={(files) => setRegistralPending((prev) => [...prev, ...files])}
              onRemovePending={(i) => setRegistralPending((prev) => prev.filter((_, idx) => idx !== i))}
              onRemoveExisting={(i) => setExistingFiles((prev) => prev.filter((_, idx) => idx !== i))}
            />
            <DropZone
              title="Pago registral"
              monto={montoPagoRegistral}
              disabled={!hasPagosRegistrales}
              pendingFiles={notarialPending}
              existingFiles={[]}
              onAddFiles={(files) => setNotarialPending((prev) => [...prev, ...files])}
              onRemovePending={(i) => setNotarialPending((prev) => prev.filter((_, idx) => idx !== i))}
              onRemoveExisting={() => undefined}
            />
          </div>

          <div className="flex justify-center gap-4">
            <CustomButton
              type="button"
              variant="outline"
              sizes="sm"
              onClick={handleBack}
              className="!h-[50px] !min-w-[200px]"
            >
              Cancelar
            </CustomButton>
            <CustomButton
              type="button"
              variant="primary"
              sizes="sm"
              disabled={!canConfirm}
              onClick={handleConfirm}
              className="!h-[50px] !min-w-[200px]"
            >
              {isConfirming ? <CircularProgress size={18} sx={{ color: "white" }} /> : "Confirmar"}
            </CustomButton>
          </div>
        </>
      )}
    </div>
  );
};
