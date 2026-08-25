"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { Dialog } from "@mui/material";
import { TrashIcon } from "@global/icons";

interface Props {
  open: boolean;
  onClose: () => void;
  onCargar: (files: File[]) => void;
}

const formatSize = (bytes: number) => {
  if (bytes >= 1_048_576) return `${(bytes / 1_048_576).toFixed(1)}MB`;
  if (bytes >= 1_024) return `${(bytes / 1_024).toFixed(0)}kb`;
  return `${bytes}B`;
};

const FileUploadIcon = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="40" height="40" rx="8" fill="#EBF7FF"/>
    <path d="M22 11H15C14.4696 11 13.9609 11.2107 13.5858 11.5858C13.2107 11.9609 13 12.4696 13 13V27C13 27.5304 13.2107 28.0391 13.5858 28.4142C13.9609 28.7893 14.4696 29 15 29H25C25.5304 29 26.0391 28.7893 26.4142 28.4142C26.7893 28.0391 27 27.5304 27 27V16L22 11Z" stroke="#1164E7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M22 11V16H27" stroke="#1164E7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M20 21V25M20 21L18 23M20 21L22 23" stroke="#1164E7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const FileItemIcon = () => (
  <div className="w-10 h-10 rounded-lg bg-[#EBF7FF] flex items-center justify-center flex-shrink-0">
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M11.667 2.5H5.833C5.392 2.5 4.969 2.675 4.656 2.988C4.344 3.301 4.167 3.724 4.167 4.167V15.833C4.167 16.276 4.344 16.699 4.656 17.012C4.969 17.325 5.392 17.5 5.833 17.5H14.167C14.608 17.5 15.031 17.325 15.344 17.012C15.656 16.699 15.833 16.276 15.833 15.833V6.667L11.667 2.5Z" stroke="#1164E7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M11.667 2.5V6.667H15.833" stroke="#1164E7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M7.5 10.833H12.5M7.5 13.333H10.833" stroke="#1164E7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  </div>
);

export const AgregarDocumentosModal = ({ open, onClose, onCargar }: Props) => {
  const [localFiles, setLocalFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) setLocalFiles([]);
  }, [open]);

  const addFiles = useCallback((files: FileList | null) => {
    if (!files) return;
    setLocalFiles((prev) => [...prev, ...Array.from(files)]);
  }, []);

  const removeFile = (index: number) => {
    setLocalFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    addFiles(e.dataTransfer.files);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleCargar = () => {
    onCargar(localFiles);
    onClose();
  };

  const handleCancel = () => {
    setLocalFiles([]);
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleCancel}
      maxWidth="sm"
      fullWidth
      slotProps={{
        paper: { sx: { borderRadius: "16px", p: 0, overflow: "hidden" } },
      }}
    >
      <div className="flex flex-col gap-5 p-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-[22px] font-bold text-[#14205B] leading-[28px] tracking-[-0.6px]">
            Agregar documentos
          </h2>
          <button
            type="button"
            onClick={handleCancel}
            className="flex items-center justify-center size-[32px] rounded-full border border-[#14205B] text-[#14205B] hover:bg-gray-100 transition-colors text-lg font-medium leading-none"
            aria-label="Cerrar"
          >
            ×
          </button>
        </div>

        {/* Drop zone */}
        <div
          onClick={() => inputRef.current?.click()}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={`border-2 border-dashed rounded-[12px] py-10 px-6 flex flex-col items-center justify-center gap-3 cursor-pointer transition-colors ${
            isDragging ? "border-[#1164E7] bg-[#EBF7FF]" : "border-[#CBD5E1] hover:bg-[#EBF7FF]"
          }`}
        >
          <FileUploadIcon />
          <div className="text-center">
            <p className="text-[#14205B] font-semibold text-[16px] leading-snug">
              Arrastra archivos aquí o haz clic para seleccionar
            </p>
            <p className="text-gray-400 text-sm mt-1">
              Formatos aceptados: PDF, DOC, JPG, PNG, GIF
            </p>
          </div>
          <input
            ref={inputRef}
            type="file"
            multiple
            accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.gif"
            className="hidden"
            onChange={(e) => addFiles(e.target.files)}
          />
        </div>

        {/* File list */}
        {localFiles.length > 0 && (
          <div className="flex flex-col gap-2">
            {localFiles.map((file, i) => (
              <div
                key={i}
                className="flex items-center justify-between border border-[#E7E9EB] rounded-[10px] px-3 py-2.5"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <FileItemIcon />
                  <div className="min-w-0">
                    <p className="text-sm text-[#14205B] font-medium truncate">{file.name}</p>
                    <p className="text-xs text-gray-400">{formatSize(file.size)}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => removeFile(i)}
                  className="flex-shrink-0 ml-3"
                >
                  <TrashIcon sx={{ fontSize: 18, color: "#EC0000" }} />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Buttons */}
        <div className="flex gap-4 pt-1">
          <button
            type="button"
            onClick={handleCancel}
            className="flex-1 border border-[#1164E7] text-[#1164E7] rounded-[10px] h-[52px] text-[18px] font-medium hover:bg-[#EBF7FF] transition-colors"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={handleCargar}
            disabled={localFiles.length === 0}
            className={`flex-1 rounded-[10px] h-[52px] text-[18px] font-medium text-white transition-colors ${
              localFiles.length === 0
                ? "bg-[#A9B0C7] cursor-not-allowed"
                : "bg-[#1164E7] hover:bg-[#0A3D8D]"
            }`}
          >
            Cargar
          </button>
        </div>
      </div>
    </Dialog>
  );
};
