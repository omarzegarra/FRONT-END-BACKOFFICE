"use client";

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
  CircularProgress,
} from "@mui/material";
import { ArrowsExchangeIcon } from "@global/icons";
import { Breadcrumb } from "modules/gestion-emisiones/shared/Breadcrumb";
import { TransferirValoresModal } from "./TransferirValoresModal";
import { ArrowBackIcon } from "@global/icons/ArrowBackIcon";

interface Props {
  onBack: () => void;
  onTransfer: () => void;
  investors: any[];
  isLoading?: boolean;
  isModalOpen: boolean;
  onCloseModal: () => void;
  onPerformTransfer: (fromId: string, toId: string, quantity: number) => void;
  isTransferring: boolean;
  moneda: "PEN" | "USD" | null;
}

export const ValoresLayout = ({
  onBack,
  onTransfer,
  investors,
  isLoading = false,
  isModalOpen,
  onCloseModal,
  onPerformTransfer,
  isTransferring,
  moneda,
}: Props) => {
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
            {
              label: "Emisiones",
              href: "/intranet/gestion-emisiones/emisiones",
            },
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

          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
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
            <Button
              variant="contained"
              onClick={(e) => {
                e.currentTarget.blur();
                onTransfer();
              }}
              disabled={isLoading || investors.length === 0}
              startIcon={<ArrowsExchangeIcon sx={{ color: "white" }} />}
              sx={{
                backgroundColor: "#1164E7",
                textTransform: "none",
                borderRadius: "10px",
                fontWeight: 600,
                height: "44px",
                px: "20px",
                "&:hover": { backgroundColor: "#0D54C4" },
                "&.Mui-disabled": {
                  backgroundColor: "#B2CCFF",
                  color: "#FFFFFF",
                },
              }}
            >
              Transferir valores
            </Button>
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
              {isLoading ? (
                <TableRow>
                  <TableCell
                    colSpan={2}
                    sx={{ textAlign: "center", py: "40px" }}
                  >
                    <CircularProgress size={28} />
                  </TableCell>
                </TableRow>
              ) : investors.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={2}
                    sx={{ textAlign: "center", py: "40px", color: "#667085" }}
                  >
                    No hay inversionistas registrados en esta emisión
                  </TableCell>
                </TableRow>
              ) : (
                investors.map((inv) => (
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
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>

      <TransferirValoresModal
        open={isModalOpen}
        onClose={onCloseModal}
        investors={investors}
        onTransfer={onPerformTransfer}
        isTransferring={isTransferring}
        moneda={moneda}
      />
    </Box>
  );
};
