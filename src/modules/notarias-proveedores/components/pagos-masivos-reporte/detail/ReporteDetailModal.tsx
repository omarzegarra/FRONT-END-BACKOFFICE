"use client";

import { useState, useEffect } from "react";
import { CircularProgress, Dialog, IconButton } from "@mui/material";
import {
  CloseTransparentIcon,
  DownloadLineIcon,
  EyeOutlineIcon,
  FilePageIcon,
} from "@global/icons";
import { IPagoMasivoReporteItem } from "modules/notarias-proveedores/interfaces/response/solicitud.interface";
import {
  downloadAdjuntoPago,
  downloadAdjuntoProveedor,
  getComprobantePago,
  previewAdjuntoProveedor,
} from "modules/notarias-proveedores/services/solicitud.service";

const formatCurrency = (amount: number | string) =>
  new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Number(amount) || 0);

const resolveBlob = (res: any, name: string): Blob => {
  const raw: Blob = res?.data ?? res;
  const ext = name.split(".").pop()?.toLowerCase() ?? "";
  const mimeMap: Record<string, string> = {
    pdf: "application/pdf",
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    gif: "image/gif",
    webp: "image/webp",
  };
  const mime = mimeMap[ext] || raw.type || "application/octet-stream";
  return raw.type === mime ? raw : new Blob([raw], { type: mime });
};

interface NotariaDoc {
  id: number;
  name: string;
  attachmentTypeId?: number;
}

interface NotariaEntry {
  idEntregable: number;
  docs: NotariaDoc[];
}

interface Props {
  row: IPagoMasivoReporteItem | null;
  onClose: () => void;
}

export const ReporteDetailModal = ({ row, onClose }: Props) => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewName, setPreviewName] = useState<string>("");
  const [loadingFile, setLoadingFile] = useState<string | null>(null);
  const [notariaMap, setNotariaMap] = useState<Record<string, NotariaEntry>>({});
  const [loadingNotaria, setLoadingNotaria] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!row?.detalle?.length) return;
    setNotariaMap({});
    const uniqueIds = [...new Set(
      row.detalle.filter((d) => d.tipoPago === "COMPRAS" && d.idSolitud).map((d) => d.idSolitud)
    )];
    if (!uniqueIds.length) return;
    setLoadingNotaria(Object.fromEntries(uniqueIds.map((id) => [id, true])));
    uniqueIds.forEach(async (id) => {
      try {
        const res = await getComprobantePago(Number(id));
        const data: any = (res as any)?.data ?? res;
        const docs: NotariaDoc[] = ((data?.documentosprovedor as NotariaDoc[]) ?? []).filter(
          (d) => d.attachmentTypeId === 3
        );
        setNotariaMap((prev) => ({ ...prev, [id]: { idEntregable: data?.idEntregable ?? 0, docs } }));
      } catch {
        // noop
      } finally {
        setLoadingNotaria((prev) => ({ ...prev, [id]: false }));
      }
    });
  }, [row]);

  const handlePreview = async (nombre: string) => {
    setLoadingFile(nombre);
    try {
      const res = await downloadAdjuntoPago(nombre);
      const blob = resolveBlob(res, nombre);
      const url = window.URL.createObjectURL(blob);
      setPreviewName(nombre);
      setPreviewUrl(url);
    } catch {
      // noop
    } finally {
      setLoadingFile(null);
    }
  };

  const handleDownload = async (nombre: string) => {
    setLoadingFile(nombre);
    try {
      const res = await downloadAdjuntoPago(nombre);
      const blob = resolveBlob(res, nombre);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = nombre;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch {
      // noop
    } finally {
      setLoadingFile(null);
    }
  };

  const handleDownloadNotaria = async (idEntregable: number, idAttachment: number, name: string) => {
    const key = `notaria-dl-${idAttachment}`;
    setLoadingFile(key);
    try {
      const res: any = await downloadAdjuntoProveedor(idEntregable, idAttachment, name);
      const blob = resolveBlob(res, name);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch {
      // noop
    } finally {
      setLoadingFile(null);
    }
  };

  const handlePreviewNotaria = async (idEntregable: number, idAttachment: number, name: string) => {
    const key = `notaria-${idAttachment}`;
    setLoadingFile(key);
    try {
      const res: any = await previewAdjuntoProveedor(idEntregable, idAttachment, name);
      const blob = resolveBlob(res, name);
      const url = window.URL.createObjectURL(blob);
      setPreviewName(name);
      setPreviewUrl(url);
    } catch {
      // noop
    } finally {
      setLoadingFile(null);
    }
  };

  const handleClosePreview = () => {
    if (previewUrl) window.URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setPreviewName("");
  };

  const handleClose = () => {
    handleClosePreview();
    onClose();
  };

  return (
    <>
      <Dialog
        open={Boolean(row)}
        onClose={handleClose}
        maxWidth="md"
        fullWidth
        PaperProps={{ sx: { borderRadius: "16px", p: 1 } }}
      >
        <div className="flex justify-end px-2 pt-2">
          <IconButton onClick={handleClose} size="small">
            <CloseTransparentIcon sx={{ fontSize: 28, color: "#14205B" }} />
          </IconButton>
        </div>

        <div className="px-6 pb-6">
          <h2 className="text-[#14205B] text-xl font-bold mb-0.5">{row?.descProveedor}</h2>
          <p className="text-sm text-gray-400 mb-5">RUC: {row?.ruc}</p>

          <div className="space-y-3">
            {row?.detalle?.map((det, idx) => {
              const notaria = det.idSolitud ? notariaMap[det.idSolitud] : undefined;
              return (
                <div key={det.id} className="border border-[#E7E9EB] rounded-xl p-4">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs bg-[#EBF7FF] text-[#1164E7] font-medium px-2 py-0.5 rounded-full">
                          #{idx + 1}
                        </span>
                        {det.tipoPago && (
                          <span className="text-xs text-gray-400">{det.tipoPago}</span>
                        )}
                      </div>
                      <p className="text-sm text-[#14205B] font-semibold">{det.comprobante}</p>
                      {det.descripcion && (
                        <p className="text-xs text-gray-500 mt-0.5">{det.descripcion}</p>
                      )}
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-xs text-gray-400">Total</p>
                      <p className="text-sm font-bold text-[#14205B]">
                        {det.moneda} {formatCurrency(det.total)}
                      </p>
                    </div>
                  </div>

                  {det.nombrepdf?.trim() && (
                    <div className="flex items-center justify-between gap-3 border border-[#E7E9EB] rounded-lg px-3 py-2 bg-[#FAFAFA]">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-[#EEF3FF] flex items-center justify-center shrink-0">
                          <FilePageIcon className="w-4 h-4 text-[#1164E7]" />
                        </div>
                        <p className="text-sm text-[#14205B] truncate">{det.nombrepdf}</p>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        {loadingFile === det.nombrepdf ? (
                          <CircularProgress size={18} sx={{ color: "#1164E7" }} />
                        ) : (
                          <>
                            <IconButton
                              size="small"
                              title="Previsualizar"
                              onClick={() => handlePreview(det.nombrepdf)}
                            >
                              <EyeOutlineIcon sx={{ fontSize: 20, color: "#1164E7" }} />
                            </IconButton>
                            <IconButton
                              size="small"
                              title="Descargar"
                              onClick={() => handleDownload(det.nombrepdf)}
                            >
                              <DownloadLineIcon className="w-5 h-5 text-[#1164E7]" />
                            </IconButton>
                          </>
                        )}
                      </div>
                    </div>
                  )}

                  {det.tipoPago === "COMPRAS" && det.idSolitud && loadingNotaria[det.idSolitud] && (
                    <div className="mt-3 flex items-center gap-2">
                      <CircularProgress size={14} sx={{ color: "#1164E7" }} />
                      <p className="text-xs text-gray-400">Cargando comprobante notaria...</p>
                    </div>
                  )}

                  {det.tipoPago === "COMPRAS" && det.idSolitud && notaria && (
                    <div className="mt-3">
                      <p className="text-xs text-gray-400 mb-2">Comprobante Notaria</p>
                      {notaria.docs.length === 0 ? (
                        <div className="flex items-center gap-2 border border-[#E7E9EB] rounded-lg px-3 py-2 bg-[#FAFAFA]">
                          <div className="w-8 h-8 rounded-lg bg-[#FFF4EC] flex items-center justify-center shrink-0">
                            <FilePageIcon className="w-4 h-4 text-[#F07A30]" />
                          </div>
                          <p className="text-sm text-gray-400">
                            No se encontró el comprobante de la solicitud #{det.idSolitud}
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          {notaria.docs.map((doc) => (
                            <div
                              key={doc.id}
                              className="flex items-center justify-between gap-3 border border-[#D1F5E8] rounded-lg px-3 py-2 bg-[#F0FBF6]"
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <div className="w-8 h-8 rounded-lg bg-[#D1F5E8] flex items-center justify-center shrink-0">
                                  <FilePageIcon className="w-4 h-4 text-[#0EA672]" />
                                </div>
                                <p className="text-sm text-[#14205B] truncate">{doc.name}</p>
                              </div>
                              <div className="flex items-center gap-1 shrink-0">
                                {loadingFile === `notaria-${doc.id}` || loadingFile === `notaria-dl-${doc.id}` ? (
                                  <CircularProgress size={18} sx={{ color: "#0EA672" }} />
                                ) : (
                                  <>
                                    <IconButton
                                      size="small"
                                      title="Previsualizar"
                                      onClick={() => handlePreviewNotaria(notaria.idEntregable, doc.id, doc.name)}
                                    >
                                      <EyeOutlineIcon sx={{ fontSize: 20, color: "#0EA672" }} />
                                    </IconButton>
                                    <IconButton
                                      size="small"
                                      title="Descargar"
                                      onClick={() => handleDownloadNotaria(notaria.idEntregable, doc.id, doc.name)}
                                    >
                                      <DownloadLineIcon className="w-5 h-5 text-[#0EA672]" />
                                    </IconButton>
                                  </>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            {(!row?.detalle || row.detalle.length === 0) && (
              <p className="text-center text-sm text-gray-400 py-6">Sin detalle disponible</p>
            )}
          </div>
        </div>
      </Dialog>

      <Dialog
        open={Boolean(previewUrl)}
        onClose={handleClosePreview}
        maxWidth="lg"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            overflow: "hidden",
            height: "90vh",
            display: "flex",
            flexDirection: "column",
          },
        }}
      >
        <div className="flex items-center justify-between px-5 py-3 border-b border-[#E7E9EB]">
          <p className="text-[#14205B] font-semibold text-sm truncate pr-4">{previewName}</p>
          <button
            type="button"
            onClick={handleClosePreview}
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
    </>
  );
};
