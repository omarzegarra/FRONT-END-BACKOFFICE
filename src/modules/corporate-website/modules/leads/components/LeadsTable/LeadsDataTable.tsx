"use client";

import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Checkbox,
} from "@mui/material";
import { LeadsTableRow } from "./LeadsTableRow";
import type { Lead, LeadsTabId } from "../../interfaces/Leads";
import { useState } from "react";

interface LeadsDataTableProps {
  leadsList: Lead[];
  currentTabId: LeadsTabId;
  onViewDetail: (lead: Lead) => void;
  onDelete: (id: string) => void;
  selectedIds: string[];
  onSelectAll: (checked: boolean) => void;
  onSelectOne: (id: string, checked: boolean) => void;
}

export const LeadsDataTable = ({
  leadsList,
  currentTabId,
  onViewDetail,
  onDelete,
  selectedIds,
  onSelectAll,
  onSelectOne,
}: LeadsDataTableProps) => {
  return (
    <Box
      sx={{
        borderRadius: "12px",
        overflowX: "auto",
        overflowY: "hidden",
        border: "1px solid #E2E8F0",
        "&::-webkit-scrollbar": { height: 6 },
        "&::-webkit-scrollbar-thumb": {
          backgroundColor: "#CBD5E1",
          borderRadius: "8px",
        },
      }}
    >
      <Table sx={{ minWidth: 980, tableLayout: "fixed" }}>
        <TableHead>
          <TableRow
            sx={{
              backgroundColor: "#EFF6FF",
              height: "72px",
              "& .MuiTableCell-root": {
                padding: "14px 16px",
                verticalAlign: "middle",
                borderBottom: "1px solid #E2E8F0",
                fontWeight: 600,
                fontSize: "14px",
                color: "#2563EB",
                lineHeight: 1.2,
              },
            }}
          >
            <TableCell sx={{ width: "40px" }}>
              <Checkbox
                indeterminate={
                  selectedIds.length > 0 &&
                  selectedIds.length < leadsList.length
                }
                checked={
                  leadsList.length > 0 &&
                  selectedIds.length === leadsList.length
                }
                onChange={(e) => onSelectAll(e.target.checked)}
                sx={{ color: "#2563EB" }}
              />
            </TableCell>
            <TableCell
              sx={{ width: currentTabId === "leads-product" ? "26%" : "32%" }}
            >
              Nombre
            </TableCell>
            <TableCell
              sx={{ width: currentTabId === "leads-product" ? "14%" : "18%" }}
            >
              Correo
            </TableCell>
            <TableCell
              sx={{ width: currentTabId === "leads-product" ? "15%" : "15%" }}
            >
              Teléfono
            </TableCell>
            {currentTabId === "leads-product" && (
              <>
                <TableCell sx={{ width: "15%" }}>Empresa</TableCell>
                <TableCell sx={{ width: "15%" }}>Producto</TableCell>
              </>
            )}
            {currentTabId !== "leads-product" && (
              <TableCell sx={{ width: "20%" }}>Empresa</TableCell>
            )}
            <TableCell sx={{ width: "15%" }}>
              {currentTabId === "leads-claim" ? "Fecha de envío" : "Fecha"}
            </TableCell>
            <TableCell sx={{ textAlign: "center", width: "120px" }}>
              Acciones
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {leadsList.map((lead) => (
            <LeadsTableRow
              key={lead.id}
              lead={lead}
              onViewDetail={onViewDetail}
              onDelete={onDelete}
              isSelected={selectedIds.includes(lead.id)}
              onSelect={onSelectOne}
            />
          ))}
        </TableBody>
      </Table>
    </Box>
  );
};
