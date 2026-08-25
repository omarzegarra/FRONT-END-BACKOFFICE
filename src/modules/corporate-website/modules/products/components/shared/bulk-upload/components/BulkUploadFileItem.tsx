"use client";

import { Box, Typography, IconButton } from "@mui/material";
import { TrashIcon } from "@heroicons/react/24/outline";
import { FileUploadIcon } from "@global/icons";
import type { FileWithProgress } from "../interfaces";

interface BulkUploadFileItemProps {
  item: FileWithProgress;
  onRemove: (id: string) => void;
}

export function BulkUploadFileItem({
  item,
  onRemove,
}: BulkUploadFileItemProps) {
  const { file, id, progress } = item;

  return (
    <Box
      sx={{
        position: "relative",
        borderRadius: "12px",
        border: "1px solid #E2E8F0",
        backgroundColor: "#fff",
        boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.04)",
        overflow: "hidden",
        pt: 2,
        pb: 3,
        px: 2,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
        <FileUploadIcon sx={{ fontSize: 40, color: "#1164E7" }} />
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography
            noWrap
            sx={{
              fontSize: "0.9375rem",
              fontWeight: 700,
              color: "#1e3a5f",
            }}
          >
            {file.name}
          </Typography>
          <Typography
            sx={{
              fontSize: "0.8125rem",
              color: "#94a3b8",
            }}
          >
            {(file.size / 1024).toFixed(1)} KB
          </Typography>
        </Box>
        <IconButton
          size="small"
          onClick={() => onRemove(id)}
          sx={{
            color: "#ef4444",
            "&:hover": {
              backgroundColor: "rgba(239, 68, 68, 0.08)",
            },
          }}
        >
          <TrashIcon className="w-5 h-5" />
        </IconButton>
      </Box>
      <Box sx={{ mt: 1.5, px: 0.5 }}>
        <Typography
          sx={{
            fontSize: "0.75rem",
            fontWeight: 700,
            color: "#1164E7",
            textAlign: "right",
          }}
        >
          {Math.round(progress)}%
        </Typography>
      </Box>
      <Box
        sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          height: 6,
          backgroundColor: "#E2E8F0",
        }}
      >
        <Box
          sx={{
            width: `${progress}%`,
            height: "100%",
            backgroundColor: "#1164E7",
            transition: "width 0.3s ease",
          }}
        />
      </Box>
    </Box>
  );
}
