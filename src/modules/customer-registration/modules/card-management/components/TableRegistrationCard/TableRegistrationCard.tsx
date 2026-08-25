"use client";
import { FilterSearchIcon } from "@global/icons";
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { useTableRegistrationCard } from "./useTableRegistrationCard";
import { AdvancedFilters } from "../AdvancedFilters/AdvancedFilters";

export const TableRegistrationCard = () => {
  const { advancedFilters } = useTableRegistrationCard();

  return (
    <>
      {advancedFilters.open && (
        <AdvancedFilters
          open={advancedFilters.open}
          onClose={advancedFilters.closeModal}
        />
      )}
      <Box sx={{ marginTop: "20px", paddingX: { xs: "20px", lg: "0" } }}>
        <TableContainer
          sx={{
            paddingBottom: "20px",
            overflowX: "auto",
            "&::-webkit-scrollbar": {
              height: "18px",
            },
            "&::-webkit-scrollbar-track": {
              background: "#74C947",
              borderRadius: "10px",
              height: "18px",
            },
            "&::-webkit-scrollbar-thumb": {
              background: "#FFFFFF",
              borderRadius: "10px",
              border: "2px solid transparent",
              backgroundClip: "content-box",
            },
          }}
        >
          <Table
            sx={{
              minWidth: "max-content",
            }}
          >
            <TableHead
              sx={{
                backgroundColor: "skyblue.600",
              }}
            >
              <TableRow>
                <TableCell align="center" sx={{ width: "50px" }}>
                  <button type="button" onClick={advancedFilters.openModal}>
                    <FilterSearchIcon />
                  </button>
                </TableCell>
                <TableCell align="center" sx={{ width: "120px" }}>
                  Cód. Cuenta
                </TableCell>
                <TableCell align="center" sx={{ width: "120px" }}>
                  Estado
                </TableCell>
                <TableCell align="center" sx={{ width: "190px" }}>
                  Apellidos y Nombres
                </TableCell>
                <TableCell align="center" sx={{ width: "120px" }}>
                  Ver PDF
                </TableCell>
                <TableCell align="center" sx={{ width: "120px" }}>
                  PDF Aprob.
                </TableCell>
                <TableCell align="center" sx={{ width: "120px" }}>
                  Ver Requisitos
                </TableCell>
                <TableCell align="center" sx={{ width: "120px" }}>
                  Cód. CAVALI
                </TableCell>
                <TableCell align="center" sx={{ width: "120px" }}>
                  Doc. Cliente
                </TableCell>
                <TableCell align="center" sx={{ width: "130px" }}>
                  Funcionario
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody
              sx={{
                backgroundColor: "#FFFFFF",
              }}
            >
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </>
  );
};
