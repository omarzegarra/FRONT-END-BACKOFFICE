"use client";

import {
  TableRow,
  TableCell,
  Box,
  IconButton,
  Tooltip,
  Checkbox,
  Typography,
} from "@mui/material";
import { EyeIcon, TrashIcon } from "@global/icons";
import type { Lead } from "../../interfaces/Leads";
import React from "react";

interface LeadsTableRowProps {
  lead: Lead;
  onViewDetail: (lead: Lead) => void;
  onDelete: (id: string) => void;
  isSelected?: boolean;
  onSelect?: (id: string, selected: boolean) => void;
}

export const LeadsTableRow = ({
  lead,
  onViewDetail,
  onDelete,
  isSelected = false,
  onSelect,
}: LeadsTableRowProps) => {
  const TRUNCATE_SX = {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    color: "#1e293b",
  };
  return (
    <TableRow
      sx={{
        backgroundColor: "#ffffff",
        borderBottom: "1px solid #E2E8F0",
        height: "72px",
        "& .MuiTableCell-root": {
          padding: "14px 16px",
          verticalAlign: "middle",
          backgroundColor: "inherit",
          borderBottom: "none",
        },
      }}
    >
      <TableCell sx={{ width: "40px" }}>
        <Checkbox
          checked={isSelected}
          onChange={(e) => onSelect?.(lead.id, e.target.checked)}
          sx={{ color: "#94a3b8" }}
        />
      </TableCell>
      <TableCell
        sx={{
          color: "#2563EB",
          fontWeight: 500,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
      >
        {lead.name}
      </TableCell>
      <TableCell sx={TRUNCATE_SX}>
        <Tooltip title={lead.email}>
          <Typography
            sx={{
              fontSize: "14px",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {lead.email}
          </Typography>
        </Tooltip>
      </TableCell>
      <TableCell sx={TRUNCATE_SX}>{lead.phone}</TableCell>
      {lead.tabId === "leads-product" && (
        <>
          <TableCell sx={TRUNCATE_SX}>{lead.company}</TableCell>
          <TableCell
            sx={{
              color: "#2563EB",
              fontWeight: 500,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {lead.product}
          </TableCell>
        </>
      )}
      {lead.tabId !== "leads-product" && (
        <TableCell sx={TRUNCATE_SX}>{lead.company}</TableCell>
      )}
      <TableCell sx={{ color: "#1e293b", whiteSpace: "nowrap" }}>
        <Box>
          <Typography sx={{ fontSize: "14px", color: "#1e293b" }}>
            {lead.date}
            {lead.time ? ` ${lead.time}` : ""}
          </Typography>
        </Box>
      </TableCell>
      <TableCell sx={{ textAlign: "center" }}>
        <Box sx={{ display: "flex", justifyContent: "center", gap: 0.5 }}>
          <Tooltip title="Ver">
            <IconButton
              onClick={() => onViewDetail(lead)}
              sx={{ color: "#14205B", padding: "8px" }}
            >
              <EyeIcon sx={{ fontSize: "20px" }} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Eliminar">
            <IconButton
              onClick={() => onDelete(lead.id)}
              sx={{ color: "#14205B", padding: "8px" }}
            >
              <TrashIcon sx={{ fontSize: "20px" }} />
            </IconButton>
          </Tooltip>
        </Box>
      </TableCell>
    </TableRow>
  );
};
