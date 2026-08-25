"use client";

import { TableRow, TableCell, Box, IconButton, Tooltip } from "@mui/material";
import { CustomSwitch } from "modules/corporate-website/shared/CustomSwitch";
import { EditPencilIcon, TrashIcon } from "@global/icons";
import type { News } from "modules/corporate-website/modules/news/interfaces/News";
import React from "react";

interface NewsTableRowProps {
  news: News;
  onTogglePublished: (id: string, published: boolean) => void;
  onEdit: (news: News) => void;
  onDelete: (id: string) => void;
}

export const NewsTableRow = ({
  news,
  onTogglePublished,
  onEdit,
  onDelete,
}: NewsTableRowProps) => {
  const TRUNCATE_SX = {
    borderBottom: "none",
    color: "#1e293b",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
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
        },
      }}
    >
      <TableCell
        sx={{
          borderBottom: "none",
          color: "#2563EB",
          textDecoration: "underline",
          fontWeight: 500,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
      >
        <Tooltip title={news.title}>
          <span>{news.title}</span>
        </Tooltip>
      </TableCell>
      <TableCell sx={TRUNCATE_SX}>{news.category}</TableCell>
      <TableCell sx={TRUNCATE_SX}>{news.company}</TableCell>
      <TableCell sx={{ borderBottom: "none", color: "#1e293b" }}>
        {news.publishDate}
      </TableCell>
      <TableCell sx={{ textAlign: "center", borderBottom: "none" }}>
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <CustomSwitch
            checked={news.isPublished}
            onChange={(
              event: React.ChangeEvent<HTMLInputElement>,
              checked: boolean,
            ) => onTogglePublished(news.id, checked)}
          />
        </Box>
      </TableCell>
      <TableCell sx={{ textAlign: "center", borderBottom: "none" }}>
        <Box sx={{ display: "flex", justifyContent: "center", gap: 0.5 }}>
          <Tooltip title="Editar">
            <IconButton
              onClick={() => onEdit(news)}
              sx={{ color: "#2563EB", padding: "8px" }}
            >
              <EditPencilIcon sx={{ fontSize: "20px" }} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Eliminar">
            <IconButton
              onClick={() => onDelete(news.id)}
              sx={{ color: "#2563EB", padding: "8px" }}
            >
              <TrashIcon sx={{ fontSize: "20px" }} />
            </IconButton>
          </Tooltip>
        </Box>
      </TableCell>
    </TableRow>
  );
};
