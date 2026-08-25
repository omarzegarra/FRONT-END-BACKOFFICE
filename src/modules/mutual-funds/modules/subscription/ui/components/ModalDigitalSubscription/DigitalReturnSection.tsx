import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { currencyFormat2 } from "@global/utils/currencyFormat";
import { IMutualFundSubscription } from "modules/mutual-funds/interfaces/mutual-funds.interface";
import { getCurrencySymbol } from "modules/mutual-funds/utils";

interface Props {
    /** Datos del SERVICIO_2 (getDetalleSuscripcion) */
    detalle: IMutualFundSubscription;
    /** Se habilita solo cuando se subió el nuevo voucher (SERVICIO_7) */
    isDevolverEnabled: boolean;
    onDevolver: () => void;
}

/**
 * Card "Devolución" (modo DEVOLUCION - estado POR DEVOLVER):
 * "Monto a devolver" = importeSuscripcion del SERVICIO_2.
 * "Devolver" -> confirmación -> SERVICIO_5 estado 9 (DEVUELTO).
 */
export const DigitalReturnSection = ({ detalle, isDevolverEnabled, onDevolver }: Props) => {
    const symbol = getCurrencySymbol(detalle.codMonedaSuscripcion, detalle.descMonedaSuscripcion);
    const monto = detalle.importeSuscripcion
        ? (symbol
            ? `${symbol} ${currencyFormat2(detalle.importeSuscripcion, 2, 4)}`
            : `${currencyFormat2(detalle.importeSuscripcion, 2, 4)} ${detalle.descMonedaSuscripcion || ""}`.trim())
        : "-";

    return (
        <section className="rounded-2xl border border-zinc-400 border-opacity-50 w-full py-4 px-4 space-y-4">
            <h3 className="font-bold text-xl">Devolución:</h3>

            <div className="grid grid-cols-[11rem,auto] gap-x-2 items-center">
                <span className="font-medium">Monto a devolver:</span>
                <span className="font-thin">{monto}</span>
            </div>

            {!isDevolverEnabled && (
                <p className="text-sm text-gray-500">
                    Suba el nuevo voucher para habilitar la devolución.
                </p>
            )}

            <CustomButton
                type="button"
                variant="primary"
                className="w-full"
                disabled={!isDevolverEnabled}
                onClick={onDevolver}
            >
                Devolver
            </CustomButton>
        </section>
    );
};
