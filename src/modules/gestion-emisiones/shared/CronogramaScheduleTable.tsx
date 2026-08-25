import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Chip,
  Box,
  Typography,
  IconButton,
} from "@mui/material";
import { ArrowRightIcon } from "@global/icons";
import { useEffect, useState } from "react";
import { CronogramaDetailTooltip } from "modules/gestion-emisiones/components/cronograma/components/CronogramaDetailTooltip";
import { RegistrarPagoCuotaRequest } from "modules/gestion-emisiones/types/cronograma.types";
import { RegisterPaymentContainer } from "../components/cronograma/components/register-payment/container/RegisterPaymentContainer";

export interface CronogramaPeriod {
  periodo: number;
  fecha: string;
  capital: string;
  amortizacion: string;
  interes: string;
  total: string;
  totalStatus: string;
  comAdmin: string;
  comAdminStatus: string;
  igv: string;
  totalComAdm: string;
  fechaUltimoPago?: string;
  estado: string;
  raw?: any;
}

interface Props {
  periods: CronogramaPeriod[];
  nemonico?: string;
  usuario?: string;
  onRegisterPayment: (
    payload: RegistrarPagoCuotaRequest | RegistrarPagoCuotaRequest[],
  ) => Promise<boolean>;
  isRegisteringPago?: boolean;
  variant?: "full" | "simple" | "consolidated";
  moneda?: string;
  monedaComision?: string;
}

const currencySymbol = (m?: string) =>
  !m || m === "USD" || m === "Dolares" ? "$" : "S/";

const SIMPLE_HEADERS = [
  "Periodo",
  "Fecha",
  "Monto P.",
  "Amortización",
  "Interés",
  "Total",
];
const CONSOLIDATED_HEADERS = [
  "Periodo",
  "Fecha",
  "Monto P.",
  "Amortización",
  "Interés",
  "Total",
  "Última fecha de pago",
  "Estado",
  "Acción",
];
const FULL_HEADERS = [
  "Periodo",
  "Fecha",
  "Capital",
  "Amortización",
  "Interés",
  "Cuota (amortización + interés)",
  "Comisión adm.",
  "IGV",
  "Total comisión",
  "Última fecha de pago",
  "Estado",
  "Acción",
];

export const CronogramaScheduleTable = ({
  periods,
  nemonico = "",
  usuario = "",
  onRegisterPayment,
  isRegisteringPago = false,
  variant = "full",
  moneda,
  monedaComision,
}: Props) => {
  const defaultRows = variant === "simple" ? 6 : 8;
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(defaultRows);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState<any>(null);
  const [tablePeriods, setTablePeriods] = useState<CronogramaPeriod[]>(periods);

  useEffect(() => {
    setTablePeriods(periods);
    setPage(0);
  }, [periods]);

  const handleOpenModal = (period: any) => {
    setSelectedPeriod(period);
    setIsModalOpen(true);
  };

  const handleConfirmPayment = async (
    payload: RegistrarPagoCuotaRequest,
  ): Promise<boolean> => {
    const success = await onRegisterPayment(payload);
    if (success) {
      setIsModalOpen(false);
      setSelectedPeriod(null);
    }
    return success;
  };

  const handleNextPage = () => {
    if ((page + 1) * rowsPerPage < tablePeriods.length) setPage(page + 1);
  };

  const handlePrevPage = () => {
    if (page > 0) setPage(page - 1);
  };

  const startIndex = page * rowsPerPage;
  const currentPeriods = tablePeriods.slice(
    startIndex,
    startIndex + rowsPerPage,
  );
  const headers =
    variant === "simple"
      ? SIMPLE_HEADERS
      : variant === "consolidated"
        ? CONSOLIDATED_HEADERS
        : FULL_HEADERS;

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
              {headers.map((head) => (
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
            {currentPeriods.map((row) => {
              const esPagoParcial = row.estado === "Parcial";
              const etiquetaEstado =
                row.raw?.historico && esPagoParcial
                  ? "Reprogramada parcial"
                  : row.estado;
              return (
                <TableRow key={`${row.raw?.seri ?? "vigente"}-${row.periodo}`}>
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
                      {row.periodo !== 0 && row.raw && (
                        <CronogramaDetailTooltip
                          title="Total Amortización + Interés"
                          total={row.raw.capital + row.raw.interes}
                          pagado={row.raw.montoObligacionPagado}
                          pendiente={row.raw.saldoObligacionPendiente}
                          symbol={currencySymbol(moneda)}
                        />
                      )}
                    </Box>
                    {variant === "full" && row.totalStatus && (
                      <Typography
                        sx={{
                          fontSize: "11px",
                          color:
                            row.totalStatus === "Pagado"
                              ? "#027A48"
                              : "#B54708",
                          fontWeight: 500,
                        }}
                      >
                        {row.totalStatus}
                      </Typography>
                    )}
                    {esPagoParcial && row.raw && (
                      <Box sx={{ mt: "3px" }}>
                        <Typography
                          sx={{
                            fontSize: "11px",
                            color: "#027A48",
                            fontWeight: 600,
                          }}
                        >
                          Pagado: {currencySymbol(moneda)}{" "}
                          {Number(
                            row.raw.montoObligacionPagado ?? 0,
                          ).toLocaleString("en-US", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: "11px",
                            color: "#B54708",
                            fontWeight: 600,
                          }}
                        >
                          Capital trasladado: {currencySymbol(moneda)}{" "}
                          {Number(
                            row.raw.saldoAmortizacionPendiente ?? 0,
                          ).toLocaleString("en-US", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </Typography>
                        {Number(row.raw.saldoInteresPendiente ?? 0) > 0 && (
                          <Typography
                            sx={{
                              fontSize: "11px",
                              color: "#B54708",
                              fontWeight: 600,
                            }}
                          >
                            Interés no capitalizado: {currencySymbol(moneda)}{" "}
                            {Number(
                              row.raw.saldoInteresPendiente ?? 0,
                            ).toLocaleString("en-US", {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            })}
                          </Typography>
                        )}
                      </Box>
                    )}
                  </TableCell>

                  {variant === "full" && (
                    <>
                      <TableCell sx={{ py: 1, whiteSpace: "nowrap" }}>
                        <Typography
                          sx={{
                            fontSize: "14px",
                            fontWeight: 600,
                            color: "#344054",
                          }}
                        >
                          {row.comAdmin}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: "11px",
                            color:
                              row.comAdminStatus === "Pagado"
                                ? "#027A48"
                                : "#B54708",
                            fontWeight: 500,
                          }}
                        >
                          {row.comAdminStatus}
                        </Typography>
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
                      <TableCell
                        sx={{
                          color: "#344054",
                          fontWeight: 500,
                          whiteSpace: "nowrap",
                        }}
                      >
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
                          {row.periodo !== 0 && row.raw && (
                            <CronogramaDetailTooltip
                              title="Comisión Administrativa + IGV"
                              total={row.raw.totalComision}
                              pagado={row.raw.montoComisionPagado}
                              pendiente={row.raw.saldoComisionPendiente}
                              symbol={currencySymbol(monedaComision || moneda)}
                            />
                          )}
                        </Box>
                      </TableCell>
                    </>
                  )}

                  {(variant === "full" || variant === "consolidated") && (
                    <>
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
                        <Chip
                          label={etiquetaEstado}
                          sx={{
                            backgroundColor:
                              etiquetaEstado === "Pagado"
                                ? "#ECFDF3"
                                : etiquetaEstado === "Parcial"
                                  ? "#FFEDD5"
                                  : "#FFFAEB",
                            color:
                              etiquetaEstado === "Pagado"
                                ? "#027A48"
                                : etiquetaEstado === "Parcial"
                                  ? "#C2410C"
                                  : "#B54708",
                            fontWeight: 700,
                            borderRadius: "4px",
                            fontSize: "14px",
                            height: "28px",
                            width:
                              etiquetaEstado === "Reprogramada parcial"
                                ? "170px"
                                : "110px",
                          }}
                        />
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="contained"
                          size="small"
                          disabled={
                            row.estado === "Pagado" ||
                            Boolean(row.raw?.historico)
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
                    </>
                  )}
                </TableRow>
              );
            })}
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
          <select
            value={rowsPerPage}
            onChange={(e) => {
              setRowsPerPage(Number(e.target.value));
              setPage(0);
            }}
            style={{
              height: "36px",
              borderRadius: "8px",
              fontSize: "14px",
              color: "#1A3382",
              fontWeight: 500,
              backgroundColor: "white",
              border: "1px solid #E4E7EC",
              padding: "0 10px",
              outline: "none",
              cursor: "pointer",
            }}
          >
            {variant === "simple" ? (
              <>
                <option value={6}>06</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
              </>
            ) : (
              <>
                <option value={8}>08</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
              </>
            )}
          </select>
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

      {(variant === "full" || variant === "consolidated") && (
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
