"use client";

import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";
import { NewsTableRow } from "./NewsTableRow";
import type { News } from "modules/corporate-website/modules/news/interfaces/News";

interface NewsDataTableProps {
  newsList: News[];
  onTogglePublished: (id: string, published: boolean) => void;
  onEdit: (news: News) => void;
  onDelete: (id: string) => void;
}

export const NewsDataTable = ({
  newsList,
  onTogglePublished,
  onEdit,
  onDelete,
}: NewsDataTableProps) => (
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
    <Table sx={{ minWidth: 900, tableLayout: "fixed" }}>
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
          <TableCell sx={{ width: "30%" }}>Título</TableCell>
          <TableCell sx={{ width: "15%" }}>Categoría</TableCell>
          <TableCell sx={{ width: "15%" }}>Empresa</TableCell>
          <TableCell sx={{ width: "15%" }}>Fecha de publicación</TableCell>
          <TableCell sx={{ textAlign: "center", width: "12%" }}>
            ¿Publicado?
          </TableCell>
          <TableCell sx={{ textAlign: "center", width: "13%" }}>
            Acciones
          </TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {newsList.map((news) => (
          <NewsTableRow
            key={news.id}
            news={news}
            onTogglePublished={onTogglePublished}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </TableBody>
    </Table>
  </Box>
);
