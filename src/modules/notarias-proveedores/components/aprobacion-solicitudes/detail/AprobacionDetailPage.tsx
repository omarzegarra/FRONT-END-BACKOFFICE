"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Dialog, IconButton, CircularProgress, FormControl, InputLabel, Select, MenuItem } from "@mui/material";
import {
  BackArrow,
  ReceiptEditIcon,
  UserOutlineIcon,
  DocumentDownloadIcon,
  FilePageIcon,
  DownloadLineIcon,
} from "@global/icons";
import { useAprobacionDetail } from "modules/notarias-proveedores/hooks/useAprobacionDetail";
import { downloadAdjuntoSolicitud, downloadAdjuntoProveedor, downloadAdjuntoRechazo, previewAdjuntoSolicitud, previewAdjuntoProveedor, previewAdjuntoRechazo } from "modules/notarias-proveedores/services/solicitud.service";
import { RechazoModal } from "../rechazo/RechazoModal";
import { ConfirmAprobacionModal } from "./ConfirmAprobacionModal";

type PendingAction = null | "aprobar" | "aprobarLegal" | "aprobarAdmin";

const formatFecha = (fecha: string | undefined | null) => {
  if (!fecha) return "-";
  const d = new Date(fecha);
  if (isNaN(d.getTime())) return fecha;
  const yyyy = d.getFullYear();
  if (yyyy <= 1900) return "-";
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  return `${dd}-${mm}-${yyyy}`;
};

const formatCurrencyPeru = (amount: number | string | undefined | null) => {
  const value = Number(amount);
  if (!isFinite(value)) return "0.00";
  return new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);
};

const ESTADO_BADGE: Record<number, { label: string; classes: string }> = {
  1: { label: "Pendiente", classes: "bg-[#FDF6D8] text-[#CA8A04]" },
  2: { label: "Atendido", classes: "bg-[#EBF7FF] text-[#1164E7]" },
  3: { label: "Facturado", classes: "bg-[#F3F4F6] text-[#374151]" },
  4: { label: "Pagado", classes: "bg-[#E7F7EE] text-[#12AC59]" },
  5: { label: "Rechazado", classes: "bg-[#FDE6E6] text-[#EC0000]" },
};

const SidebarCard = ({
  icon,
  title,
  subtitle,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) => (
  <div className="bg-white rounded-xl border border-[#E7E9EB] p-4">
    <div className="flex items-center gap-3 pb-3 border-b border-[#E7E9EB]">
      <div className="w-9 h-9 rounded-lg bg-[#EBF7FF] flex items-center justify-center">{icon}</div>
      <div>
        <p className="text-[#14205B] font-semibold text-sm leading-tight">{title}</p>
        {subtitle && <p className="text-xs text-gray-400">{subtitle}</p>}
      </div>
    </div>
    <div className="pt-3 space-y-2 text-sm">{children}</div>
  </div>
);

const Field = ({ label, value }: { label: string; value?: string | null }) => (
  <div>
    <p className="text-xs text-gray-400">{label}</p>
    <p className="text-sm text-[#14205B] font-medium">{value || "-"}</p>
  </div>
);

interface AprobacionDetailPageProps {
  readOnly?: boolean;
}

export const AprobacionDetailPage = ({ readOnly = false }: AprobacionDetailPageProps = {}) => {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const idSolicitud = Number(params?.id ?? 0);

  const handleBack = () => router.back();

  const {
    comprobante,
    isFetching,
    estadoCompleto,
    selectedEntorno,
    setSelectedEntorno,
    openRechazoDialog,
    setOpenRechazoDialog,
    handleAprobar,
    handleAprobarLegal,
    handleAprobarAdmin,
    handleRechazar,
    isAprobando,
    isRechazando,
  } = useAprobacionDetail(idSolicitud, handleBack);

  const [pendingAction, setPendingAction] = useState<PendingAction>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewName, setPreviewName] = useState<string>("");

  const runPendingAction = () => {
    if (pendingAction === "aprobar") handleAprobar();
    else if (pendingAction === "aprobarLegal") handleAprobarLegal();
    else if (pendingAction === "aprobarAdmin") handleAprobarAdmin();
    setPendingAction(null);
  };

  const empresaId = comprobante?.empresaId;
  const clienteFacturaId = comprobante?.clienteFacturaId;
  const estadoSolicitud = Number(comprobante?.estadoSolicitud ?? 0);
  const pagosRegistrales = comprobante?.pagosRegistrales ?? [];
  const hasPagosRegistrales = pagosRegistrales.length > 0;
  const hasComprobante = Number(comprobante?.clTotal ?? 0) > 0 ||
    (comprobante?.listaComprobantePagoDetalle?.length ?? 0) > 0;
  const totalPagosRegistrales = pagosRegistrales.reduce(
    (acc, p: any) => acc + (Number(p.importe) || 0),
    0
  );
  const totalComprobante = Number(comprobante?.clTotal ?? 0);
  const importeTotal =
    hasComprobante && hasPagosRegistrales
      ? totalComprobante + totalPagosRegistrales
      : hasPagosRegistrales
        ? totalPagosRegistrales
        : totalComprobante;
  const monedaPagos =
    (pagosRegistrales[0] as any)?.moneda ?? comprobante?.clMoneda ?? "";
  const sameEmpresaCliente = empresaId === clienteFacturaId;
  const isCorfid = String(empresaId) === "66";
  // En readOnly (vista desde Confirmar Pago) se muestra todo el detalle del comprobante,
  // ignorando el filtro Corfid que oculta secciones en el flujo de aprobación.
  const showInvoiceBlock =
    readOnly
      ? Number(comprobante?.estado) !== 5
      : (!isCorfid || estadoCompleto === 2 || (isCorfid && String(clienteFacturaId) === "66")) &&
        Number(comprobante?.estado) !== 5;

  const badge = ESTADO_BADGE[estadoSolicitud] ?? ESTADO_BADGE[1];

  const handleDownload = async (name: string) => {
    try {
      const res: any = await downloadAdjuntoSolicitud(name);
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
      /* noop */
    }
  };

  const resolveBlob = (res: any, name: string): Blob => {
    const raw: Blob = res?.data ?? res;
    const ext = name.split(".").pop()?.toLowerCase() ?? "";
    const mimeMap: Record<string, string> = { pdf: "application/pdf", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif", webp: "image/webp" };
    const mime = mimeMap[ext] || raw.type || "application/octet-stream";
    return raw.type === mime ? raw : new Blob([raw], { type: mime });
  };

  const handlePreview = async (name: string) => {
    try {
      const isDocx = /\.docx$/i.test(name);
      const res: any = isDocx ? await previewAdjuntoSolicitud(name) : await downloadAdjuntoSolicitud(name);
      const effectiveName = isDocx ? name.replace(/\.docx$/i, ".pdf") : name;
      const url = window.URL.createObjectURL(resolveBlob(res, effectiveName));
      setPreviewName(name);
      setPreviewUrl(url);
    } catch {
      /* noop */
    }
  };

  const handleDownloadProveedor = async (idEntregable: number, idAttachment: number, name: string) => {
    try {
      const res: any = await downloadAdjuntoProveedor(idEntregable, idAttachment, name);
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
      /* noop */
    }
  };

  const handlePreviewProveedor = async (idEntregable: number, idAttachment: number, name: string) => {
    try {
      const isDocx = /\.docx$/i.test(name);
      const res: any = isDocx ? await previewAdjuntoProveedor(idEntregable, idAttachment, name) : await downloadAdjuntoProveedor(idEntregable, idAttachment, name);
      const effectiveName = isDocx ? name.replace(/\.docx$/i, ".pdf") : name;
      const url = window.URL.createObjectURL(resolveBlob(res, effectiveName));
      setPreviewName(name);
      setPreviewUrl(url);
    } catch {
      /* noop */
    }
  };

  const handleDownloadRechazo = async (nombre: string) => {
    try {
      const res: any = await downloadAdjuntoRechazo(nombre);
      const blob = res?.data ?? res;
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = nombre;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch {
      /* noop */
    }
  };

  const handlePreviewRechazo = async (nombre: string) => {
    try {
      const isDocx = /\.docx$/i.test(nombre);
      const res: any = isDocx ? await previewAdjuntoRechazo(nombre) : await downloadAdjuntoRechazo(nombre);
      const effectiveName = isDocx ? nombre.replace(/\.docx$/i, ".pdf") : nombre;
      const url = window.URL.createObjectURL(resolveBlob(res, effectiveName));
      setPreviewName(nombre);
      setPreviewUrl(url);
    } catch {
      /* noop */
    }
  };

  const docCardRow = (file: { name: string }) => (
    <div key={file.name} className="flex items-center justify-between text-sm">
      <span className="text-[#14205B] truncate pr-2">{file.name}</span>
      <div className="flex items-center gap-1">
        <IconButton size="small" title="Ver" onClick={() => handlePreview(file.name)}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g clipPath="url(#clip0_eye_sol)">
              <path d="M14.3626 7.36336C14.5652 7.64758 14.6666 7.78968 14.6666 8.00004C14.6666 8.2104 14.5652 8.3525 14.3626 8.63672C13.4519 9.91375 11.1261 12.6667 7.99992 12.6667C4.87377 12.6667 2.54798 9.91375 1.63728 8.63672C1.43459 8.3525 1.33325 8.2104 1.33325 8.00004C1.33325 7.78968 1.43459 7.64758 1.63728 7.36336C2.54798 6.08634 4.87377 3.33337 7.99992 3.33337C11.1261 3.33337 13.4519 6.08633 14.3626 7.36336Z" stroke="#1164E7" strokeWidth="1.5"/>
              <path d="M9.99976 8C9.99976 6.89543 9.10433 6 7.99976 6C6.89519 6 5.99976 6.89543 5.99976 8C5.99976 9.10457 6.89519 10 7.99976 10C9.10433 10 9.99976 9.10457 9.99976 8Z" stroke="#1164E7" strokeWidth="1.5"/>
            </g>
            <defs>
              <clipPath id="clip0_eye_sol">
                <rect width="16" height="16" fill="white"/>
              </clipPath>
            </defs>
          </svg>
        </IconButton>
        <IconButton size="small" title="Descargar" onClick={() => handleDownload(file.name)}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8.00016 9.66667L8.00016 3M8.00016 9.66667C7.53334 9.66667 6.66118 8.33713 6.3335 8M8.00016 9.66667C8.46698 9.66667 9.33914 8.33713 9.66683 8" stroke="#1164E7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M13.3334 11C13.3334 12.6547 12.9881 13 11.3334 13H4.66675C3.01208 13 2.66675 12.6547 2.66675 11" stroke="#1164E7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </IconButton>
      </div>
    </div>
  );

  const showApproveButton =
    !readOnly &&
    ((estadoCompleto === 1 && sameEmpresaCliente) ||
      (estadoCompleto === 2 && sameEmpresaCliente));

  const showLegalButton = !readOnly && estadoCompleto === 1 && !sameEmpresaCliente;

  const showAdminButton = !readOnly && estadoCompleto === 2 && !sameEmpresaCliente && estadoSolicitud < 3;

  const showRechazar = !readOnly && estadoSolicitud < 3;

  return (
    <div className="w-full p-4 md:p-6">
      {/* Header card */}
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

      {isFetching || !comprobante ? (
        <div className="flex items-center justify-center min-h-[400px]">
          <CircularProgress />
        </div>
      ) : (
        <div className="grid grid-cols-12 gap-4">
          {/* Sidebar */}
          <div className="col-span-12 lg:col-span-3 space-y-4">
            {showInvoiceBlock && (
              <>
                <SidebarCard
                  icon={<ReceiptEditIcon sx={{ fontSize: 18, color: "#1164E7" }} />}
                  title="Datos del Emisor"
                  subtitle="Información del emisor"
                >
                  <Field label="Razón Social del Emisor" value={comprobante.emRazonsoc} />
                  <Field label="RUC" value={comprobante.emRuc} />
                  <Field label="Dirección" value={comprobante.emDireccion} />
                </SidebarCard>

                <SidebarCard
                  icon={<UserOutlineIcon sx={{ fontSize: 18, color: "#1164E7" }} />}
                  title="Datos del Cliente"
                  subtitle="Información del cliente"
                >
                  <Field label="Razón Social del Cliente" value={comprobante.clRazonsoc} />
                  <Field label="RUC" value={comprobante.clRuc} />
                  <Field label="Dirección" value={comprobante.clDireccion} />
                </SidebarCard>
              </>
            )}

            {isCorfid && (
              <SidebarCard
                icon={<UserOutlineIcon sx={{ fontSize: 18, color: "#1164E7" }} />}
                title="Datos de la Notaría"
              >
                <Field label="Nombre del Notario" value={comprobante.nombreNotaria} />
                <Field label="Email del Notario" value={comprobante.emailNotaria} />
              </SidebarCard>
            )}

            <SidebarCard
              icon={<ReceiptEditIcon sx={{ fontSize: 18, color: "#1164E7" }} />}
              title="Documentos adjuntos"
            >
              {(comprobante.documentos ?? []).length === 0 && (
                <p className="text-xs text-gray-400">Sin documentos</p>
              )}
              {(comprobante.documentos ?? []).map(docCardRow)}
            </SidebarCard>

            <SidebarCard
              icon={<ReceiptEditIcon sx={{ fontSize: 18, color: "#1164E7" }} />}
              title="Documentos notaría"
            >
              {(comprobante.documentosprovedor ?? []).length === 0 && (
                <p className="text-xs text-gray-400">Sin documentos</p>
              )}
              {[
                { typeId: 1, label: "Entregable" },
                { typeId: 2, label: "Comprobante XML" },
                { typeId: 3, label: "Comprobante PDF" },
                { typeId: 4, label: "Registrales" },
              ].map(({ typeId, label }) => {
                const docs = (comprobante.documentosprovedor ?? []).filter(
                  (d) => d.attachmentTypeId === typeId
                );
                if (docs.length === 0) return null;
                return (
                  <div key={typeId}>
                    <p className="text-xs text-gray-400 mt-2 mb-1">{label}</p>
                    {docs.map((d) => (
                      <div key={d.id} className="flex items-center justify-between text-sm">
                        <span className="text-[#14205B] truncate pr-2">{d.name}</span>
                        <div className="flex items-center gap-1">
                          {typeId !== 2 && (
                            <IconButton size="small" title="Ver" onClick={() => handlePreviewProveedor(comprobante.idEntregable!, d.id, d.name)}>
                              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g clipPath="url(#clip0_eye_prov)">
                                  <path d="M14.3626 7.36336C14.5652 7.64758 14.6666 7.78968 14.6666 8.00004C14.6666 8.2104 14.5652 8.3525 14.3626 8.63672C13.4519 9.91375 11.1261 12.6667 7.99992 12.6667C4.87377 12.6667 2.54798 9.91375 1.63728 8.63672C1.43459 8.3525 1.33325 8.2104 1.33325 8.00004C1.33325 7.78968 1.43459 7.64758 1.63728 7.36336C2.54798 6.08634 4.87377 3.33337 7.99992 3.33337C11.1261 3.33337 13.4519 6.08633 14.3626 7.36336Z" stroke="#1164E7" strokeWidth="1.5"/>
                                  <path d="M9.99976 8C9.99976 6.89543 9.10433 6 7.99976 6C6.89519 6 5.99976 6.89543 5.99976 8C5.99976 9.10457 6.89519 10 7.99976 10C9.10433 10 9.99976 9.10457 9.99976 8Z" stroke="#1164E7" strokeWidth="1.5"/>
                                </g>
                                <defs><clipPath id="clip0_eye_prov"><rect width="16" height="16" fill="white"/></clipPath></defs>
                              </svg>
                            </IconButton>
                          )}
                          <IconButton size="small" title="Descargar" onClick={() => handleDownloadProveedor(comprobante.idEntregable!, d.id, d.name)}>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M8.00016 9.66667L8.00016 3M8.00016 9.66667C7.53334 9.66667 6.66118 8.33713 6.3335 8M8.00016 9.66667C8.46698 9.66667 9.33914 8.33713 9.66683 8" stroke="#1164E7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                              <path d="M13.3334 11C13.3334 12.6547 12.9881 13 11.3334 13H4.66675C3.01208 13 2.66675 12.6547 2.66675 11" stroke="#1164E7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </IconButton>
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })}
            </SidebarCard>
          </div>

          {/* Main detail */}
          <div className="col-span-12 lg:col-span-9">
            <div className="bg-white rounded-xl border border-[#E7E9EB] p-6">
              {/* Title */}
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h2 className="text-[#14205B] font-bold text-lg">
                    {comprobante.emDocSerie && comprobante.emDocCorrel
                      ? `Factura ${comprobante.emDocSerie}-${comprobante.emDocCorrel}`
                      : "Factura"}
                  </h2>
                </div>
                <span className={`inline-flex items-center justify-center px-4 py-1 rounded-md text-sm font-medium ${badge.classes}`}>
                  {badge.label}
                </span>
              </div>

              <div className="flex flex-wrap gap-6 text-xs text-gray-500 mb-4">
                <span>Emisión: <span className="text-[#14205B] font-medium">{formatFecha(comprobante.clFecemi)}</span></span>
                <span>Vencimiento: <span className="text-[#14205B] font-medium">{formatFecha(comprobante.clFecvto)}</span></span>
                <span>Pago: <span className="text-[#14205B] font-medium">{`${comprobante.clFormpago || "-"}|${comprobante.clMoneda || "-"}`}</span></span>
              </div>

              {/* Sección de rechazo */}
              {estadoSolicitud === 5 && (comprobante.documentosRechazo ?? []).length > 0 && (
                <div className="rounded-xl border border-[#FDE6E6] bg-[#FDE6E6] mb-5 overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 border-b border-[#f5c0c0]">
                    <div className="w-7 h-7 rounded-md bg-[#EC0000] flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xs font-bold leading-none">✕</span>
                    </div>
                    <p className="text-[#EC0000] font-semibold text-sm">Comprobante rechazado</p>
                  </div>
                  <div className="px-4 py-3 space-y-3">
                    {(comprobante.documentosRechazo ?? []).map((doc, i) => (
                      <div key={doc.id ?? i}>
                        {doc.motivo && (
                          <p className="text-sm text-[#14205B] mb-2">
                            <span className="font-medium text-[#EC0000]">Motivo: </span>
                            {doc.motivo}
                          </p>
                        )}
                        {doc.nombre && (
                          <div className="flex items-center justify-between bg-white rounded-lg border border-[#f5c0c0] px-3 py-2">
                            <div className="flex items-center gap-2 min-w-0">
                              <FilePageIcon className="w-4 h-4 text-[#EC0000] flex-shrink-0" />
                              <span className="text-sm text-[#14205B] truncate">{doc.nombre}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <IconButton size="small" title="Ver" onClick={() => handlePreviewRechazo(doc.nombre)}>
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                  <g clipPath="url(#clip0_eye_rch)">
                                    <path d="M14.3626 7.36336C14.5652 7.64758 14.6666 7.78968 14.6666 8.00004C14.6666 8.2104 14.5652 8.3525 14.3626 8.63672C13.4519 9.91375 11.1261 12.6667 7.99992 12.6667C4.87377 12.6667 2.54798 9.91375 1.63728 8.63672C1.43459 8.3525 1.33325 8.2104 1.33325 8.00004C1.33325 7.78968 1.43459 7.64758 1.63728 7.36336C2.54798 6.08634 4.87377 3.33337 7.99992 3.33337C11.1261 3.33337 13.4519 6.08633 14.3626 7.36336Z" stroke="#EC0000" strokeWidth="1.5"/>
                                    <path d="M9.99976 8C9.99976 6.89543 9.10433 6 7.99976 6C6.89519 6 5.99976 6.89543 5.99976 8C5.99976 9.10457 6.89519 10 7.99976 10C9.10433 10 9.99976 9.10457 9.99976 8Z" stroke="#EC0000" strokeWidth="1.5"/>
                                  </g>
                                  <defs><clipPath id="clip0_eye_rch"><rect width="16" height="16" fill="white"/></clipPath></defs>
                                </svg>
                              </IconButton>
                              <IconButton size="small" title="Descargar" onClick={() => handleDownloadRechazo(doc.nombre)}>
                                <DownloadLineIcon className="w-4 h-4 text-[#EC0000]" />
                              </IconButton>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {showInvoiceBlock && (
                <>
                  <p className="text-xs text-gray-500 mb-1">Observaciones:</p>
                  <p className="text-sm text-[#14205B] mb-4">{comprobante.observaciones || "-"}</p>

                  <div className="border border-[#E7E9EB] rounded-lg overflow-hidden mb-6">
                    <table className="w-full text-sm">
                      <thead className="bg-[#EBF7FF] text-[#1164E7]">
                        <tr>
                          <th className="py-2 px-3 text-left font-medium">Item</th>
                          <th className="py-2 px-3 text-left font-medium">Descripción</th>
                          <th className="py-2 px-3 text-left font-medium">Unidad de medida</th>
                          <th className="py-2 px-3 text-left font-medium">Cantidad</th>
                          <th className="py-2 px-3 text-left font-medium">Valor Unitario</th>
                          <th className="py-2 px-3 text-right font-medium">Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {(comprobante.listaComprobantePagoDetalle ?? []).map((row) => (
                          <tr key={row.id} className="border-t border-[#E7E9EB] text-[#14205B]">
                            <td className="py-3 px-3">{row.id}</td>
                            <td className="py-3 px-3">{row.descripcion}</td>
                            <td className="py-3 px-3">{row.unidad}</td>
                            <td className="py-3 px-3">{row.cantidad}</td>
                            <td className="py-3 px-3">{formatCurrencyPeru(row.precioUni)}</td>
                            <td className="py-3 px-3 text-right">{formatCurrencyPeru(row.total)}</td>
                          </tr>
                        ))}
                        {(comprobante.listaComprobantePagoDetalle ?? []).length === 0 && (
                          <tr>
                            <td colSpan={6} className="py-4 text-center text-gray-400">
                              Sin detalle
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </>
              )}

              {showInvoiceBlock && (
                <div className="border border-[#E7E9EB] rounded-lg p-4 mb-4">
                  <p className="text-[#14205B] font-semibold text-sm mb-2">Listado de pagos registrales</p>
                  {pagosRegistrales.length === 0 ? (
                    <p className="text-xs text-gray-400">Sin pagos registrales</p>
                  ) : (
                    <div className="space-y-1">
                      {pagosRegistrales.map((p: any, i) => (
                        <p key={i} className="text-sm text-[#1164E7]">
                          {`${p.ticketNumero ?? ""} - ${p.denoServicio ?? ""} - ${p.moneda ?? ""} ${formatCurrencyPeru(p.importe)}`}
                        </p>
                      ))}
                    </div>
                  )}

                  <div className="mt-4 space-y-2">
                    {[
                      ["Operaciones gravadas:", comprobante.clTotOpeGra],
                      ["Operaciones inafectas:", comprobante.clTotOpeIna],
                      ["Operaciones exoneradas:", comprobante.clTotOpeExo],
                      ["Operaciones gratuitas:", comprobante.clTotOpGrat],
                      ["Descuentos globales:", comprobante.clTotDscts],
                      ["IGV:", comprobante.clIgv],
                    ].map(([label, value]) => (
                      <div key={label as string} className="flex justify-between text-sm">
                        <span className="text-gray-500">{label}</span>
                        <span className="text-[#14205B]">{formatCurrencyPeru(value as any)}</span>
                      </div>
                    ))}
                    <div className="flex justify-between text-sm pt-2 border-t border-[#E7E9EB]">
                      <span className="text-[#14205B] font-semibold">Importe total:</span>
                      <span className="text-[#14205B] font-semibold">
                        {monedaPagos ? `${monedaPagos} ` : ""}
                        {formatCurrencyPeru(importeTotal)}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                {showAdminButton && (
                  <FormControl variant="outlined" size="small" sx={{ minWidth: 280 }}>
                    <InputLabel id="entorno-label">¿Quién realiza el pago?</InputLabel>
                    <Select
                      labelId="entorno-label"
                      value={selectedEntorno}
                      onChange={(e) => setSelectedEntorno(e.target.value)}
                      label="¿Quién realiza el pago?"
                    >
                      {(comprobante.entornos ?? []).map((ent) => (
                        <MenuItem key={ent.id} value={ent.id}>{ent.name}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                )}

                {showRechazar && (
                  <button
                    type="button"
                    onClick={() => setOpenRechazoDialog(true)}
                    disabled={isAprobando}
                    className="px-8 py-2.5 rounded-lg border border-[#EC0000] text-[#EC0000] text-sm font-medium hover:bg-red-50"
                  >
                    Rechazar
                  </button>
                )}

                {showApproveButton && (
                  <button
                    type="button"
                    onClick={() => setPendingAction("aprobar")}
                    disabled={isAprobando}
                    className="px-10 py-2.5 rounded-lg bg-[#1164E7] text-white text-sm font-medium hover:bg-blue-700 disabled:opacity-60 flex items-center justify-center min-w-[140px]"
                  >
                    {isAprobando ? <CircularProgress size={16} sx={{ color: "white" }} /> : "Aprobar"}
                  </button>
                )}

                {showLegalButton && (
                  <button
                    type="button"
                    onClick={() => setPendingAction("aprobarLegal")}
                    disabled={isAprobando}
                    className="px-8 py-2.5 rounded-lg bg-[#1164E7] text-white text-sm font-medium hover:bg-blue-700 disabled:opacity-60 flex items-center justify-center min-w-[160px]"
                  >
                    {isAprobando ? <CircularProgress size={16} sx={{ color: "white" }} /> : "Aprobación legal"}
                  </button>
                )}

                {showAdminButton && (
                  <button
                    type="button"
                    onClick={() => setPendingAction("aprobarAdmin")}
                    disabled={!selectedEntorno || isAprobando}
                    className={`px-8 py-2.5 rounded-lg text-white text-sm font-medium flex items-center justify-center min-w-[200px] ${
                      !selectedEntorno || isAprobando
                        ? "bg-[#A9B0C7] cursor-not-allowed"
                        : "bg-[#1164E7] hover:bg-blue-700"
                    }`}
                  >
                    {isAprobando ? <CircularProgress size={16} sx={{ color: "white" }} /> : "Aprobación administrativa"}
                  </button>
                )}
              </div>

              {/* Post-admin approval: show selected entorno disabled */}
              {estadoCompleto === 2 &&
                Number((comprobante as any)?.idEntorno ?? 0) > 0 &&
                estadoSolicitud > 2 && (
                  <div className="flex justify-end pt-3">
                    <FormControl variant="outlined" size="small" sx={{ minWidth: 280 }} disabled>
                      <InputLabel id="entorno-cancela-label">Cancela:</InputLabel>
                      <Select
                        labelId="entorno-cancela-label"
                        value={(comprobante as any)?.idEntorno ?? ""}
                        label="Cancela:"
                      >
                        {(comprobante.entornos ?? []).map((ent) => (
                          <MenuItem key={ent.id} value={ent.id}>{ent.name}</MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </div>
                )}
            </div>
          </div>
        </div>
      )}

      <RechazoModal
        open={openRechazoDialog}
        onClose={() => setOpenRechazoDialog(false)}
        onConfirm={(comentario, files) => handleRechazar({ comentario, files })}
        isRechazando={isRechazando}
      />

      <ConfirmAprobacionModal
        open={pendingAction !== null}
        onClose={() => setPendingAction(null)}
        onConfirm={runPendingAction}
        isConfirming={isAprobando}
      />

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
