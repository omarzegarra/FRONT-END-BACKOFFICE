"use client";

import React from "react";
import { Box, Typography, Stack, Tooltip } from "@mui/material";
import { InfoCircleIcon } from "@global/icons";

interface CronogramaDetailTooltipProps {
  title: string;
  total: number;
  pagado: number;
  pendiente: number;
  symbol: string;
}

export const CronogramaDetailTooltip = ({
  title,
  total,
  pagado,
  pendiente,
  symbol,
}: CronogramaDetailTooltipProps) => (
  <Tooltip
    arrow
    placement="top"
    componentsProps={{
      tooltip: {
        sx: {
          backgroundColor: "#FFFFFF",
          color: "#101828",
          boxShadow: "0px 8px 24px rgba(16, 24, 40, 0.15)",
          border: "1px solid #EAECF0",
          borderRadius: "12px",
          p: "14px 16px",
          width: "290px",
          maxWidth: "320px",
        },
      },
      arrow: {
        sx: {
          color: "#FFFFFF",
          "&::before": {
            border: "1px solid #EAECF0",
          },
        },
      },
    }}
    title={
      <Box>
        <Typography
          sx={{
            fontWeight: 700,
            fontSize: "13px",
            color: "#14205B",
            mb: "8px",
            borderBottom: "1px solid #F2F4F7",
            pb: "6px",
            whiteSpace: "nowrap",
          }}
        >
          {title}
        </Typography>
        <Stack spacing={0.75}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{ color: "#667085", fontSize: "12px", whiteSpace: "nowrap" }}
            >
              Total cuota:
            </Typography>
            <Typography
              sx={{
                fontWeight: 600,
                color: "#344054",
                fontSize: "12px",
                whiteSpace: "nowrap",
                ml: 1,
              }}
            >
              {symbol}{" "}
              {total.toLocaleString("es-PE", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </Typography>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{ color: "#667085", fontSize: "12px", whiteSpace: "nowrap" }}
            >
              Monto pagado:
            </Typography>
            <Typography
              sx={{
                fontWeight: 600,
                color: "#027A48",
                fontSize: "12px",
                whiteSpace: "nowrap",
                ml: 1,
              }}
            >
              {symbol}{" "}
              {pagado.toLocaleString("es-PE", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </Typography>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              pt: "6px",
              mt: "2px",
              borderTop: "1px dashed #EAECF0",
            }}
          >
            <Typography
              sx={{
                color: "#344054",
                fontSize: "12px",
                fontWeight: 600,
                whiteSpace: "nowrap",
              }}
            >
              Falta por pagar:
            </Typography>
            <Typography
              sx={{
                fontWeight: 700,
                color: "#B54708",
                fontSize: "12px",
                whiteSpace: "nowrap",
                ml: 1,
              }}
            >
              {symbol}{" "}
              {pendiente.toLocaleString("es-PE", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </Typography>
          </Box>
        </Stack>
      </Box>
    }
  >
    <Box
      component="span"
      onClick={(e) => e.stopPropagation()}
      sx={{
        display: "inline-flex",
        alignItems: "center",
        ml: "6px",
        cursor: "pointer",
        color: "#667085",
        "&:hover": { color: "#1164E7" },
      }}
    >
      <InfoCircleIcon />
    </Box>
  </Tooltip>
);
