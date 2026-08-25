import React from "react";
import { Box, Card, CardContent, Typography, Tooltip } from "@mui/material";
import { InfoCircleIcon } from "@global/icons";

interface MetricCardProps {
  label: string;
  value: string;
  tooltip?: string;
}

export const MetricCard = ({ label, value, tooltip }: MetricCardProps) => (
  <Card
    sx={{
      borderRadius: "10px",
      boxShadow: "0px 2px 8px rgba(0,0,0,0.06)",
      border: "none",
      backgroundColor: "#FFFFFF",
      flex: 1,
    }}
  >
    <CardContent sx={{ p: "20px 24px !important" }}>
      <Typography
        sx={{
          color: "#667085",
          fontSize: "11px",
          fontWeight: 600,
          letterSpacing: "0.6px",
          textTransform: "uppercase",
          mb: "4px",
          display: "flex",
          alignItems: "center",
          gap: "4px",
        }}
      >
        {label}
        {tooltip && (
          <Tooltip title={tooltip} arrow placement="top">
            <Box
              component="span"
              sx={{
                fontSize: "14px",
                color: "#98A2B3",
                cursor: "help",
                display: "inline-flex",
              }}
            >
              <InfoCircleIcon />
            </Box>
          </Tooltip>
        )}
      </Typography>
      <Typography
        sx={{
          color: "#14205B",
          fontSize: "24px",
          fontWeight: 700,
          lineHeight: 1.2,
        }}
      >
        {value}
      </Typography>
    </CardContent>
  </Card>
);
