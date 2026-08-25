import { currencyFormat2 } from "@global/utils/currencyFormat";
import { IMutualFundSubscription } from "modules/mutual-funds/interfaces/mutual-funds.interface";
import { DigitalSubscriptionMode } from "../../../interfaces/digital-subscription.interface";
import { LabelStatus } from "../LabelStatus/LabelStatus";

interface Props {
    /** Datos del SERVICIO_2 (getDetalleSuscripcion) */
    detalle: IMutualFundSubscription;
    mode: DigitalSubscriptionMode;
    /** Estado de la fila (descEstSuscripcion en mayúsculas) */
    rowStatus: string;
}

const SECTION_TITLE_BY_MODE: Record<DigitalSubscriptionMode, string> = {
    VALIDACION: "Detalle:",
    CONSULTA: "Detalle:",
    DEVOLUCION: "Detalle:",
    REGISTRO: "Registro de la inversión:",
};

const DetailRow = ({ label, value }: { label: string; value?: string }) => (
    <div className="grid grid-cols-[11rem,auto] gap-x-2 items-center">
        <span className="font-medium">{label}</span>
        <span className="font-thin">{value || "-"}</span>
    </div>
);

export const DigitalSubscriptionDetail = ({ detalle, mode, rowStatus }: Props) => {
    const showEstadoBadge = mode === "VALIDACION" || mode === "CONSULTA" || mode === "DEVOLUCION";
    const showImporteRow = mode === "CONSULTA";
    // Flujo 4: para DEVUELTO la etiqueta cambia a "Importe Devuelto"
    const importeLabel = rowStatus === "DEVUELTO" ? "Importe Devuelto:" : "Importe:";

    const inversion = detalle.importeSuscripcion
        ? `${currencyFormat2(detalle.importeSuscripcion, 2, 4)} ${detalle.descMonedaSuscripcion || ""}`.trim()
        : "-";

    return (
        <section className="rounded-2xl border border-zinc-400 border-opacity-50 w-full py-4 px-4 space-y-4">
            <div className="flex items-start justify-between gap-x-4">
                <h3 className="font-bold text-xl">{SECTION_TITLE_BY_MODE[mode]}</h3>
                {showEstadoBadge && (
                    <div className="flex items-center gap-x-2">
                        <span className="font-medium text-sm">Estado:</span>
                        <LabelStatus
                            title={detalle.descEstSuscripcion || rowStatus}
                            codeStatus={detalle.estadoSuscripcion}
                        />
                    </div>
                )}
            </div>

            <div className="space-y-2">
                <DetailRow label="Fondo de inversión:" value={detalle.nombreFondo} />
                <DetailRow label="Inversión:" value={inversion} />
                <DetailRow label="Partícipe:" value={detalle.nombreParticipe} />
                <DetailRow label="N° de documento:" value={detalle.numDocParticipe} />
                <DetailRow label="Tipo de documento:" value={detalle.descTipoDocParticipe} />
                {showImporteRow && <DetailRow label={importeLabel} value={inversion} />}
            </div>
        </section>
    );
};
