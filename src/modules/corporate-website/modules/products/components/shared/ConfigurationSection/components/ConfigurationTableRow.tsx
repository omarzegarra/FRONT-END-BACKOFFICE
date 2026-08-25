"use client";

import { TableRow, TableCell, Box, IconButton } from "@mui/material";
import { ArrowRightIcon } from "@global/icons";
import { TrashIcon } from "@heroicons/react/24/outline";
import { CustomSwitch } from "modules/corporate-website/shared/CustomSwitch";
import { ConfigurationSectionData } from "../interfaces/ConfigurationSectionData";

interface ConfigurationTableRowProps {
  section: ConfigurationSectionData;
  onClick?: (section: ConfigurationSectionData) => void;
  onToggleStatus?: (section: ConfigurationSectionData) => void;
  onDelete?: (section: ConfigurationSectionData) => void;
  showFondoColumn?: boolean;
}

export const ConfigurationTableRow = ({
  section,
  onClick,
  onToggleStatus,
  onDelete,
  showFondoColumn,
}: ConfigurationTableRowProps) => {
  return (
    <TableRow
      sx={{
        backgroundColor: "#ffffff",
        borderBottom: "1px solid #E2E8F0",
        "& .MuiTableCell-root": {
          padding: "16px",
          borderBottom: "none",
          fontSize: "14px",
          color: "#1E293B",
        },
      }}
    >
      <TableCell sx={{ fontWeight: 500 }}>{section.code}</TableCell>
      <TableCell>{section.section}</TableCell>
      {showFondoColumn && (
        <TableCell>{section.fondoNombre ?? "-"}</TableCell>
      )}
      <TableCell>{section.documentCount}</TableCell>
      <TableCell>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
          }}
        >
          <CustomSwitch
            checked={section.status}
            onChange={() => onToggleStatus?.(section)}
          />
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              px: 1.5,
              py: 0.5,
              borderRadius: "4px",
              backgroundColor: section.status ? "#DCFCE7" : "#FEE2E2",
              color: section.status ? "#166534" : "#991B1B",
              fontSize: "12px",
              fontWeight: 600,
            }}
          >
            {section.status ? "Activo" : "Inactivo"}
          </Box>
        </Box>
      </TableCell>
      <TableCell align="center">
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 0.5 }}>
          <IconButton
            onClick={() => onClick?.(section)}
            size="small"
            sx={{ color: "#2563EB" }}
          >
            <ArrowRightIcon sx={{ fontSize: 20 }} fill="currentColor" />
          </IconButton>
          {onDelete && (
            <IconButton
              onClick={() => onDelete(section)}
              size="small"
              className="hover:bg-red-50"
              sx={{ color: "#EF4444" }}
            >
              <TrashIcon className="w-5 h-5" />
            </IconButton>
          )}
        </Box>
      </TableCell>
    </TableRow>
  );
};
