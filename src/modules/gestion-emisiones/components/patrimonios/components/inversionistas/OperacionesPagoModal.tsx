import {
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material";
import { CreditCardRoundedIcon } from "@global/icons/CreditCardRoundedIcon";
import { ButtonCloseModal } from "@ui/Atoms/ButtonCloseModal/ButtonCloseModal";

interface Props {
  nemonico: string | null;
  inversionista?: string | null;
  codCliente?: number | null;
  onSelectCupones?: (codCliente: number | null) => void;
  onClose: () => void;
}

export const OperacionesPagoModal = ({
  nemonico,
  inversionista,
  codCliente,
  onSelectCupones,
  onClose,
}: Props) => {
  const handleSelect = () => {
    onSelectCupones?.(codCliente ?? null);
    onClose();
  };

  return (
    <Dialog
      open={Boolean(nemonico)}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{ sx: { borderRadius: "16px", overflow: "hidden" } }}
    >
      <DialogTitle sx={{ px: "28px", pt: "26px", pb: "12px" }}>
        <Typography sx={{ color: "#14205B", fontWeight: 700, fontSize: 24 }}>
          Gestión de pagos
        </Typography>
        <Typography sx={{ color: "#667085", fontSize: 14, mt: "7px" }}>
          Gestiona las cuotas de <strong>{inversionista ?? nemonico}</strong>
          {inversionista ? ` en ${nemonico}` : ""}.
        </Typography>
        <ButtonCloseModal onClose={onClose} />
      </DialogTitle>
      <DialogContent sx={{ px: "28px", pt: "12px !important", pb: "26px" }}>
        <Box
          role="button"
          tabIndex={0}
          onClick={handleSelect}
          onKeyDown={(event) => event.key === "Enter" && handleSelect()}
          sx={{
            display: "flex",
            gap: "14px",
            alignItems: "flex-start",
            p: "18px",
            border: "1px solid #E4E7EC",
            borderRadius: "12px",
            cursor: "pointer",
            transition:
              "border-color .18s ease, box-shadow .18s ease, transform .18s ease",
            "&:hover": {
              borderColor: "#1164E7",
              boxShadow: "0 6px 16px rgba(16, 24, 40, .08)",
              transform: "translateY(-1px)",
            },
          }}
        >
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: "11px",
              bgcolor: "#EFF6FF",
              display: "grid",
              placeItems: "center",
              flexShrink: 0,
            }}
          >
            <CreditCardRoundedIcon sx={{ color: "#1164E7" }} />
          </Box>
          <Box>
            <Typography
              sx={{ color: "#14205B", fontWeight: 700, fontSize: 16 }}
            >
              Pago de cupones por cuota
            </Typography>
            <Typography
              sx={{ color: "#667085", fontSize: 13, lineHeight: 1.5, mt: 0.5 }}
            >
              Registra el cupón y su retención automática en una sola operación.
            </Typography>
            <Typography
              sx={{ color: "#1164E7", fontSize: 12, fontWeight: 700, mt: 1 }}
            >
              Cuenta destino: inversionista y Sociedad Titulizadora
            </Typography>
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
};
