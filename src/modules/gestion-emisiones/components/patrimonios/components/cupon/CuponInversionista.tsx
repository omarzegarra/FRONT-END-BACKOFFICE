"use client";

import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";
import { PatrimoniosPageHeader } from "../shared/PatrimoniosPageHeader";
import { PaymentDetailLayout } from "../shared/PaymentDetailLayout";
import { AccountSelect } from "../shared/AccountSelect";
import { FieldLabel, ReadOnlyField } from "../shared/ReadOnlyField";
import { EstadoPagoBadge } from "../shared/EstadoPagoBadge";
import { PagoCuotaInversionistaModal } from "./PagoCuotaInversionistaModal";
import { CronogramaVersionSelector } from "modules/gestion-emisiones/shared/CronogramaVersionSelector";
import { TablePagination } from "modules/gestion-emisiones/shared/TablePagination";
import { formatMontoJunto } from "modules/gestion-emisiones/utils/format.utils";
import type { useCuponInversionistaPage } from "modules/gestion-emisiones/hooks/features/useCuponInversionistaPage";

interface Props {
  model: ReturnType<typeof useCuponInversionistaPage>;
}

const formatFecha = (value: string) => {
  if (!value) return "-";
  const [year, month, day] = value.split("-");
  return year && month && day ? `${day}/${month}/${year}` : value;
};

export const CuponInversionista = ({ model }: Props) => {
  const {
    codigoPatrimonio,
    nemonico,
    ccli01,
    deudaCuotas,
    cuotasPaginadas,
    pagina,
    filasPorPagina,
    setPagina,
    setFilasPorPagina,
    versiones,
    versionSeleccionada,
    setVersionSeleccionada,
    versionActual,
    versionPendienteAnterior,
    valoresPendientesAprobacion,
    isLoading,
    isTableLoading,
    patrimonioNombre,
    inversionistaNombre,
    tipoInversionistaLabel,
    currency,
    accountOptions,
    cuentaInversionista,
    setCuentaInversionista,
    selectedAccount,
    primeraCuotaPagable,
    abrirPago,
    onBack,
  } = model;

  return (
    <Box sx={{ minHeight: "100vh" }}>
      <PatrimoniosPageHeader
        items={[
          {
            label: "Gestión de Emisiones",
            href: "/intranet/gestion-emisiones",
          },
          {
            label: "Patrimonios",
            href: "/intranet/gestion-emisiones/patrimonios",
          },
          {
            label: codigoPatrimonio,
            href: `/intranet/gestion-emisiones/patrimonios/${encodeURIComponent(codigoPatrimonio)}`,
          },
          {
            label: nemonico,
            href: `/intranet/gestion-emisiones/patrimonios/${encodeURIComponent(codigoPatrimonio)}/${encodeURIComponent(nemonico)}/inversionistas`,
          },
          { label: "Inversionistas" },
          { label: ccli01 },
          { label: "Cupones" },
        ]}
        title="Cuotas del inversionista"
        onBack={onBack}
      />

      <PaymentDetailLayout
        title="Cronograma de pagos del inversionista"
        subtitle="El monto disponible de cada cuota depende de lo efectivamente pagado por el obligado."
      >
        {isLoading ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
            <CircularProgress size={30} />
          </Box>
        ) : (
          <>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                gap: 2.5,
                mb: 3.5,
              }}
            >
              <ReadOnlyField label="Patrimonio" value={patrimonioNombre} />
              <ReadOnlyField
                label="Inversionista"
                value={inversionistaNombre}
              />
              <ReadOnlyField label="Mnemónico" value={nemonico} />
              <ReadOnlyField
                label="Tipo de retención"
                value={tipoInversionistaLabel}
              />
              <Box sx={{ gridColumn: { xs: "1", md: "1 / -1" } }}>
                <FieldLabel>Cuenta de abono del inversionista</FieldLabel>
                <AccountSelect
                  options={accountOptions}
                  value={cuentaInversionista}
                  onChange={setCuentaInversionista}
                  placeholder="Seleccione la cuenta del inversionista"
                />
              </Box>
            </Box>

            <CronogramaVersionSelector
              versiones={versiones}
              value={versionSeleccionada}
              onChange={setVersionSeleccionada}
            />

            {versionActual?.estado === "HISTORICO" ? (
              <Alert severity="info" sx={{ mb: 2.5, borderRadius: 2 }}>
                Está consultando un cronograma histórico. Solo se habilitan los
                derechos correspondientes a cuotas que el obligado pagó en esta
                versión antes de la reprogramación.
              </Alert>
            ) : null}

            {versionPendienteAnterior != null ? (
              <Alert severity="warning" sx={{ mb: 2.5, borderRadius: 2 }}>
                Existen cuotas disponibles pendientes en{" "}
                {versionPendienteAnterior === 0
                  ? "el cronograma original"
                  : `la reprogramación ${versionPendienteAnterior}`}
                . Debe completarlas antes de pagar esta versión.
              </Alert>
            ) : null}

            {valoresPendientesAprobacion ? (
              <Alert severity="warning" sx={{ mb: 2.5, borderRadius: 2 }}>
                Los valores de este inversionista están pendientes de aprobación
                tras una transferencia. Puede consultar las cuotas, pero los
                pagos permanecerán bloqueados hasta que se aprueben en Revisión.
              </Alert>
            ) : null}

            <TableContainer
              component={Paper}
              aria-busy={isTableLoading}
              sx={{
                border: "1px solid #E4E7EC",
                borderRadius: 3,
                boxShadow: "none",
              }}
            >
              <Table size="small">
                <TableHead>
                  <TableRow sx={{ bgcolor: "#EAF2FF" }}>
                    {[
                      "Cuota",
                      "Fecha",
                      "Amortización",
                      "Interés",
                      "Total",
                      "Disponible",
                      "Pagado",
                      "Estado",
                      "Acción",
                    ].map((label) => (
                      <TableCell
                        key={label}
                        align={
                          label === "Cuota" || label === "Fecha"
                            ? "left"
                            : "right"
                        }
                        sx={{
                          color: "#14205B",
                          fontWeight: 750,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {label}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {isTableLoading ? (
                    <TableRow>
                      <TableCell colSpan={9} align="center" sx={{ py: 5 }}>
                        <CircularProgress size={28} />
                      </TableCell>
                    </TableRow>
                  ) : deudaCuotas.length === 0 ? (
                    <TableRow>
                      <TableCell
                        colSpan={9}
                        align="center"
                        sx={{ py: 5, color: "#667085" }}
                      >
                        No se encontró un cronograma de cuotas para este
                        inversionista.
                      </TableCell>
                    </TableRow>
                  ) : (
                    cuotasPaginadas.map((cuota) => {
                      const esPrimeraPagable =
                        primeraCuotaPagable?.nroCuota === cuota.nroCuota;
                      const puedePagar =
                        esPrimeraPagable &&
                        Boolean(selectedAccount) &&
                        !valoresPendientesAprobacion;
                      const motivo = cuota.bloqueadaPorVersionAnterior
                        ? "Debe completar primero las cuotas disponibles de la versión histórica anterior."
                        : valoresPendientesAprobacion
                          ? "Los valores transferidos deben ser aprobados antes de registrar pagos."
                          : cuota.disponibleTotal <= 0
                            ? "El obligado aún no ha pagado esta cuota."
                            : !esPrimeraPagable
                              ? "Debe completar primero la cuota pendiente anterior."
                              : !selectedAccount
                                ? "Seleccione una cuenta del inversionista."
                                : "Pagar cuota";
                      return (
                        <TableRow
                          key={cuota.nroCuota}
                          sx={{
                            bgcolor: esPrimeraPagable ? "#F8FBFF" : "#FFFFFF",
                            "&:hover": { bgcolor: "#F8FAFC" },
                          }}
                        >
                          <TableCell sx={{ fontWeight: 700 }}>
                            {cuota.nroCuota}
                          </TableCell>
                          <TableCell sx={{ whiteSpace: "nowrap" }}>
                            {formatFecha(cuota.fechaCuota)}
                          </TableCell>
                          <TableCell align="right">
                            {formatMontoJunto(cuota.capital, currency)}
                          </TableCell>
                          <TableCell align="right">
                            {formatMontoJunto(cuota.interes, currency)}
                          </TableCell>
                          <TableCell align="right">
                            {formatMontoJunto(cuota.totalCuota, currency)}
                          </TableCell>
                          <TableCell
                            align="right"
                            sx={{ color: "#175CD3", fontWeight: 700 }}
                          >
                            {formatMontoJunto(cuota.disponibleTotal, currency)}
                          </TableCell>
                          <TableCell align="right">
                            {formatMontoJunto(cuota.pagado, currency)}
                          </TableCell>
                          <TableCell align="right">
                            <EstadoPagoBadge estado={cuota.estado} />
                          </TableCell>
                          <TableCell align="right">
                            <Tooltip title={motivo} arrow>
                              <span>
                                <Button
                                  variant="contained"
                                  size="small"
                                  disabled={!puedePagar}
                                  onClick={() => abrirPago(cuota)}
                                  sx={{
                                    textTransform: "none",
                                    borderRadius: 2,
                                    whiteSpace: "nowrap",
                                  }}
                                >
                                  Pagar
                                </Button>
                              </span>
                            </Tooltip>
                          </TableCell>
                        </TableRow>
                      );
                    })
                  )}
                </TableBody>
              </Table>
            </TableContainer>

            {deudaCuotas.length > 0 ? (
              <TablePagination
                total={deudaCuotas.length}
                fila={filasPorPagina}
                pagina={pagina}
                onPageChange={setPagina}
                onRowsChange={setFilasPorPagina}
                rowOptions={[8, 10, 20]}
              />
            ) : null}

            <Box sx={{ display: "flex", justifyContent: "flex-start", mt: 4 }}>
              <Button
                variant="outlined"
                onClick={onBack}
                sx={{ textTransform: "none", borderRadius: "10px", px: 4 }}
              >
                Anterior
              </Button>
            </Box>
          </>
        )}
      </PaymentDetailLayout>

      <PagoCuotaInversionistaModal model={model} />
    </Box>
  );
};
