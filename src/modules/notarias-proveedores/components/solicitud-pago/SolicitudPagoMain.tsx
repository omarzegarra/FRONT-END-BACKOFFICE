"use client";

import {
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Divider,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Button,
} from "@mui/material";
import { TrashIcon, DocumentDownloadIcon, DocumentUploadIcon, EyeIcon } from "@global/icons";
import { useSolicitudPago } from "modules/notarias-proveedores/hooks/useSolicitudPago";
import { useState } from "react";

export const SolicitudPagoMain = () => {
  const {
    solicitud,
    loading,
    idParam,
    uploadedFiles,
    pendingFiles,
    previewUrl,
    previewName,
    previewOpen,
    handleFileAdd,
    handleRemovePendingFile,
    handleRemoveUploadedFile,
    handleDownload,
    handlePreview,
    closePreview,
    handleConfirmar,
    isConfirming,
    router,
  } = useSolicitudPago();

  const [confirmOpen, setConfirmOpen] = useState(false);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <CircularProgress />
      </div>
    );
  }

  const isEstado3 = solicitud?.estado === 3;

  const stylesLabel = { color: "#1976D2", fontWeight: "bold", fontSize: "0.85rem" };
  const stylesValue = { fontSize: "0.85rem" };

  return (
    <div className="w-full p-4 space-y-4">
      {/* Header */}
      <div className="bg-blue-700 text-white px-4 py-3 rounded-lg">
        <h1 className="font-semibold">Detalle de pagos solicitud #{idParam}</h1>
      </div>

      {/* Datos del solicitante */}
      <div className="bg-white rounded-xl p-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "Empresa", value: solicitud?.empresa },
            { label: "Proveedor", value: solicitud?.proveedorIdDesc },
            { label: "Cliente a facturar", value: solicitud?.clienteFacturaIdDesc },
            { label: "RUC", value: solicitud?.proveedorRuc },
          ].map((item) => (
            <div key={item.label}>
              <p style={stylesLabel}>{item.label}:</p>
              <p style={stylesValue}>{item.value ?? "-"}</p>
            </div>
          ))}
        </div>
      </div>

      <Divider />

      {/* Sección de pagos */}
      <div className="bg-white rounded-xl p-4">
        {(isEstado3 || solicitud?.estado === 4) && (
          <p style={stylesLabel} className="mb-2">
            {isEstado3 ? "Pagos por confirmar" : "Pagos adjuntos"}
          </p>
        )}

        {/* Archivos pendientes */}
        {isEstado3 && pendingFiles.length > 0 && (
          <List dense>
            {pendingFiles.map((file, index) => (
              <ListItem
                key={index}
                secondaryAction={
                  <IconButton edge="end" size="small" onClick={() => handleRemovePendingFile(index)}>
                    <TrashIcon className="w-4 h-4 text-red-600" />
                  </IconButton>
                }
              >
                <ListItemText primary={file.name} primaryTypographyProps={{ fontSize: "0.85rem" }} />
              </ListItem>
            ))}
          </List>
        )}

        {/* Archivos ya subidos */}
        <List dense>
          {uploadedFiles.map((file, index) => (
            <ListItem
              key={index}
              secondaryAction={
                <div className="flex gap-1">
                  {isEstado3 && (
                    <IconButton edge="end" size="small" onClick={() => handleRemoveUploadedFile(index)}>
                      <TrashIcon className="w-4 h-4 text-red-600" />
                    </IconButton>
                  )}
                  <IconButton edge="end" size="small" onClick={() => handleDownload(file.name)}>
                    <DocumentDownloadIcon className="w-4 h-4 text-blue-600" />
                  </IconButton>
                  <IconButton edge="end" size="small" onClick={() => handlePreview(file.name)}>
                    <EyeIcon className="w-4 h-4" />
                  </IconButton>
                </div>
              }
            >
              <ListItemText primary={file.name} primaryTypographyProps={{ fontSize: "0.85rem" }} />
            </ListItem>
          ))}
        </List>

        {uploadedFiles.length === 0 && pendingFiles.length === 0 && (
          <p className="text-sm text-gray-400">No hay archivos adjuntos.</p>
        )}

        {/* Botón cargar documentos */}
        {isEstado3 && (
          <label className="flex items-center gap-2 cursor-pointer w-fit px-4 py-2 mt-3 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
            <DocumentUploadIcon className="w-4 h-4" />
            <span>Seleccionar archivos de pago</span>
            <input type="file" multiple className="hidden" onChange={(e) => handleFileAdd(e.target.files)} />
          </label>
        )}
      </div>

      {/* Acciones */}
      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={() => router.back()}
          className="px-5 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 transition-colors"
        >
          Volver
        </button>
        {isEstado3 && (
          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            disabled={uploadedFiles.length === 0 && pendingFiles.length === 0}
            className="px-5 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 disabled:opacity-60 transition-colors"
          >
            Confirmar pago
          </button>
        )}
      </div>

      {/* Modal preview */}
      <Dialog open={previewOpen} onClose={closePreview} maxWidth="lg" fullWidth PaperProps={{ sx: { borderRadius: 3, overflow: "hidden", height: "90vh", display: "flex", flexDirection: "column" } }}>
        <div className="flex items-center justify-between px-5 py-3 border-b border-[#E7E9EB]">
          <p className="text-[#14205B] font-semibold text-sm truncate pr-4">{previewName}</p>
          <IconButton onClick={closePreview} size="small">✕</IconButton>
        </div>
        <DialogContent sx={{ flex: 1, overflow: "hidden", p: 0 }}>
          {previewUrl && (
            /\.(jpg|jpeg|png|gif|bmp|webp)$/i.test(previewName) ? (
              <img src={previewUrl} alt={previewName} className="w-full h-full object-contain" />
            ) : (
              <iframe src={previewUrl} title={previewName} style={{ width: "100%", height: "100%", border: "none" }} />
            )
          )}
        </DialogContent>
      </Dialog>

      {/* Dialog confirmar */}
      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}>
        <DialogTitle>Confirmar pagos</DialogTitle>
        <DialogContent>
          <DialogContentText>¿Estás seguro de que deseas confirmar los pagos?</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmOpen(false)}>Cancelar</Button>
          <Button
            variant="contained"
            onClick={() => {
              setConfirmOpen(false);
              handleConfirmar();
            }}
            disabled={isConfirming}
          >
            {isConfirming ? <CircularProgress size={16} sx={{ color: "white" }} /> : "Confirmar"}
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};
