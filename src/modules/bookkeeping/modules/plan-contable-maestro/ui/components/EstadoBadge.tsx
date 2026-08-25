const ESTADO_CONFIG: Record<string, { label: string; style: React.CSSProperties }> = {
  B: { label: "Borrador",  style: { backgroundColor: "#F5F5F5", color: "#9E9E9E" } },
  P: { label: "Pendiente", style: { backgroundColor: "#FEFFD3", color: "#E3BE00" } },
  A: { label: "Aprobado",  style: { backgroundColor: "#E7F7EE", color: "#12AC59" } },
  X: { label: "Bloqueada", style: { backgroundColor: "#FDE6E6", color: "#EC0000" } },
  O: { label: "Obsoleta",  style: { backgroundColor: "#FDE6E6", color: "#EC0000" } },
  R: { label: "Rechazado", style: { backgroundColor: "#FDE6E6", color: "#EC0000" } },
};

interface EstadoBadgeProps {
  estado: string;
}

export const EstadoBadge = ({ estado }: EstadoBadgeProps) => {
  const config = ESTADO_CONFIG[estado] ?? { label: estado ?? "-", style: { backgroundColor: "#F5F5F5", color: "#9E9E9E" } };
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: "120px",
        height: "34px",
        borderRadius: "5px",
        padding: "10px 16px",
        fontSize: "13px",
        fontWeight: 600,
        ...config.style,
      }}
    >
      {config.label}
    </span>
  );
};