"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { CircularProgress, Dialog, IconButton } from "@mui/material";
import {
  BackArrow,
  DownloadLineIcon,
  EyeOutlineIcon,
  FilePageIcon,
} from "@global/icons";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { downloadAdjuntoPago, getSolicitud } from "modules/notarias-proveedores/services/solicitud.service";

const formatMonto = (value: number) =>
  new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);

const InfoCard = ({ label, value }: { label: string; value?: string | null }) => (
  <div className="bg-white rounded-xl px-4 py-3 border border-[#E7E9EB]">
    <p className="text-xs text-gray-400 mb-1">{label}</p>
    <p className="text-sm text-[#14205B] font-medium truncate">{value || "-"}</p>
  </div>
);

interface FileViewZoneProps {
  title: string;
  monto: number;
  files: { name: string }[];
  disabled?: boolean;
  onDownload: (name: string) => void;
  onPreview: (name: string) => void;
}

const FileViewZone = ({ title, monto, files, disabled = false, onDownload, onPreview }: FileViewZoneProps) => (
  <div className={`bg-white rounded-xl p-5 border border-[#E7E9EB] flex-1 ${disabled ? "opacity-50" : ""}`}>
    <p className="text-[#14205B] text-xl font-bold mb-4">{title}</p>

    <div className="rounded-lg p-4 mb-4" style={{ background: "#F0F4FA" }}>
      <p className="text-xs text-[#6B7A9A] mb-1">Monto</p>
      <p className="text-[#1164E7] text-2xl font-bold">S/{formatMonto(monto)}</p>
    </div>

    <div className="space-y-2">
      {disabled ? (
        <p className="text-sm text-gray-400 text-center py-4">No aplica</p>
      ) : files.length === 0 ? (
        <p className="text-sm text-gray-400 text-center py-4">Sin archivos adjuntos</p>
      ) : null}
      {!disabled && files.map((file, index) => (
        <div
          key={`${file.name}-${index}`}
          className="flex items-center justify-between gap-3 border border-[#E7E9EB] rounded-lg px-3 py-2"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-[#EEF3FF] flex items-center justify-center shrink-0">
              <FilePageIcon className="w-[18px] h-[18px] text-[#1164E7]" />
            </div>
            <div className="min-w-0">
              <p className="text-sm text-[#14205B] truncate">{file.name}</p>
              <p className="text-xs text-gray-400">28.50kb</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <IconButton size="small" title="Ver" onClick={() => onPreview(file.name)}>
              <EyeOutlineIcon sx={{ fontSize: 20, color: "#1164E7" }} />
            </IconButton>
            <IconButton size="small" title="Descargar" onClick={() => onDownload(file.name)}>
              <DownloadLineIcon className="w-5 h-5 text-[#1164E7]" />
            </IconButton>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const resolveBlob = (res: any, name: string): Blob => {
  const raw: Blob = res?.data ?? res;
  const ext = name.split(".").pop()?.toLowerCase() ?? "";
  const mimeMap: Record<string, string> = { pdf: "application/pdf", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif", webp: "image/webp" };
  const mime = mimeMap[ext] || raw.type || "application/octet-stream";
  return raw.type === mime ? raw : new Blob([raw], { type: mime });
};

export const VistaPagoPage = () => {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const idSolicitud = Number(params?.id ?? 0);

  const handleBack = () => router.back();

  const { data: solicitud, isFetching: loading } = useQuery({
    queryKey: ["notarias-solicitud-pago-detail", idSolicitud],
    queryFn: async () => {
      const res = await getSolicitud({ id: idSolicitud });
      return res.data;
    },
    enabled: Boolean(idSolicitud),
  });

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewName, setPreviewName] = useState<string>("");

  const handleDownload = async (name: string) => {
    try {
      const res: any = await downloadAdjuntoPago(name);
      const blob = res?.data ?? res;
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch {
      toast.error("Error al descargar el archivo");
    }
  };

  const handlePreview = async (name: string) => {
    try {
      const res: any = await downloadAdjuntoPago(name);
      const url = window.URL.createObjectURL(resolveBlob(res, name));
      setPreviewName(name);
      setPreviewUrl(url);
    } catch {
      /* noop */
    }
  };

  const hasComprobantes = (solicitud?.comprobantes ?? []).some((c) => c.id != null);
  const hasPagosRegistrales = (solicitud?.pagosRegistrales ?? []).some((p) => p.id != null);

  const montoComprobante = (solicitud?.comprobantes ?? []).reduce((s, c) => s + Number(c.clTotal ?? 0), 0);
  const montoPagoRegistral = (solicitud?.pagosRegistrales ?? []).reduce((s, p) => s + Number(p.importe ?? 0), 0);

  const pagos = solicitud?.pagos ?? [];

  let comprobanteFiles: typeof pagos = [];
  let pagoRegistralFiles: typeof pagos = [];

  if (hasComprobantes && hasPagosRegistrales) {
    const mitad = Math.ceil(pagos.length / 2);
    comprobanteFiles = pagos.slice(0, mitad);
    pagoRegistralFiles = pagos.slice(mitad);
  } else if (hasComprobantes) {
    comprobanteFiles = pagos;
  } else {
    pagoRegistralFiles = pagos;
  }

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
            Visualiza el detalle de la solicitud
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
            <FileViewZone
              title="Comprobante"
              monto={montoComprobante}
              files={comprobanteFiles}
              disabled={!hasComprobantes}
              onDownload={handleDownload}
              onPreview={handlePreview}
            />
            <FileViewZone
              title="Pago registral"
              monto={montoPagoRegistral}
              files={pagoRegistralFiles}
              disabled={!hasPagosRegistrales}
              onDownload={handleDownload}
              onPreview={handlePreview}
            />
          </div>

          <div className="flex justify-center">
            <CustomButton
              type="button"
              variant="outline"
              sizes="sm"
              onClick={handleBack}
              className="!h-[50px] !min-w-[200px]"
            >
              Volver
            </CustomButton>
          </div>
        </>
      )}

      <Dialog
        open={!!previewUrl}
        onClose={() => { window.URL.revokeObjectURL(previewUrl!); setPreviewUrl(null); }}
        maxWidth="lg"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3, overflow: "hidden", height: "90vh", display: "flex", flexDirection: "column" } }}
      >
        <div className="flex items-center justify-between px-5 py-3 border-b border-[#E7E9EB]">
          <p className="text-[#14205B] font-semibold text-sm truncate pr-4">{previewName}</p>
          <button
            type="button"
            onClick={() => { window.URL.revokeObjectURL(previewUrl!); setPreviewUrl(null); }}
            className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-500 text-lg leading-none"
          >
            ✕
          </button>
        </div>
        <div className="flex-1 overflow-hidden">
          {previewUrl && (
            /\.(jpg|jpeg|png|gif|bmp|webp)$/i.test(previewName) ? (
              <img src={previewUrl} alt={previewName} className="w-full h-full object-contain" />
            ) : (
              <iframe src={previewUrl} title={previewName} className="w-full h-full border-0" />
            )
          )}
        </div>
      </Dialog>
    </div>
  );
};
