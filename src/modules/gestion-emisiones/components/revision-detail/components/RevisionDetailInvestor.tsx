"use client";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";

interface Props {
  investors: any[];
}

export const RevisionDetailInvestors = ({ investors = [] }: Props) => {
  return (
    <Box sx={{ mb: "24px" }}>
      <Typography
        sx={{ color: "#14205B", fontWeight: 700, fontSize: "18px", mb: "16px" }}
      >
        Inversionistas
      </Typography>
      <TableContainer
        component={Paper}
        sx={{
          borderRadius: "10px",
          boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.05)",
          border: "1px solid #E4E7EC",
        }}
      >
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#EAF7FF", height: "56px" }}>
              <TableCell
                sx={{
                  color: "#14205B",
                  fontWeight: 600,
                  pl: "24px",
                  borderBottom: "none",
                }}
              >
                Inversionista
              </TableCell>
              <TableCell
                sx={{
                  color: "#14205B",
                  fontWeight: 600,
                  textAlign: "center",
                  borderBottom: "none",
                }}
              >
                Cantidad de valores
              </TableCell>
              <TableCell
                sx={{
                  color: "#14205B",
                  fontWeight: 600,
                  textAlign: "right",
                  pr: "24px",
                  borderBottom: "none",
                }}
              >
                Valor nominal
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {investors.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={3}
                  sx={{
                    textAlign: "center",
                    color: "#98A2B3",
                    py: "24px",
                    borderBottom: "none",
                  }}
                >
                  Sin inversionistas asignados
                </TableCell>
              </TableRow>
            ) : (
              investors.map((row: any, index: number) => {
                const valorNominalRow = Number(row.valorNominal ?? 0) || 0;
                return (
                  <TableRow key={index} sx={{ height: "56px" }}>
                    <TableCell
                      sx={{
                        color: "#344054",
                        pl: "24px",
                        borderBottom:
                          index === investors.length - 1
                            ? "none"
                            : "1px solid #F2F4F7",
                      }}
                    >
                      {row.nombreInversionista || row.name}
                    </TableCell>
                    <TableCell
                      sx={{
                        color: "#344054",
                        textAlign: "center",
                        borderBottom:
                          index === investors.length - 1
                            ? "none"
                            : "1px solid #F2F4F7",
                      }}
                    >
                      {row.cantidadValores ?? row.quantity}
                    </TableCell>
                    <TableCell
                      sx={{
                        color: "#344054",
                        textAlign: "right",
                        pr: "24px",
                        borderBottom:
                          index === investors.length - 1
                            ? "none"
                            : "1px solid #F2F4F7",
                      }}
                    >
                      {valorNominalRow.toLocaleString()}
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};
