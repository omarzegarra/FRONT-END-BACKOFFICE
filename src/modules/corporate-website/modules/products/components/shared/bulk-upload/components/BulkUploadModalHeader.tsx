"use client";

import { DialogTitle, IconButton, Typography } from "@mui/material";
import { XMarkIcon } from "@heroicons/react/24/outline";

interface BulkUploadModalHeaderProps {
  onClose: () => void;
  title?: string;
  description?: string;
}

export function BulkUploadModalHeader({
  onClose,
  title,
  description,
}: BulkUploadModalHeaderProps) {
  return (
    <>
      <DialogTitle
        component="div"
        sx={{
          fontWeight: 700,
          fontSize: "1.5rem",
          color: "#14205B",
          pt: 4.5,
          pb: 0,
          px: 4,
          position: "relative",
          display: "flex",
          flexDirection: "column",
          gap: 1.5,
        }}
      >
        <span style={{ lineHeight: 1.2 }}>
          {title || "Carga masiva de productos"}
        </span>
        {description && (
          <Typography
            sx={{
              fontSize: "0.9375rem",
              fontWeight: 400,
              color: "#64748B",
              lineHeight: 1.5,
              maxWidth: "95%",
            }}
          >
            {description}
          </Typography>
        )}
      </DialogTitle>
      <IconButton
        aria-label="cerrar"
        onClick={onClose}
        sx={{
          position: "absolute",
          right: 24,
          top: 24,
          width: 32,
          height: 32,
          borderRadius: "50%",
          backgroundColor: "#fff",
          border: "1px solid #14205B",
          color: "#14205B",
          zIndex: 1,
          "&:hover": {
            backgroundColor: "rgba(20, 32, 91, 0.06)",
          },
        }}
      >
        <XMarkIcon className="w-5 h-5" strokeWidth={2.5} />
      </IconButton>
    </>
  );
}
