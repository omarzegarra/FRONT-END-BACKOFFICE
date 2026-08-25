"use client";

import { Box } from "@mui/material";
import { ObservarIcon } from "@global/icons";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { IFondoItem } from "../../../interfaces/important-facts.interface";

interface VerHechoImportanciaDetalleProps {
  fondos: IFondoItem[];
  fecha: string;
  estado: string;
  resumen?: string;
  observacion?: string;
  onBack: () => void;
  onEdit?: () => void;
  canApprove?: boolean;
  canObserve?: boolean;
  onApprove?: () => void;
  onObserve?: () => void;
}

export const VerHechoImportanciaDetalle = ({
  fondos,
  fecha,
  estado,
  resumen = "",
  observacion = "",
  onBack,
  onEdit,
  canApprove = false,
  canObserve = false,
  onApprove,
  onObserve,
}: VerHechoImportanciaDetalleProps) => {
  const formatDate = (dateStr: string) => {
    if (!dateStr) return "-";
    const dateOnlyMatch = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})/);

    if (dateOnlyMatch) {
      const [, year, month, day] = dateOnlyMatch;
      return `${day}/${month}/${year}`;
    }

    try {
      const date = new Date(dateStr);
      if (isNaN(date.getTime())) return dateStr;
      const day = String(date.getDate()).padStart(2, "0");
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const year = date.getFullYear();
      return `${day}/${month}/${year}`;
    } catch {
      return dateStr;
    }
  };

  const normalizedEstado = String(estado ?? "").toUpperCase();
  const isPendiente = normalizedEstado === "P" || normalizedEstado === "PENDIENTE";
  const isObservado = normalizedEstado === "O" || normalizedEstado === "OBSERVADO";
  const isAprobado = normalizedEstado === "F" || normalizedEstado === "A" || normalizedEstado === "APROBADO";

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        mt: "16px",
        padding: "24px",
        gap: "24px",
        width: "100%",
        background: "#FFFFFF",
        borderRadius: "16px",
      }}
    >

      {/* Flecha y Detalle en la misma línea */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "flex-start",
          gap: "8px",
          width: "100%",
        }}
      >
        <Box
          onClick={onBack}
          sx={{
            width: "24px",
            height: "24px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg
            width="10"
            height="16"
            viewBox="0 0 10 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M8.5 1.5L2.5 7.5L8.5 13.5"
              stroke="#141B34"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Box>
        <Box
          sx={{
            fontWeight: 500,
            fontSize: "18px",
            lineHeight: "24px",
            letterSpacing: "-0.6px",
            color: "#14205B",
          }}
        >
          Detalle
        </Box>
      </Box>

      {/* Texto dinámico */}
      <Box
        sx={{
          fontWeight: 400,
          fontSize: "16px",
          lineHeight: "26px",
          letterSpacing: "-0.06px",
          color: "#14205B",
          width: "100%",
        }}
      >
        {resumen || (isPendiente
          ? "No hubo hechos de importancia en el periodo."
          : "Hecho de importancia registrado.")}
      </Box>

 

      {/* Divider */}
      <Box
        sx={{
          width: "100%",
          height: "1px",
          background: "#D0D0D0",
        }}
      />

      {/* Fecha y Badge row */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
        }}
      >
        <Box
          sx={{
            fontWeight: 400,
            fontSize: "14px",
            lineHeight: "16px",
            letterSpacing: "-0.2px",
            color: "#14205B",
          }}
        >
          Fecha: {formatDate(fecha)}
        </Box>

        {isPendiente && (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              padding: "5px 10px",
              gap: "5px",
              height: "32px",
              minWidth: "114.75px",
              borderRadius: "16px",
              fontWeight: 500,
              fontSize: "16px",
              lineHeight: "20px",
              letterSpacing: "-0.2px",
              background: "#FFFBD6",
              color: "#BDA900",
            }}
          >
            <Box
              sx={{
                width: "7.31px",
                height: "7.31px",
                borderRadius: "50%",
                background: "#BDA900",
              }}
            />
            Pendiente
          </Box>
        )}

        {isObservado && (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              padding: "5px 10px",
              gap: "5px",
              height: "32px",
              minWidth: "114.75px",
              borderRadius: "16px",
              fontWeight: 500,
              fontSize: "16px",
              lineHeight: "20px",
              letterSpacing: "-0.2px",
              background: "#FDE6E6",
              color: "#D71344",
            }}
          >
            <Box
              sx={{
                width: "7.31px",
                height: "7.31px",
                borderRadius: "50%",
                background: "#D71344",
              }}
            />
            Observado
          </Box>
        )}

        {isAprobado && (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              padding: "5px 10px",
              gap: "5px",
              height: "32px",
              minWidth: "115.75px",
              borderRadius: "16px",
              fontWeight: 500,
              fontSize: "16px",
              lineHeight: "20px",
              letterSpacing: "-0.2px",
              background: "#F0F8EC",
              color: "#66BB6A",
            }}
          >
            <Box
              sx={{
                width: "7.31px",
                height: "7.31px",
                borderRadius: "50%",
                background: "#66BB6A",
              }}
            />
            Aprobado
          </Box>
        )}
      </Box>

     {isObservado && (
        <Box
          sx={{
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            padding: "8px 16px",
            gap: "8px",
            width: "100%",
            minHeight: "40px",
            background: "#FDE6E6",
            border: "1px solid #E57373",
            borderRadius: "5px",
          }}
        >
          <ObservarIcon sx={{ width: "24px", height: "24px" }} />
          <Box
            sx={{
              fontWeight: 400,
              fontSize: "14px",
              lineHeight: "16px",
              letterSpacing: "-0.2px",
              color: "#404244",
            }}
          >
            {observacion || "Sin observación registrada."}
          </Box>
        </Box>
      )}
      {/* Tabla de fondos */}
      <Box
        sx={{
          border: "1px solid #E0E7ED",
          borderRadius: "10px",
          overflow: "hidden",
          width: "100%",
        }}
      >
        {/* Table Header */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "120px 1fr 180px",
            background: "#EBF7FF",
          }}
        >
          <Box
            sx={{
              p: "10px 16px",
              borderBottom: "1px solid #E7E8EB",
              fontWeight: 700,
              fontSize: "12px",
              lineHeight: "16px",
              color: "#0A3D8D",
            }}
          >
            Código
          </Box>
          <Box
            sx={{
              p: "10px 16px",
              borderBottom: "1px solid #E7E8EB",
              fontWeight: 700,
              fontSize: "12px",
              lineHeight: "16px",
              color: "#0A3D8D",
            }}
          >
            Descripción
          </Box>
          <Box
            sx={{
              p: "10px 16px",
              borderBottom: "1px solid #E7E8EB",
              fontWeight: 700,
              fontSize: "12px",
              lineHeight: "16px",
              color: "#0A3D8D",
            }}
          >
            Adicional
          </Box>
        </Box>

        {/* Table Body */}
        {fondos.length === 0 && (
          <Box sx={{ p: "16px", color: "#14205B" }}>Sin datos para mostrar</Box>
        )}

        {fondos.map((item, index) => (
          <Box
            key={`${item.codigo}-${index}`}
            sx={{ display: "grid", gridTemplateColumns: "120px 1fr 180px" }}
          >
            <Box
              sx={{
                p: "10px 16px",
                borderBottom: "1px solid #E7E8EB",
                fontWeight: 400,
                fontSize: "14px",
                lineHeight: "16px",
                color: "#14205B",
              }}
            >
              {item.codigo}
            </Box>
            <Box
              sx={{
                p: "10px 16px",
                borderBottom: "1px solid #E7E8EB",
                fontWeight: 400,
                fontSize: "14px",
                lineHeight: "16px",
                color: "#14205B",
              }}
            >
              {item.descripcion}
            </Box>
            <Box
              sx={{
                p: "10px 16px",
                borderBottom: "1px solid #E7E8EB",
                fontWeight: 400,
                fontSize: "14px",
                lineHeight: "16px",
                color: "#14205B",
              }}
            >
              {item.adicional ?? "-"}
            </Box>
          </Box>
        ))}
      </Box>

      {isPendiente && (canObserve || canApprove) && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "24px",
            width: "100%",
          }}
        >
          {canObserve && (
            <CustomButton
              type="button"
              variant="outline"
              sizes="sm"
              className="!h-[40px] !w-[160px] !border-[#D71344] !text-[13px] !text-[#D71344] lg:!text-[13px]"
              onClick={onObserve}
            >
              Rechazar
            </CustomButton>
          )}
          {canApprove && (
            <CustomButton
              type="button"
              variant="primary"
              sizes="sm"
              className="!h-[40px] !w-[160px] !text-[13px] lg:!text-[13px]"
              onClick={onApprove}
            >
              Aprobar
            </CustomButton>
          )}
        </Box>
      )}

    </Box>
  );
};
