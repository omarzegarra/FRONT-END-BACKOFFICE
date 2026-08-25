import { useState } from "react";
import { DecisionPayload, IPendienteItem, IPendientesResponse } from "../../interface/sincronizacion.interface";
import { Box, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, Paper, Select, Table, TableBody, TableCell, TableHead, TableRow } from "@mui/material";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";

const getVarianteText = (item: IPendienteItem, index: number) => {
    const variante = item.variantes[index];
    if (!variante) return "—";
    const nombre = variante.nombreCuenta ?? variante.nombre ?? "—";
    return `${nombre} (${variante.cantidadPatrimonios} pat.)`;
};

interface PendientesSectionProps {
    pendientes: IPendientesResponse | null;
    tipoDivergencia: string;
    onTipoDivergenciaChange: (tipoDivergencia: string) => void;
    onSugerirMasivo: () => Promise<unknown>;
    onConfirmarMasivo: (motivo: string) => Promise<unknown>;
    onDecision: (payload: DecisionPayload) => Promise<unknown>;
}

export const PendientesSection = ({
    pendientes,
    tipoDivergencia,
    onTipoDivergenciaChange,
    onSugerirMasivo,
    onConfirmarMasivo,
    onDecision,
}: PendientesSectionProps) => {

    const rows = pendientes?.content ?? [];
    const [sugeridoMasivo, setSugeridoMasivo] = useState(false);
    const [confirmMasivoOpen, setConfirmMasivoOpen] = useState(false);
    const [motivoMasivo, setMotivoMasivo] = useState("");

    const handleDecision = (item: IPendienteItem, varianteIndex: number) => {
        const variante = item.variantes[varianteIndex];
        if (!variante) return;
        onDecision({ idAnalisis: item.idAnalisis, idVarianteElegida: variante.idVariante, motivo: "" });
    };

    return (
        <>
            <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                        <p className="text-sm font-semibold text-gray-700">Cuentas pendientes de decisión</p>
                        <Select
                            size="small"
                            value={tipoDivergencia}
                            displayEmpty
                            onChange={(e) => onTipoDivergenciaChange(String(e.target.value))}
                            sx={{ minWidth: 220 }}
                        >
                            <MenuItem value="">Todas</MenuItem>
                            <MenuItem value="NOMBRE_DIFF">Nombre diferente</MenuItem>
                            <MenuItem value="ESTADO_DIFF">Estado diferente</MenuItem>
                            <MenuItem value="PARCIAL">Parcial</MenuItem>
                        </Select>
                    </div>
                    <div className="flex items-center gap-2">
                        <CustomButton variant="outline" onClick={async () => { await onSugerirMasivo(); setSugeridoMasivo(true); }}>
                            Sugerir Masivo
                        </CustomButton>
                        <CustomButton variant="outline" disabled={!sugeridoMasivo} onClick={() => setConfirmMasivoOpen(true)}>
                            Confirmar Masivo
                        </CustomButton>
                    </div>
                </div>

                <Paper variant="outlined" sx={{ overflow: "hidden" }}>
                    <Box sx={{ maxHeight: 320, overflow: "auto" }}>
                        <Table size="small" stickyHeader>
                            <TableHead>
                                <TableRow>
                                    <TableCell>CÓDIGO</TableCell>
                                    <TableCell>DIVERGENCIA</TableCell>
                                    <TableCell>VARIANTE 1</TableCell>
                                    <TableCell>VARIANTE 2</TableCell>
                                    <TableCell>PATRIMONIO</TableCell>
                                    <TableCell align="center">ACCIÓN</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {rows.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={6} align="center">No hay cuentas pendientes de decisión</TableCell>
                                    </TableRow>
                                ) : (
                                    rows.map((item) => (
                                        <TableRow key={item.idAnalisis}>
                                            <TableCell>{item.codigoCuenta}</TableCell>
                                            <TableCell>{item.tipoDivergencia}</TableCell>
                                            <TableCell>{getVarianteText(item, 0)}</TableCell>
                                            <TableCell>{getVarianteText(item, 1)}</TableCell>
                                            <TableCell>{item.variantes[0]?.listaPatrimonios ?? item.variantes[1]?.listaPatrimonios ?? item.totalPatrimonios}</TableCell>
                                            <TableCell align="center">
                                                <div className="flex justify-center gap-2">
                                                    <CustomButton variant="outline" disabled={!item.variantes[0]} onClick={() => handleDecision(item, 0)}>Variante 1</CustomButton>
                                                    <CustomButton variant="outline" disabled={!item.variantes[1]} onClick={() => handleDecision(item, 1)}>Variante 2</CustomButton>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </Box>
                </Paper>
            </div>

            <Dialog open={confirmMasivoOpen} onClose={() => setConfirmMasivoOpen(false)} maxWidth="sm" fullWidth>
                <DialogTitle>Confirmar decisiones masivas</DialogTitle>
                <DialogContent>
                    <p className="text-sm text-gray-700 mb-3">
                        ¿Confirma aprobar todas las sugerencias? Esta acción aplicará la variante sugerida a todas las cuentas pendientes.
                    </p>
                    <textarea
                        value={motivoMasivo}
                        onChange={(e) => setMotivoMasivo(e.target.value)}
                        placeholder="Motivo"
                        className="min-h-[120px] w-full resize-none rounded-md border border-blue-400 px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-200"
                        maxLength={250}
                    />
                        {!motivoMasivo.trim() && <p className="mt-1 text-xs text-red-500">El motivo es obligatorio</p>}
                </DialogContent>
                <DialogActions>
                    <CustomButton variant="outline" onClick={() => { setConfirmMasivoOpen(false); setMotivoMasivo(""); }}>Cancelar</CustomButton>
                    <CustomButton
                        disabled={!motivoMasivo.trim()}
                        onClick={async () => {
                        await onConfirmarMasivo(motivoMasivo.trim());
                        setConfirmMasivoOpen(false);
                        setMotivoMasivo("");
                        setSugeridoMasivo(false);
                        }}
                    >
                        Confirmar
                    </CustomButton>
                </DialogActions>
            </Dialog>
        </>
    );
};