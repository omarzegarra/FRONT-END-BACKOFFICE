import {
  Box,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  IconButton,
  LinearProgress,
} from "@mui/material";

interface InvestorAssignmentSectionProps {
  onAddInvestor: () => void;
  onCancel: () => void;
  onRegister: () => void;
  investors?: any[];
  emissionData: any;
  onRemoveInvestor: (id: string) => void;
  onUpdateQuantity: (id: string, quantity: number) => void;
  isLoading?: boolean;
  mode?: "create" | "edit";
  error?: string | null;
}

export const InvestorAssignmentSection = ({
  onAddInvestor,
  onCancel,
  onRegister,
  investors = [],
  emissionData,
  onRemoveInvestor,
  onUpdateQuantity,
  isLoading,
  mode = "create",
  error = null,
}: InvestorAssignmentSectionProps) => {
  const totalToAssign = Number(emissionData?.cantidadValores || 0);
  const totalAssigned = investors.reduce(
    (acc, inv) => acc + (Number(inv.quantity) || 0),
    0,
  );
  const remaining = totalToAssign - totalAssigned;
  const progressBar =
    totalToAssign > 0 ? (totalAssigned / totalToAssign) * 100 : 0;
  const isComplete = totalAssigned === totalToAssign && totalToAssign > 0;
  const isExceeded = totalAssigned > totalToAssign;

  const getStatusText = () => {
    if (isExceeded) return `exceso: ${totalAssigned - totalToAssign} valores`;
    if (isComplete) return "Distribución completa";
    return `Faltan: ${remaining} valores`;
  };

  const getStatusColor = () => {
    if (isExceeded) return "#D32F2F";
    if (isComplete) return "#2E7D32";
    return "#1164E7";
  };

  const isEdit = mode === "edit";
  const getRegisterButtonLabel = () => {
    if (isLoading) return isEdit ? "Actualizando..." : "Registrando...";
    return isEdit ? "Actualizar emisión" : "Registrar emisión";
  };

  return (
    <Box
      sx={{
        backgroundColor: "#FFFFFF",
        borderRadius: "10px",
        p: "32px",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.05)",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          mb: "24px",
        }}
      >
        <Box>
          <Typography
            sx={{
              color: "#14205B",
              fontWeight: 700,
              fontSize: "20px",
              mb: "8px",
            }}
          >
            Asignación de inversionistas
          </Typography>
          <Typography
            sx={{
              color: "#667085",
              fontSize: "14px",
            }}
          >
            {isEdit
              ? "Modifique la cantidad de valores por inversionista y guarde los cambios."
              : "Seleccione e ingrese la cantidad de valores por inversionista."}
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 5V19M5 12H19"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          }
          onClick={onAddInvestor}
          sx={{
            borderRadius: "10px",
            textTransform: "none",
            fontSize: "14px",
            fontWeight: 600,
            px: "20px",
            height: "44px",
            backgroundColor: "#1164E7",
            "&:hover": {
              backgroundColor: "#0D54C4",
            },
          }}
        >
          Agregar inversionista
        </Button>
      </Box>
      {investors.length > 0 ? (
        <>
          <Box sx={{ mb: "32px" }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: "8px",
              }}
            >
              <Typography
                sx={{ color: "#14205B", fontWeight: 600, fontSize: "14px" }}
              >
                Distribución
              </Typography>
              <Typography
                sx={{
                  color: getStatusColor(),
                  fontWeight: 600,
                  fontSize: "12px",
                }}
              >
                {getStatusText()}
              </Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={isExceeded ? 100 : Math.min(progressBar, 100)}
              sx={{
                height: "8px",
                borderRadius: "4px",
                backgroundColor: "#F2F4F7",
                "& .MuiLinearProgress-bar": {
                  backgroundColor: getStatusColor(),
                  borderRadius: "4px",
                },
              }}
            />
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                mt: "8px",
              }}
            >
              <Typography sx={{ color: "#667085", fontSize: "12px" }}>
                {investors.length} asignado{investors.length !== 1 ? "s" : ""}
              </Typography>
              <Typography sx={{ color: "#667085", fontSize: "12px" }}>
                {totalToAssign} total
              </Typography>
            </Box>
          </Box>

          <TableContainer
            sx={{
              border: "1px solid #F2F4F7",
              borderRadius: "10px",
              overflow: "hidden",
            }}
          >
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: "#EFF4FF", height: "56px" }}>
                  <TableCell
                    sx={{
                      color: "#14205B",
                      fontWeight: 600,
                      borderBottom: "1px solid #E4E7EC",
                      pl: "24px",
                    }}
                  >
                    Inversionista
                  </TableCell>
                  <TableCell
                    sx={{
                      color: "#14205B",
                      fontWeight: 600,
                      borderBottom: "1px solid #E4E7EC",
                      textAlign: "right",
                    }}
                  >
                    Cantidad de valores
                  </TableCell>
                  <TableCell
                    sx={{
                      color: "#14205B",
                      fontWeight: 600,
                      borderBottom: "1px solid #E4E7EC",
                      textAlign: "right",
                    }}
                  >
                    Valor nominal
                  </TableCell>
                  <TableCell
                    sx={{
                      color: "#14205B",
                      fontWeight: 600,
                      borderBottom: "1px solid #E4E7EC",
                      textAlign: "center",
                      pr: "24px",
                    }}
                  >
                    Acción
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {investors.map((investor) => (
                  <TableRow key={investor.id} sx={{ height: "56px" }}>
                    <TableCell
                      sx={{
                        color: "#344054",
                        py: "0px",
                        pl: "24px",
                        borderBottom: "1px solid #F2F4F7",
                      }}
                    >
                      {investor.name}
                    </TableCell>
                    <TableCell sx={{ textAlign: "right", py: "12px" }}>
                      <TextField
                        type="number"
                        value={investor.quantity || ""}
                        onChange={(e) =>
                          onUpdateQuantity(
                            investor.id,
                            parseInt(e.target.value),
                          )
                        }
                        placeholder="0"
                        size="small"
                        sx={{
                          width: "120px",
                          "& .MuiOutlinedInput-root": {
                            borderRadius: "8px",
                            height: "40px",
                          },
                        }}
                      />
                    </TableCell>
                    <TableCell
                      sx={{
                        textAlign: "right",
                        py: "0px",
                        borderBottom: "1px solid #F2F4F7",
                      }}
                    >
                      {(
                        Number(investor.quantity || 0) * 10000
                      ).toLocaleString()}
                    </TableCell>
                    <TableCell
                      sx={{
                        textAlign: "center",
                        py: "0px",
                        pr: "24px",
                        borderBottom: "1px solid #F2F4F7",
                      }}
                    >
                      <IconButton
                        onClick={() => onRemoveInvestor(investor.id)}
                        sx={{ color: "#F04438" }}
                      >
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M3 6H5H21M19 6V20C19 20.5304 18.7893 21.0391 18.4142 21.4142C18.0391 21.7893 17.5304 22 17 22H7C6.46957 22 5.96086 21.7893 5.58579 21.4142C5.21071 21.0391 5 20.5304 5 20V6M8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6M10 11V17M14 11V17"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </>
      ) : (
        <Box sx={{ py: "40px", textAlign: "left" }}>
          <Typography sx={{ color: "#98A2B3", fontSize: "14px" }}>
            Aún no tienes asignados los inversionistas.
          </Typography>
        </Box>
      )}
      {error && (
        <Typography
          sx={{
            color: "#D92D20",
            fontSize: "14px",
            textAlign: "center",
            mb: "16px",
          }}
        >
          {error}
        </Typography>
      )}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          gap: "16px",
          mt: "48px",
        }}
      >
        <Button
          variant="outlined"
          onClick={onCancel}
          disabled={isLoading}
          sx={{
            borderRadius: "10px",
            textTransform: "none",
            fontSize: "16px",
            fontWeight: 600,
            px: "48px",
            height: "52px",
            color: "#1164E7",
            borderColor: "#1164E7",
            "&:hover": {
              borderColor: "#0D54C4",
              backgroundColor: "#F2F8FF",
            },
          }}
        >
          Cancelar
        </Button>
        <Button
          variant="contained"
          disabled={!isComplete || isLoading}
          onClick={onRegister}
          sx={{
            borderRadius: "10px",
            textTransform: "none",
            fontSize: "16px",
            fontWeight: 600,
            px: "48px",
            height: "52px",
            backgroundColor: "#1164E7",
            boxShadow: "none",
            "&.Mui-disabled": {
              backgroundColor: "#B2CCFF",
              color: "#FFFFFF",
            },
            "&:hover": {
              backgroundColor: "#0D54C4",
              boxShadow: "none",
            },
          }}
        >
          {getRegisterButtonLabel()}
        </Button>
      </Box>
    </Box>
  );
};
