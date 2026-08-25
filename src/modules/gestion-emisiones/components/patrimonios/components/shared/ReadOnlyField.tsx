import type { ReactNode } from "react";
import { Box, Typography } from "@mui/material";

export const FieldLabel = ({ children }: { children: ReactNode }) => (
  <Typography sx={{ color: "#475467", fontSize: 14, fontWeight: 500, mb: 1 }}>
    {children}
  </Typography>
);

interface ReadOnlyFieldProps {
  label?: string;
  value: string;
}

export const ReadOnlyField = ({ label, value }: ReadOnlyFieldProps) => (
  <Box>
    {label ? <FieldLabel>{label}</FieldLabel> : null}
    <Box
      sx={{
        border: "1px solid #D0D5DD",
        borderRadius: "10px",
        minHeight: 48,
        display: "flex",
        alignItems: "center",
        px: 2,
        color: "#344054",
        fontSize: 15,
        fontWeight: 400,
        bgcolor: "#F9FAFB",
        boxShadow: "inset 0 1px 2px rgba(16,24,40,0.04)",
        overflow: "hidden",
        textOverflow: "ellipsis",
        transition: "border-color 0.2s ease",
        "&:hover": { borderColor: "#98A2B3" },
      }}
    >
      {value || "-"}
    </Box>
  </Box>
);
