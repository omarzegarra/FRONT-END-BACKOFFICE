import { currencyFormat } from "@global/utils/currencyFormat"
import { IMutualFundSubscription } from "modules/mutual-funds/interfaces/mutual-funds.interface";

interface Props {
    subDetails: IMutualFundSubscription;
}


export const DepositsHeader = ({ subDetails }: Props) => {
    return (
        <>
            <div className="rounded-2xl border border-zinc-400 border-opacity-50 w-full py-6 px-8 grid grid-cols-1 gap-y-4">
                <div className="grid grid-cols-[25rem,auto] gap-x-6 items-center">
                    <span className="font-medium">Fondo de inversión:</span>
                    <span className="font-thin">{subDetails.nombreFondo}</span>
                </div>
                <div className="grid grid-cols-[25rem,auto] gap-x-6 items-center">
                    <span className="font-medium">Partícipe:</span>
                    <span className="font-thin">{subDetails.nombreParticipe}</span>
                </div>
                <div className="grid grid-cols-[25rem,auto] gap-x-6 items-center">
                    <span className="font-medium">Tipo de documento:</span>
                    <span className="font-thin">{subDetails.descTipoDocParticipe}</span>
                </div>
                <div className="grid grid-cols-[25rem,auto] gap-x-6 items-center">
                    <span className="font-medium">Número de documento:</span>
                    <span className="font-thin">{subDetails.numDocParticipe}</span>
                </div>

                <div className="grid grid-cols-[25rem,auto] gap-x-6 items-center">
                    <span className="font-medium">Importe de inversión:</span>
                    <span className="font-thin">{currencyFormat(Number(subDetails.importeSuscripcion))} {subDetails.descMonedaSuscripcion}</span>
                </div>
                <div className="grid grid-cols-[25rem,auto] gap-x-6 items-center">
                    <span className="font-medium">Estado:</span>
                    <span className="font-thin">{subDetails.descEstSuscripcion}</span>
                </div>
                <div className="grid grid-cols-[25rem,auto] gap-x-6 items-center">
                    <span className="font-medium">Observaciones:</span>
                    <span className="font-thin">{subDetails.observaciones}</span>
                </div>
            </div>
        </>
    )
}
