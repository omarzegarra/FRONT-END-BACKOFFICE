import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Chip,
  Box,
  Typography,
  Select,
  MenuItem,
  IconButton,
} from "@mui/material";
import { ArrowRightIcon } from "@global/icons";
import { useEffect, useMemo, useState } from "react";
import { CronogramaDetailTooltip } from "./CronogramaDetailTooltip";
import { RegistrarPagoCuotaRequest } from "modules/gestion-emisiones/types/cronograma.types";
import { adaptCronogramaConsolidado } from "modules/gestion-emisiones/adapters/cronograma.adapter";
import { RegisterPaymentContainer } from "./register-payment/container/RegisterPaymentContainer";

type CronogramaPeriodRow = ReturnType<
  typeof adaptCronogramaConsolidado
>[number];

const currencySymbol = (m?: string) =>
  !m || m === "USD" || m === "Dolares" ? "$" : "S/";

const tieneMonto = (monto?: number | null) => Number(monto ?? 0) > 0;

const tieneObligacionPagable = (row: CronogramaPeriodRow) => {
  const totalObligacion = row.raw?.totalObligacion;

  return totalObligacion !== null && totalObligacion !== undefined
    ? tieneMonto(totalObligacion)
    : tieneMonto(row.raw?.capital) || tieneMonto(row.raw?.interes);
};

const tieneComisionPagable = (row: CronogramaPeriodRow) =>
  tieneMonto(row.raw?.totalComision);

const tienePagoPendiente = (row: CronogramaPeriodRow) =>
  tieneObligacionPagable(row) || tieneComisionPagable(row);

interface Props {
  periods: CronogramaPeriodRow[];
  nemonico: string;
  usuario: string;
  onRegisterPayment: (
    payload: RegistrarPagoCuotaRequest | RegistrarPagoCuotaRequest[],
  ) => Promise<boolean>;
  isRegisteringPago?: boolean;
  variant?: "full" | "simple";
  hideActionColumn?: boolean;
  hideCommissionColumns?: boolean;
  hideTotalStatus?: boolean;
  emisionEstado?: string;
  moneda?: string;
  monedaComision?: string;
}

export const CronogramaTable = ({
  periods,
  nemonico,
  usuario,
  onRegisterPayment,
  isRegisteringPago = false,
  variant = "full",
  hideActionColumn = false,
  hideCommissionColumns = false,
  hideTotalStatus = false,
  emisionEstado,
  moneda,
  monedaComision,
}: Props) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(8);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [selectedPeriodo, setSelectedPeriodo] = useState<number | null>(null);

  const [tablePeriods, setTablePeriods] =
    useState<CronogramaPeriodRow[]>(periods);

  const selectedPeriod =
    selectedPeriodo !== null
      ? (tablePeriods.find((p) => p.periodo === selectedPeriodo) ?? null)
      : null;

  useEffect(() => {
    setTablePeriods(periods);
    setPage(0);
  }, [periods]);

  const nextPayablePeriodo = useMemo(() => {
    const firstUnpaid = tablePeriods
      .filter((p) => p.periodo !== 0 && tienePagoPendiente(p))
      .find((p) => p.estado !== "Pagado");
    return firstUnpaid?.periodo ?? null;
  }, [tablePeriods]);

  const handleOpenModal = (period: CronogramaPeriodRow) => {
    setSelectedPeriodo(period.periodo);
    setIsModalOpen(true);
  };

  const handleConfirmPayment = async (
    payload: RegistrarPagoCuotaRequest,
  ): Promise<boolean> => {
    const success = await onRegisterPayment(payload);

    if (success) {
      setIsModalOpen(false);
      setSelectedPeriodo(null);
    }

    return success;
  };

  const handleChangeRowsPerPage = (event: any) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleNextPage = () => {
    if ((page + 1) * rowsPerPage < tablePeriods.length) setPage(page + 1);
  };

  const handlePrevPage = () => {
    if (page > 0) setPage(page - 1);
  };

  const startIndex = page * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const currentPeriods = tablePeriods.slice(startIndex, endIndex);
  const isFull = variant === "full";

  return (
    <Box>
      <TableContainer
        sx={{
          borderRadius: "10px",
          boxShadow: "none",
          border: "1px solid #E4E7EC",
          mb: "20px",
          backgroundColor: "white",
          overflow: "auto",
        }}
      >
        <Table sx={{ minWidth: "1200px" }}>
          <TableHead sx={{ backgroundColor: "#EFF4FF" }}>
            <TableRow>
              {[
                "Periodo",
                "Fecha",
                "Capital",
                "Amortización",
                "Interés",
                "Total",
                ...(isFull
                  ? [
                      ...(!hideCommissionColumns
                        ? ["COM Admin", "IGV", "Total COM Adm"]
                        : []),
                      "Última fecha de pago",
                      "Estado",
                      ...(!hideActionColumn ? ["Acción"] : []),
                    ]
                  : []),
              ].map((head) => (
                <TableCell
                  key={head}
                  sx={{
                    color: "#14205B",
                    fontWeight: 700,
                    fontSize: "12px",
                    py: "16px",
                    whiteSpace: "nowrap",
                  }}
                >
                  {head}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {currentPeriods.map((row) => (
              <TableRow key={row.periodo}>
                <TableCell sx={{ color: "#344054", fontWeight: 500 }}>
                  {row.periodo}
                </TableCell>
                <TableCell
                  sx={{
                    color: "#344054",
                    fontWeight: 500,
                    whiteSpace: "nowrap",
                  }}
                >
                  {row.fecha}
                </TableCell>
                <TableCell
                  sx={{
                    color: "#344054",
                    fontWeight: 500,
                    whiteSpace: "nowrap",
                  }}
                >
                  {row.capital}
                </TableCell>
                <TableCell
                  sx={{
                    color: "#344054",
                    fontWeight: 500,
                    whiteSpace: "nowrap",
                  }}
                >
                  {row.amortizacion}
                </TableCell>
                <TableCell
                  sx={{
                    color: "#344054",
                    fontWeight: 500,
                    whiteSpace: "nowrap",
                  }}
                >
                  {row.interes}
                </TableCell>
                <TableCell sx={{ py: 1, whiteSpace: "nowrap" }}>
                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    <Typography
                      sx={{
                        fontSize: "14px",
                        fontWeight: 600,
                        color: "#344054",
                      }}
                    >
                      {row.total}
                    </Typography>
                    {row.periodo !== 0 && tieneObligacionPagable(row) && (
                      <CronogramaDetailTooltip
                        title="Total Amortización + Interés"
                        total={row.raw.capital + row.raw.interes}
                        pagado={row.raw.montoObligacionPagado}
                        pendiente={row.raw.saldoObligacionPendiente}
                        symbol={currencySymbol(moneda)}
                      />
                    )}
                  </Box>
                  {!hideTotalStatus &&
                    row.periodo !== 0 &&
                    tieneObligacionPagable(row) && (
                      <Typography
                        sx={{
                          fontSize: "11px",
                          fontWeight: 500,
                          color:
                            row.totalStatus === "Pagado"
                              ? "#027A48"
                              : "#B54708",
                        }}
                      >
                        {row.totalStatus}
                      </Typography>
                    )}
                </TableCell>
                {isFull && (
                  <>
                    {!hideCommissionColumns && (
                      <>
                        <TableCell
                          sx={{
                            color: "#344054",
                            fontWeight: 500,
                            whiteSpace: "nowrap",
                          }}
                        >
                          {row.comAdmin}
                        </TableCell>
                        <TableCell
                          sx={{
                            color: "#344054",
                            fontWeight: 500,
                            whiteSpace: "nowrap",
                          }}
                        >
                          {row.igv}
                        </TableCell>
                        <TableCell sx={{ py: 1, whiteSpace: "nowrap" }}>
                          <Box sx={{ display: "flex", alignItems: "center" }}>
                            <Typography
                              sx={{
                                fontSize: "14px",
                                fontWeight: 600,
                                color: "#344054",
                              }}
                            >
                              {row.totalComAdm}
                            </Typography>
                            {row.periodo !== 0 && tieneComisionPagable(row) && (
                              <CronogramaDetailTooltip
                                title="Comisión Administrativa + IGV"
                                total={row.raw.totalComision}
                                pagado={row.raw.montoComisionPagado}
                                pendiente={row.raw.saldoComisionPendiente}
                                symbol={currencySymbol(
                                  monedaComision || moneda,
                                )}
                              />
                            )}
                          </Box>
                          {row.periodo !== 0 && tieneComisionPagable(row) && (
                            <Typography
                              sx={{
                                fontSize: "11px",
                                fontWeight: 500,
                                color:
                                  row.comAdminStatus === "Pagado"
                                    ? "#027A48"
                                    : "#B54708",
                              }}
                            >
                              {row.comAdminStatus}
                            </Typography>
                          )}
                        </TableCell>
                      </>
                    )}
                    <TableCell
                      sx={{
                        color: "#344054",
                        fontWeight: 500,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {row.fechaUltimoPago || "-"}
                    </TableCell>
                    <TableCell>
                      {row.periodo !== 0 && tienePagoPendiente(row) && (
                        <Chip
                          label={row.estado}
                          sx={{
                            backgroundColor:
                              row.estado === "Pendiente"
                                ? "#FFFAEB"
                                : row.estado === "Parcial"
                                  ? "#FFEDD5"
                                  : "#ECFDF3",
                            color:
                              row.estado === "Pendiente"
                                ? "#B54708"
                                : row.estado === "Parcial"
                                  ? "#C2410C"
                                  : "#027A48",
                            fontWeight: 700,
                            borderRadius: "4px",
                            fontSize: "14px",
                            height: "28px",
                            width: "100px",
                          }}
                        />
                      )}
                    </TableCell>
                    {!hideActionColumn &&
                      row.periodo !== 0 &&
                      tienePagoPendiente(row) && (
                        <TableCell>
                          <Button
                            variant="contained"
                            size="small"
                            disabled={
                              emisionEstado !== "Autorizado" ||
                              row.estado === "Pagado" ||
                              row.periodo !== nextPayablePeriodo
                            }
                            onClick={() => handleOpenModal(row)}
                            sx={{
                              textTransform: "none",
                              backgroundColor: "#1164E7",
                              borderRadius: "8px",
                              fontSize: "12px",
                              fontWeight: 600,
                              whiteSpace: "nowrap",
                              px: 2,
                              width: "120px",
                              height: "32px",
                              "&.Mui-disabled": {
                                backgroundColor: "#B2CCFF",
                                color: "#FFFFFF",
                                opacity: 0.7,
                              },
                            }}
                          >
                            Registrar pago
                          </Button>
                        </TableCell>
                      )}
                  </>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          px: "10px",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <Typography
            sx={{ color: "#1A3382", fontSize: "14px", fontWeight: 500 }}
          >
            Mostrar
          </Typography>
          <Select
            value={rowsPerPage}
            onChange={handleChangeRowsPerPage}
            size="small"
            MenuProps={{ disableAutoFocusItem: true }}
            sx={{
              height: "36px",
              borderRadius: "8px",
              fontSize: "14px",
              color: "#1A3382",
              fontWeight: 500,
              backgroundColor: "white",
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#E4E7EC",
                borderWidth: "1px",
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: "#D0D5DD",
                borderWidth: "1px",
              },
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderColor: "#1A3382",
                borderWidth: "1px",
              },
              "& .MuiSelect-icon": { color: "#1A3382" },
              "& .MuiSelect-select": { py: "8px", px: "14px" },
            }}
          >
            <MenuItem value={8}>08</MenuItem>
            <MenuItem value={10}>10</MenuItem>
            <MenuItem value={20}>20</MenuItem>
          </Select>
          <Typography
            sx={{ color: "#1A3382", fontSize: "14px", fontWeight: 500 }}
          >
            de {tablePeriods.length} entradas
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            gap: "8px",
            backgroundColor: "white",
            padding: "8px",
            borderRadius: "10px",
          }}
        >
          <IconButton
            onClick={handlePrevPage}
            disabled={page === 0}
            sx={{
              borderRadius: "8px",
              width: "32px",
              height: "32px",
              backgroundColor: page === 0 ? "#F9FAFB" : "#F2F8FF",
              "&:hover": { backgroundColor: "#E4F0FF" },
              "&.Mui-disabled": { backgroundColor: "#F9FAFB", opacity: 0.5 },
            }}
          >
            <ArrowRightIcon
              fill={page === 0 ? "#98A2B3" : "#1164E7"}
              sx={{ fontSize: "14px", transform: "rotate(180deg)" }}
            />
          </IconButton>
          <IconButton
            onClick={handleNextPage}
            disabled={(page + 1) * rowsPerPage >= tablePeriods.length}
            sx={{
              borderRadius: "8px",
              width: "32px",
              height: "32px",
              backgroundColor:
                (page + 1) * rowsPerPage >= tablePeriods.length
                  ? "#F9FAFB"
                  : "#F2F8FF",
              "&:hover": { backgroundColor: "#E4F0FF" },
              "&.Mui-disabled": { backgroundColor: "#F9FAFB", opacity: 0.5 },
            }}
          >
            <ArrowRightIcon
              fill={
                (page + 1) * rowsPerPage >= tablePeriods.length
                  ? "#98A2B3"
                  : "#1164E7"
              }
              sx={{ fontSize: "14px" }}
            />
          </IconButton>
        </Box>
      </Box>

      {!hideActionColumn && (
        <RegisterPaymentContainer
          open={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onConfirm={handleConfirmPayment}
          periodData={selectedPeriod}
          nemonico={nemonico}
          usuario={usuario}
          isSubmitting={isRegisteringPago}
          moneda={moneda}
          monedaComision={monedaComision}
        />
      )}
    </Box>
  );
};
