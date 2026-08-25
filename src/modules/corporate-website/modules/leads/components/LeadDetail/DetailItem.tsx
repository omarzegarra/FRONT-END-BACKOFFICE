"use client";

import { Box, Typography } from "@mui/material";

interface DetailItemProps {
  label: string;
  value: string | undefined;
}

const LABEL_COLOR = "#64748B";
const VALUE_COLOR = "#1E293B";

export const DetailItem = ({ label, value }: DetailItemProps) => {
  return (
    <Box sx={{ mb: 2 }}>
      <Typography
        sx={{
          fontSize: "0.875rem",
          color: LABEL_COLOR,
          mb: 0.5,
          fontWeight: 500,
        }}
      >
        {label}
      </Typography>
      <Typography
        sx={{
          fontSize: "1rem",
          color: VALUE_COLOR,
          fontWeight: 400,
        }}
      >
        {value || "—"}
      </Typography>
    </Box>
  );
};
