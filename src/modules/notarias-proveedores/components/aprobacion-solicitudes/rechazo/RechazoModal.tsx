"use client";

import { useRef, useState } from "react";
import { Dialog, IconButton, CircularProgress } from "@mui/material";
import { CloudUploadIcon, TrashIcon, ClipFileIcon } from "@global/icons";

interface Props {
  open: boolean;
  onClose: () => void;
  onConfirm: (comentario: string, files: File[]) => void;
  isRechazando: boolean;
}

const formatSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} b`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)}kb`;
  return `${(bytes / (1024 * 1024)).toFixed(1)}mb`;
};

export const RechazoModal = ({ open, onClose, onConfirm, isRechazando }: Props) => {
  const [motivo, setMotivo] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const addFiles = (list: FileList | File[] | null) => {
    if (!list) return;
    const arr = Array.from(list);
    if (arr.length) setFiles((prev) => [...prev, ...arr]);
  };

  const handleRemove = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleClose = () => {
    setMotivo("");
    setFiles([]);
    onClose();
  };

  const handleConfirm = () => {
    if (!motivo.trim()) return;
    onConfirm(motivo, files);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(false);
    addFiles(e.dataTransfer.files);
  };

  const isDisabled = !motivo.trim() || isRechazando;

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      PaperProps={{ sx: { borderRadius: "16px", maxWidth: "520px", width: "100%" } }}
    >
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <h2 className="text-[#14205B] font-bold text-lg">Motivo del rechazo</h2>
          <button
            type="button"
            onClick={handleClose}
            className="w-7 h-7 rounded-full border border-[#14205B] flex items-center justify-center text-[#14205B] hover:bg-gray-50"
            aria-label="cerrar"
          >
            ✕
          </button>
        </div>

        <div className="mb-4">
          <label className="block text-sm text-gray-700 mb-1">Motivo del rechazo</label>
          <input
            type="text"
            value={motivo}
            onChange={(e) => setMotivo(e.target.value)}
            placeholder="Digite motivo"
            className="w-full border border-[#1164E7] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
        </div>

        <div className="mb-4">
          <p className="text-sm text-gray-700 mb-1">Adjuntar documento (opcional)</p>
          <div
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            onClick={() => inputRef.current?.click()}
            className={`border-2 border-dashed rounded-xl py-6 flex flex-col items-center justify-center cursor-pointer transition-colors ${
              dragOver ? "border-[#1164E7] bg-blue-50" : "border-gray-300 bg-white"
            }`}
          >
            <CloudUploadIcon sx={{ fontSize: 32, color: "#14205B" }} />
            <p className="text-[#14205B] font-semibold mt-2 text-sm">Arrastra o sube tus archivos</p>
            <p className="text-gray-400 text-xs mt-1">Aceptamos .gif, .jpg, and .png</p>
            <input
              ref={inputRef}
              type="file"
              multiple
              hidden
              onChange={(e) => addFiles(e.target.files)}
            />
          </div>
        </div>

        {files.length > 0 && (
          <div className="space-y-2 mb-4 max-h-[160px] overflow-y-auto">
            {files.map((f, i) => (
              <div
                key={i}
                className="flex items-center justify-between border border-gray-200 rounded-lg px-3 py-2"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded border border-gray-200 flex items-center justify-center">
                    <ClipFileIcon sx={{ fontSize: 18, color: "#1164E7" }} />
                  </div>
                  <div>
                    <p className="text-sm text-[#14205B]">{f.name}</p>
                    <p className="text-xs text-gray-400">{formatSize(f.size)}</p>
                  </div>
                </div>
                <IconButton size="small" onClick={() => handleRemove(i)}>
                  <TrashIcon className="w-4 h-4 text-red-500" />
                </IconButton>
              </div>
            ))}
          </div>
        )}

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={handleClose}
            className="px-6 py-2 rounded-lg border border-[#1164E7] text-[#1164E7] text-sm font-medium hover:bg-blue-50"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={isDisabled}
            className={`px-6 py-2 rounded-lg text-white text-sm font-medium flex items-center justify-center min-w-[120px] ${
              isDisabled ? "bg-[#A9B0C7] cursor-not-allowed" : "bg-[#1164E7] hover:bg-blue-700"
            }`}
          >
            {isRechazando ? <CircularProgress size={16} sx={{ color: "white" }} /> : "Agregar"}
          </button>
        </div>
      </div>
    </Dialog>
  );
};
