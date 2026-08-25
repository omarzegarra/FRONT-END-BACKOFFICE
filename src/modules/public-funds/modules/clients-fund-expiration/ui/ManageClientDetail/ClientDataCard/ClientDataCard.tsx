import { ProfileUserOutlineIcon } from "@global/icons"
import { IClientFundExpirationResponse } from "../../../interfaces/client-fundexp.interface"

interface ClientDataCardProps {
    client: IClientFundExpirationResponse
}

export const ClientDataCard = ({ client }: ClientDataCardProps) => {
    return (
        <div className="bg-white rounded-[10px] p-5 space-y-4">

            <div className="flex items-center gap-3 py-2">
                <div className="bg-sky-100 p-2 rounded-lg">
                    <ProfileUserOutlineIcon sx={{ fontSize: 28 }} />
                </div>
                <div>
                    <p className="text-lg font-semibold text-[#14205B]">Datos del Cliente</p>
                    <p className="text-sm text-gray-400">Información del inversionista</p>
                </div>
            </div>

            <hr className="border-gray-100" />

            <div className="space-y-3">
                <div className="py-2">
                    <p className="text-xs text-gray-400">Nombre del partícipe</p>
                    <p className="font-medium text-[#14205B]">{client?.clientName}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <p className="text-xs text-gray-400">COD. SAF</p>
                        <p className="font-medium text-[#14205B]">{client?.clientCode}</p>
                    </div>
                    <div>
                        <p className="text-xs text-gray-400">COD. SAB</p>
                        <p className="font-medium text-[#14205B]">{client?.clientSabCode}</p>
                    </div>
                </div>
            </div>

        </div>
    )
}
