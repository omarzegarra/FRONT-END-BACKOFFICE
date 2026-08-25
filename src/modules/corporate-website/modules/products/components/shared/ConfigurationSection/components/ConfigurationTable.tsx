"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import { ConfigurationTableRow } from "./ConfigurationTableRow";
import type { ConfigurationSectionData } from "../interfaces/ConfigurationSectionData";

interface ConfigurationTableProps {
  sections: ConfigurationSectionData[];
  onAction?: (section: ConfigurationSectionData) => void;
  onToggleStatus?: (section: ConfigurationSectionData) => void;
  onDelete?: (section: ConfigurationSectionData) => void;
  showFondoColumn?: boolean;
}

const TABLE_HEAD_CELL_SX = {
  backgroundColor: "#EBF7FF",
  color: "#1E293B",
  fontWeight: 700,
  fontSize: "12px",
  textTransform: "none",
  padding: "16px",
  borderBottom: "1px solid #E2E8F0",
};

export const ConfigurationTable = ({
  sections,
  onAction,
  onToggleStatus,
  onDelete,
  showFondoColumn,
}: ConfigurationTableProps) => {
  return (
    <TableContainer
      component={Paper}
      sx={{
        boxShadow: "none",
        border: "1px solid #E2E8F0",
        borderRadius: "16px",
        overflow: "hidden",
      }}
    >
      <Table sx={{ minWidth: 650 }} aria-label="Configuration sections table">
        <TableHead>
          <TableRow>
            <TableCell sx={TABLE_HEAD_CELL_SX}>Código</TableCell>
            <TableCell sx={TABLE_HEAD_CELL_SX}>Sección</TableCell>
            {showFondoColumn && (
              <TableCell sx={TABLE_HEAD_CELL_SX}>Fondo</TableCell>
            )}
            <TableCell sx={TABLE_HEAD_CELL_SX}>Cantidad de documentos</TableCell>
            <TableCell sx={TABLE_HEAD_CELL_SX}>Estado</TableCell>
            <TableCell sx={TABLE_HEAD_CELL_SX} align="center">
              Acciones
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {sections.map((section) => (
            <ConfigurationTableRow
              key={section.id}
              section={section}
              onClick={onAction}
              onToggleStatus={onToggleStatus}
              onDelete={onDelete}
              showFondoColumn={showFondoColumn}
            />
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
