import { currencyFormat } from "@global/utils/currencyFormat";
import { IMutualFundAmountCalc } from "modules/mutual-funds/interfaces/mutual-funds.interface";

interface Props {
    calculoImporte: IMutualFundAmountCalc;
}

export const DepositsCalc = ({ calculoImporte }: Props) => {
    const totalImporte = Number(calculoImporte.importeTotal || 0);
    const totalDepositos = Number(calculoImporte.totalDepositos || 0);
    const totalPendiente = Math.max(totalImporte - totalDepositos, 0);

    return (
        <div className="w-full flex justify-center">
            <div>
                <div className="grid grid-cols-2 gap-x-16 gap-y-4">
                    <span>Total abonos:</span>
                    <span className="font-bold">{currencyFormat(totalDepositos)}</span>
                    <span>Total pendiente por abonar:</span>
                    <span className="font-bold">{currencyFormat(totalPendiente)}</span>
                    <span>Total a devolver al cliente:</span>
                    <span className="font-bold">{currencyFormat(Number(calculoImporte.importeDevolver))}</span>
                </div>
            </div>
        </div>
    )
}
