"use client";

import { useState } from "react";
import {
  Box,
  Typography,
  Button,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import { Breadcrumb } from "modules/gestion-emisiones/shared/Breadcrumb";
import { RevisionRejectModal } from "modules/gestion-emisiones/shared/RevisionReejectModal";
import { RevisionApproveModal } from "modules/gestion-emisiones/shared/RevisionApproveModal";
import { ArrowBackIcon } from "@global/icons/ArrowBackIcon";

interface Props {
  onBack: () => void;
  investors: any[];
  estado: string;
  onAprobar: () => void;
  onRechazar: (motivo: string) => void;
  accionRealizada?: boolean;
  hasPendientes?: boolean;
  isAprobando?: boolean;
  isRechazando?: boolean;
}

export const RevisionValoresLayout = ({
  onBack,
  investors,
  estado,
  onAprobar,
  onRechazar,
  accionRealizada = false,
  hasPendientes = false,
  isAprobando = false,
  isRechazando = false,
}: Props) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);

  const handleConfirmAprobar = () => {
    setIsModalOpen(false);
    onAprobar();
  };

  const handleConfirmRechazar = (motivo: string) => {
    setIsRejectModalOpen(false);
    onRechazar(motivo);
  };

  return (
    <Box sx={{ minHeight: "100vh" }}>
      <Box
        sx={{
          backgroundColor: "white",
          borderBottom: "1px solid #E4E7EC",
          borderRadius: "10px",
          mb: "24px",
        }}
      >
        <Breadcrumb
          items={[
            {
              label: "Gestión de Emisiones",
              href: "/intranet/gestion-emisiones",
            },
            { label: "Revisión", href: "/intranet/gestion-emisiones/revision" },
            { label: "Gestión de valores" },
          ]}
        />

        <Box
          sx={{
            px: "24px",
            py: "20px",
            display: "flex",
            flexDirection: "column",
            gap: "24px",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <IconButton onClick={onBack} sx={{ color: "#14205B", p: 0 }}>
              <ArrowBackIcon />
            </IconButton>
            <Typography
              variant="h1"
              sx={{ fontSize: "28px", fontWeight: 700, color: "#14205B" }}
            >
              Gestión de valores
            </Typography>
          </Box>

          <Box>
            <Typography
              sx={{
                color: "#14205B",
                fontWeight: 700,
                fontSize: "18px",
                lineHeight: "1",
              }}
            >
              Transferencia de valores
            </Typography>
          </Box>
        </Box>
      </Box>

      <Box sx={{ mt: "32px" }}>
        <TableContainer
          component={Paper}
          sx={{
            boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.05)",
            border: "none",
            borderRadius: "10px",
            backgroundColor: "#FFFFFF",
          }}
        >
          <Table>
            <TableHead sx={{ backgroundColor: "#EAF7FF" }}>
              <TableRow>
                <TableCell
                  sx={{
                    color: "#5D7398",
                    fontWeight: 600,
                    fontSize: "14px",
                    pl: "24px",
                  }}
                >
                  Inversionista
                </TableCell>
                <TableCell
                  align="right"
                  sx={{
                    color: "#5D7398",
                    fontWeight: 600,
                    fontSize: "14px",
                    pr: "24px",
                  }}
                >
                  Valores asignados
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {investors.map((inv) => (
                <TableRow key={inv.id}>
                  <TableCell
                    sx={{ color: "#344054", fontWeight: 500, pl: "24px" }}
                  >
                    {inv.name}
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{ color: "#344054", fontWeight: 500, pr: "24px" }}
                  >
                    {inv.quantity}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>

      {hasPendientes && !accionRealizada && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            gap: "16px",
            mt: "32px",
            mb: "16px",
          }}
        >
          <Button
            variant="outlined"
            onClick={() => setIsRejectModalOpen(true)}
            disabled={isAprobando || isRechazando}
            sx={{
              borderRadius: "8px",
              width: "160px",
              height: "48px",
              fontWeight: 600,
              color: "#EA5455",
              borderColor: "#EA5455",
              textTransform: "none",
              "&:hover": {
                borderColor: "#c84748",
                backgroundColor: "#FCEAE9",
              },
            }}
          >
            ✕ Rechazar
          </Button>
          <Button
            variant="contained"
            onClick={() => setIsModalOpen(true)}
            disabled={isAprobando || isRechazando}
            sx={{
              borderRadius: "8px",
              width: "160px",
              height: "48px",
              fontWeight: 600,
              backgroundColor: "#1164E7",
              color: "white",
              textTransform: "none",
              "&:hover": { backgroundColor: "#0D54C4" },
            }}
          >
            {isAprobando ? "Aprobando..." : "✓ Aprobar"}
          </Button>
        </Box>
      )}

      <RevisionApproveModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleConfirmAprobar}
      />

      <RevisionRejectModal
        open={isRejectModalOpen}
        onClose={() => setIsRejectModalOpen(false)}
        onConfirm={handleConfirmRechazar}
      />
    </Box>
  );
};
