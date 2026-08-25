"use client";
import { useState } from "react";
import { Box, Button, Typography, IconButton, Tooltip } from "@mui/material";
import { RevisionDetailHeader } from "./RevisionDetailHeader";
import { CircleCheckGreenIcon } from "modules/global/icons";
import { RevisionDetailSections } from "./RevisionDetailSection";
import { RevisionDetailInvestors } from "./RevisionDetailInvestor";
import { RevisionApproveModal } from "modules/gestion-emisiones/shared/RevisionApproveModal";
import { RevisionRejectModal } from "modules/gestion-emisiones/shared/RevisionReejectModal";
import { ReprogramarCronogramaContainer } from "modules/gestion-emisiones/shared/reprogramar-cronograma/container/ReprogramarCronogramaContainer";
import type { ReprogramarPayload } from "modules/gestion-emisiones/shared/reprogramar-cronograma/types/reprogramacion.types";
import { useReprogramar } from "modules/gestion-emisiones/hooks/features/useReprogramar";
import { ArrowBackIcon } from "@global/icons/ArrowBackIcon";

interface Props {
  patrimonioSlug: string;
  emisionData: any;
  onBack: () => void;
  onAprobar: () => void;
  onRechazar: (motivo: string) => void;
}

const isVigente = (estado: string) =>
  estado === "Vigente" || estado === "Autorizado";

const isPendiente = (estado: string) => estado === "Pendiente";

export const RevisionDetailLayout = ({
  patrimonioSlug,
  emisionData,
  onBack,
  onAprobar,
  onRechazar,
}: Props) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
  const [isReprogramarOpen, setIsReprogramarOpen] = useState(false);

  const nemonico = emisionData?.nemonico ?? "";
  const emisionVigente = isVigente(emisionData?.estado);

  const {
    saldoInfo,
    totales,
    isTotalesLoading,
    isSaldoLoading,
    isSaldoSuccess,
    reprogramar,
    isReprogramando,
  } = useReprogramar(nemonico, emisionVigente);

  const cronogramaSinSaldoPendiente =
    isSaldoSuccess && Number(saldoInfo?.saldoObligacionPendiente ?? 0) <= 0;

  const handleConfirmAprobar = () => {
    setIsModalOpen(false);
    onAprobar();
  };

  const handleConfirmRechazar = (motivo: string) => {
    setIsRejectModalOpen(false);
    onRechazar(motivo);
  };

  const handleConfirmReprogramar = async (payload: ReprogramarPayload) => {
    try {
      await reprogramar(payload);
      setIsReprogramarOpen(false);
    } catch (error) {
      console.error(
        "[Gestión de emisiones] reprogramación del cronograma",
        error,
      );
    }
  };

  return (
    <Box sx={{ minHeight: "100vh" }}>
      <Box
        sx={{
          backgroundColor: "white",
          borderRadius: "10px",
          mb: "24px",
          boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.05)",
        }}
      >
        <Box sx={{ px: "24px", py: "20px" }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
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
                Detalle
              </Typography>
            </Box>

            {emisionVigente &&
              (isSaldoLoading ? (
                <Typography
                  sx={{ color: "#667085", fontSize: "13px", fontWeight: 600 }}
                >
                  Verificando saldo pendiente...
                </Typography>
              ) : cronogramaSinSaldoPendiente ? (
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    px: "12px",
                    py: "8px",
                    borderRadius: "8px",
                    bgcolor: "#ECFDF3",
                  }}
                >
                  <CircleCheckGreenIcon sx={{ fontSize: "22px" }} />
                  <Box>
                    <Typography
                      sx={{
                        color: "#027A48",
                        fontSize: "13px",
                        fontWeight: 700,
                      }}
                    >
                      Cronograma pagado
                    </Typography>
                    <Typography sx={{ color: "#667085", fontSize: "11px" }}>
                      No hay saldo de obligación pendiente por reprogramar.
                    </Typography>
                  </Box>
                </Box>
              ) : (
                <Tooltip
                  title="Detiene el cronograma actual y genera uno nuevo sobre el saldo de obligación pendiente"
                  placement="left"
                >
                  <Button
                    variant="outlined"
                    onClick={() => setIsReprogramarOpen(true)}
                    sx={{
                      borderRadius: "8px",
                      height: "40px",
                      fontWeight: 600,
                      fontSize: "13px",
                      color: "#D92D20",
                      borderColor: "#D92D20",
                      textTransform: "none",
                      px: "16px",
                      "&:hover": {
                        borderColor: "#B42318",
                        backgroundColor: "#FEF3F2",
                      },
                    }}
                  >
                    Detener y Reprogramar
                  </Button>
                </Tooltip>
              ))}
          </Box>
        </Box>
      </Box>

      <Box
        sx={{
          backgroundColor: "white",
          p: "24px",
          borderRadius: "10px",
          boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.05)",
        }}
      >
        <RevisionDetailHeader
          patrimonioSlug={patrimonioSlug}
          estado={emisionData.estado}
        />

        <RevisionDetailSections
          data={emisionData}
          nemonico={nemonico}
          moneda={emisionData.moneda}
          monedaComision={emisionData.comisionMoneda}
          flagReprogramado={emisionData.flagReprogramado ?? "0"}
        />

        <RevisionDetailInvestors investors={emisionData.investors || []} />

        {isPendiente(emisionData.estado) && (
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
              ✓ Aprobar
            </Button>
          </Box>
        )}
      </Box>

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

      <ReprogramarCronogramaContainer
        open={isReprogramarOpen}
        onClose={() => setIsReprogramarOpen(false)}
        onConfirm={handleConfirmReprogramar}
        saldoInfo={saldoInfo}
        totales={totales}
        isTotalesLoading={isTotalesLoading}
        isSaldoLoading={isSaldoLoading}
        isSubmitting={isReprogramando}
        nemonico={nemonico}
        emisionData={emisionData}
      />
    </Box>
  );
};
