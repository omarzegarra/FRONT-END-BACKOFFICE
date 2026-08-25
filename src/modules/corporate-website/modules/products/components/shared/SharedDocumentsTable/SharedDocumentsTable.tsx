"use client";

import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  IconButton,
  Typography,
} from "@mui/material";
import { PlusIcon } from "@heroicons/react/24/outline";
import { EditPencilIcon } from "@global/icons";
import { getTokenFromCookie } from "@global/utils/cookies";
import type { AttachedDocument } from "../../../interfaces/Documents";

const PaperclipIcon = ({ sx = {} }: { sx?: any }) => (
  <Box
    component="svg"
    sx={{ width: 13, height: 13, display: "flex", ...sx }}
    viewBox="0 0 13 13"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M6.86 12.2367C6.13333 12.2367 5.40667 11.9633 4.85333 11.41C3.74667 10.3033 3.74667 8.51 4.85333 7.40333L6.50667 5.75667C6.7 5.56333 7.02 5.56333 7.21333 5.75667C7.40667 5.95 7.40667 6.27 7.21333 6.46333L5.56 8.11C4.84667 8.82333 4.84667 9.99 5.56 10.7033C6.27333 11.4167 7.44 11.4167 8.15333 10.7033L10.7467 8.11C11.5333 7.32333 11.9667 6.27667 11.9667 5.16333C11.9667 4.05 11.5333 3.00333 10.7467 2.21667C9.12 0.59 6.48 0.59 4.85333 2.21667L2.02667 5.04333C1.36667 5.70333 1 6.58333 1 7.51667C1 8.45 1.36667 9.33 2.02667 9.99C2.22 10.1833 2.22 10.5033 2.02667 10.6967C1.83333 10.89 1.51333 10.89 1.32 10.6967C0.473333 9.84333 0 8.71667 0 7.51667C0 6.31667 0.466667 5.18333 1.32 4.33667L4.14667 1.51C6.16 -0.503333 9.44 -0.503333 11.4533 1.51C12.4267 2.48333 12.9667 3.78333 12.9667 5.16333C12.9667 6.54333 12.4267 7.84333 11.4533 8.81667L8.86 11.41C8.30667 11.9633 7.58667 12.2367 6.86 12.2367Z"
      fill="currentColor"
    />
  </Box>
);

export interface DocumentInfo {
  nombreSeccion: string;
  code: string;
  name: string;
}

const CELL_STYLE = {
  py: 2,
  px: 2,
  fontSize: "14px",
  color: "#475569",
  borderBottom: "1px solid #E2E8F0",
};

const HEADER_STYLE = {
  backgroundColor: "#EBF7FF",
  color: "#1E293B",
  fontWeight: 700,
  fontSize: "12px",
  textTransform: "uppercase",
  letterSpacing: "0.05em",
  py: 2,
  px: 2,
  borderBottom: "1px solid #E2E8F0",
};

export interface SharedDocumentsTableProps {
  documentsList: DocumentInfo[];
  onAttach: (documentCode: string) => void;
  attachedDocuments?: Record<string, AttachedDocument>;
}

export function SharedDocumentsTable({
  documentsList,
  onAttach,
  attachedDocuments = {},
}: SharedDocumentsTableProps) {
  const handleDownload = async (file: File | string | null | undefined) => {
    if (!file) return;

    if (file instanceof File) {
      const url = URL.createObjectURL(file);
      const link = document.createElement("a");
      link.href = url;
      link.target = "_blank";
      link.download = file.name;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      return;
    }

    try {
      const token = await getTokenFromCookie();
      let requestUrl: string;
      if (/^https?:\/\//i.test(file)) {
        requestUrl = file;
      } else {
        const base = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/+$/, "");
        const name = file.replace(/^\/+/, "");
        requestUrl = `${base}/files/${name}`;
      }

      const response = await fetch(requestUrl, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      window.open(objectUrl, "_blank");
      setTimeout(() => URL.revokeObjectURL(objectUrl), 60_000);
    } catch (err) {
      console.error("Error al descargar el archivo:", err);
    }
  };

  return (
    <TableContainer
      sx={{
        borderRadius: "12px",
        border: "1px solid #E2E8F0",
        backgroundColor: "#fff",
        overflow: "hidden",
      }}
    >
      <Table>
        <TableHead>
          <TableRow>
            <TableCell sx={HEADER_STYLE}>Sección</TableCell>
            <TableCell sx={HEADER_STYLE}>Código</TableCell>
            <TableCell sx={HEADER_STYLE}>Documentos</TableCell>
            <TableCell sx={HEADER_STYLE}>Archivo</TableCell>
            <TableCell sx={HEADER_STYLE}>Enlace</TableCell>
            <TableCell sx={HEADER_STYLE} align="right">
              Acciones
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {documentsList.map((doc, index) => {
            const attached = attachedDocuments[doc.code];
            const hasData = attached && (attached.file || attached.link);
            const fileName =
              attached?.file instanceof File
                ? attached.file.name
                : typeof attached?.file === "string"
                  ? attached.file.split("/").pop()
                  : "";

            return (
              <TableRow
                key={`${doc.code}-${index}`}
                hover
                sx={{ backgroundColor: "#fff" }}
              >
                <TableCell sx={CELL_STYLE}>{doc.nombreSeccion}</TableCell>
                <TableCell sx={CELL_STYLE}>{doc.code}</TableCell>
                <TableCell sx={CELL_STYLE}>{doc.name}</TableCell>
                <TableCell sx={CELL_STYLE}>
                  {fileName ? (
                    <Box
                      onClick={() => handleDownload(attached.file)}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        color: "#2563EB",
                        cursor: "pointer",
                      }}
                    >
                      <PaperclipIcon sx={{ color: "#1164E7" }} />
                      <Typography
                        sx={{
                          fontSize: "14px",
                          "&:hover": { textDecoration: "underline" },
                        }}
                      >
                        {fileName}
                      </Typography>
                    </Box>
                  ) : (
                    "-"
                  )}
                </TableCell>
                <TableCell sx={CELL_STYLE}>
                  {attached?.link ? (
                    <Typography
                      component="a"
                      href={
                        /^https?:\/\//i.test(attached.link)
                          ? attached.link
                          : `https://${attached.link}`
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        fontSize: "14px",
                        color: "#2563EB",
                        textDecoration: "none",
                        "&:hover": { textDecoration: "underline" },
                      }}
                    >
                      {attached.link}
                    </Typography>
                  ) : (
                    "-"
                  )}
                </TableCell>
                <TableCell sx={CELL_STYLE} align="right">
                  {hasData ? (
                    <IconButton
                      onClick={() => onAttach(doc.code)}
                      sx={{
                        color: "#14205B",
                        "&:hover": { backgroundColor: "#f1f5f9" },
                      }}
                    >
                      <EditPencilIcon sx={{ fontSize: 18 }} />
                    </IconButton>
                  ) : (
                    <Button
                      variant="outlined"
                      size="small"
                      onClick={() => onAttach(doc.code)}
                      startIcon={<PlusIcon style={{ width: 14, height: 14 }} />}
                      sx={{
                        textTransform: "none",
                        borderRadius: "8px",
                        fontWeight: 600,
                        fontSize: "13px",
                        color: "#2563EB",
                        borderColor: "#2563EB",
                        "&:hover": {
                          borderColor: "#1D4ED8",
                          backgroundColor: "rgba(37, 99, 235, 0.04)",
                        },
                      }}
                    >
                      Adjuntar
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
