import { AccountBalanceIcon } from "@global/icons/AccountBalanceIcon";
import { ApartmentRoundedIcon } from "@global/icons/ApartmentRoundedIcon";
import { CalendarMonthIcon } from "@global/icons/CalendarMonthIcon";
import { CloseIcon } from "@global/icons/CloseIcon";
import { CreditCardRoundedIcon } from "@global/icons/CreditCardRoundedIcon";
import { PaidRoundedIcon } from "@global/icons/PaidRoundedIcon";
import { TollIcon } from "@global/icons/TollIcon";
import { Box, Dialog, DialogContent, DialogTitle, Divider, Grid, IconButton, Typography } from "@mui/material";
import { OperacionesFideicomisoDetalle } from "../../interface/operaciones-fideicomiso.interface";
import { formatDate } from "../../util/formatDate";



interface OperacionesFideicomisoDetalleModalProps {
    isOpen: boolean;
    onClose: () => void;
    detalle?: OperacionesFideicomisoDetalle | null;
}

interface DetalleCardProps {
    icon: React.ReactNode;
    label: string;
    value: string;
}

const DetalleCard = ({ icon, label, value }: DetalleCardProps) => (
    <Box
        sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            bgcolor: "#f5f5f5",
            borderRadius: 2,
            px: 2,
            py: 1.5,
            minHeight: 72,
        }}
    >
        <Box sx={{ color: "#1976d2", flexShrink: 0 }}>{icon}</Box>
        <Box>
            <Typography variant="caption" color="text.secondary" display="block">
                {label}
            </Typography>
            <Typography variant="body1" fontWeight={500}>
                {value}
            </Typography>
        </Box>
    </Box>
);

export const OperacionesFideicomisoDetalleModal = ({
    isOpen,
    onClose,
    detalle,
}: OperacionesFideicomisoDetalleModalProps) => {
    const montoFormateado = detalle?.monto
        ? detalle.monto.toLocaleString("es-PE", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
          })
        : "—";

    return (
        <Dialog open={isOpen} onClose={onClose} maxWidth="sm" fullWidth>
            {/* Header */}
            <DialogTitle
                sx={{
                    bgcolor: "#2e7d32",
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    py: 2,
                    px: 3,
                }}
            >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Typography variant="h6" component="span">
                        N° Transacción:
                    </Typography>
                    <Typography variant="h6" component="span" fontWeight={700}>
                        {detalle?.nroTransaccion ?? "—"}
                    </Typography>
                    {detalle?.estado && (
                        <>
                            <Typography variant="h6" component="span" sx={{ mx: 0.5 }}>
                                |
                            </Typography>
                            <Typography variant="h6" component="span" fontWeight={700}>
                                {detalle.estado}
                            </Typography>
                        </>
                    )}
                </Box>
                <IconButton onClick={onClose} sx={{ color: "white" }} size="small">
                    <CloseIcon />
                </IconButton>
            </DialogTitle>

            <DialogContent sx={{ px: 3, py: 3 }}>
                {/* Sección Detalle de Instrucción */}
                <Box sx={{ mb: 2 }}>
                    <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ display: "block", mb: 1 }}
                    >
                        Detalle de Instruccion
                    </Typography>
                    <Divider />
                </Box>

                <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                        <DetalleCard
                            icon={
                                <CalendarMonthIcon 
                                    className='text-blue-400 cursor-pointer' 
                                    iconColor="text-blue-400" 
                                />
                            }
                            label="Fecha de Emision"
                            value={formatDate(detalle?.fechaEmision) ?? "—"}
                        />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <DetalleCard
                            icon={
                                <ApartmentRoundedIcon 
                                    className='text-blue-400 cursor-pointer' 
                                    iconColor="text-blue-400" 
                                />
                            }
                            label="Fideicomiso"
                            value={detalle?.fideicomiso ?? "—"}
                        />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <DetalleCard
                            icon={
                                <AccountBalanceIcon 
                                    className='text-blue-400 cursor-pointer' 
                                    iconColor="text-blue-400" 
                                />
                            }
                            label="Banco"
                            value={detalle?.banco ?? "—"}
                        />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <DetalleCard
                            icon={
                                <CreditCardRoundedIcon 
                                    className='text-blue-400 cursor-pointer' 
                                    iconColor="text-blue-400" 
                                />
                            }
                            label="Numero de Cuenta"
                            value={detalle?.numeroCuenta ?? "—"}
                        />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <DetalleCard
                            icon={
                                <TollIcon 
                                    className='text-blue-400 cursor-pointer' 
                                    iconColor="text-blue-400" 
                                />
                            }
                            label="Moneda"
                            value={detalle?.moneda ?? "—"}
                        />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <DetalleCard
                            icon={
                                <PaidRoundedIcon 
                                    className='text-blue-400 cursor-pointer' 
                                    iconColor="text-blue-400" 
                                />
                            }
                            label="Monto"
                            value={montoFormateado}
                        />
                    </Grid>
                </Grid>

                {/* Sección Detalle de Observación */}
                <Box sx={{ mt: 3 }}>
                    <Box
                        sx={{
                            bgcolor: "#f5f5f5",
                            borderRadius: 2,
                            px: 2,
                            py: 2,
                        }}
                    >
                        <Typography
                            variant="caption"
                            color="text.secondary"
                            display="block"
                            sx={{ mb: 0.5 }}
                        >
                            Detalle de Observación
                        </Typography>
                        <Typography variant="body1">
                            {detalle?.observacion || "Aun no tiene comentarios"}
                        </Typography>
                    </Box>
                </Box>
            </DialogContent>
        </Dialog>
    );
};