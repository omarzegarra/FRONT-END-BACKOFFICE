// FilePreview v2 para manejo en que no exista el file

import { CustomModal } from "@ui/CustomModal/CustomModal";
import Image from "next/image";
import React, { useEffect, useMemo, useState } from "react";

interface Props {
  open: boolean;
  handleClose: () => void;
  file?: File | Blob;
  fileUrl?: string;
  fileExt?: string;
  children?: React.ReactNode
}

export const FilePreview2 = ({ handleClose, open, file, fileUrl, fileExt, children }: Props) => {
  const [docxHtml, setDocxHtml] = useState<string | null>(null);

  const fileUrlPreview = useMemo(() => {
    if (fileUrl) return fileUrl;
    if (file) return URL.createObjectURL(file);
    return "";
  }, [fileUrl, file]);

  const extension = file?.type;

  const normalizedExt = fileExt?.toLowerCase().replace(".", "");
  const cleanUrl = fileUrlPreview.split("?")[0].toLowerCase();
  const isDocx = normalizedExt
    ? normalizedExt === "docx" || normalizedExt === "doc"
    : cleanUrl.endsWith("/docx") || cleanUrl.endsWith("/doc");

  // Word (.docx) no tiene visor nativo de navegador. Si tenemos el blob, se
  // renderiza localmente con mammoth porque Google Docs Viewer no puede
  // alcanzar el endpoint autenticado del backend para hacer su propio fetch.
  useEffect(() => {
    if (!open || !isDocx || !file) {
      setDocxHtml(null);
      return;
    }

    let cancelled = false;

    file.arrayBuffer()
      .then((arrayBuffer) => import("mammoth").then((mammoth) => mammoth.convertToHtml({ arrayBuffer })))
      .then((result) => {
        if (!cancelled) setDocxHtml(result.value);
      })
      .catch(() => {
        if (!cancelled) setDocxHtml("<p>No se pudo generar la vista previa del documento.</p>");
      });

    return () => {
      cancelled = true;
    };
  }, [open, isDocx, file]);

  const getViewUrl = () => {
    if (isDocx) {
      const encodedUrl = encodeURIComponent(fileUrlPreview);
      return `https://docs.google.com/gview?url=${encodedUrl}&embedded=true`;
    }
    return fileUrlPreview;
  };

  return (
    <CustomModal
      open={open}
      width="900px"
      variant="secondary"
      className="h-full"
      onClose={handleClose}
    >
      <div className="w-full h-full bg-white flex flex-col gap-y-4 items-center justify-center">
        {file && extension === "image/png" ? (
          <Image
            src={fileUrlPreview}
            alt={file instanceof File ? file.name : "preview"}
            width={800}
            height={800}
          />
        ) : isDocx && file ? (
          docxHtml ? (
            <div
              className="w-full h-full overflow-auto p-6 bg-white text-black"
              style={{ colorScheme: "light" }}
              dangerouslySetInnerHTML={{ __html: docxHtml }}
            />
          ) : (
            <p>Generando vista previa...</p>
          )
        ) : (
          <iframe
            className="w-full h-full"
            src={getViewUrl()}
            title="Document Viewer"
          />
        )}
        {children}
      </div>
    </CustomModal>
  );
};
