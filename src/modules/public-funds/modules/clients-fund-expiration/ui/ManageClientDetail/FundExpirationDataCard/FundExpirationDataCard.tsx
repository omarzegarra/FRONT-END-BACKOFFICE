import { CalendarIcon } from "@global/icons"
import { IClientFundExpirationResponse } from "../../../interfaces/client-fundexp.interface"
import { formatCurrencyInput } from "modules/public-funds/utils/formatUtils"
import { CURRENCY_SYMBOL } from "../../../const"

interface FundExpirationDataCardProps {
    client: IClientFundExpirationResponse
}

export const FundExpirationDataCard = ({ client }: FundExpirationDataCardProps) => {
    return (
        <div className="bg-white rounded-[10px] p-5 space-y-4">

            <div className="flex items-center gap-3 py-2">
                <div className="bg-sky-100 p-2 rounded-lg">
                    <CalendarIcon sx={{ fontSize: 28, color: '#0A3D8D' }} />
                </div>
                <div>
                    <p className="text-lg font-semibold text-[#14205B]">Datos del vencimiento</p>
                    <p className="text-sm text-gray-400">Detalles de la inversión</p>
                </div>
            </div>

            <hr className="border-gray-100" />

            <div className="space-y-3">
                <div className="py-2">
                    <p className="text-xs text-gray-400">Nombre del Fondo</p>
                    <p className="font-medium text-[#14205B]">{client?.fundName}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <p className="text-xs text-gray-400">Moneda</p>
                        <p className="font-medium text-[#14205B]">{client?.currencyName}</p>
                    </div>
                    <div>
                        <p className="text-xs text-gray-400">Capital</p>
                        <p className="font-medium text-[#14205B]">{CURRENCY_SYMBOL[client?.currencyId]}{formatCurrencyInput(client?.amount)}</p>
                    </div>
                </div>

                <div>
                    <p className="text-xs text-gray-400">Intereses netos</p>
                    <p className="font-medium text-[#14205B]">{CURRENCY_SYMBOL[client?.currencyId]}{formatCurrencyInput(client?.netInterest)}</p>
                </div>
            </div>

            <div className="bg-[#F3F7FC] rounded-[8px] p-4 border border-[#E7F0FD]">
                <p className="text-sm text-gray-500">Monto neto</p>
                <p className="text-2xl font-bold text-[#136cf3]">{CURRENCY_SYMBOL[client?.currencyId]}{formatCurrencyInput(client?.netAmount)}</p>
            </div>

        </div>
    )
}
