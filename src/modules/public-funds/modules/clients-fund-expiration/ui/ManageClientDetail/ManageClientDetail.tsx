import { ArrowBackIcon } from "@global/icons/ArrowBackIcon"
import { ClientDataCard } from "./ClientDataCard/ClientDataCard"
import { FundExpirationDataCard } from "./FundExpirationDataCard/FundExpirationDataCard"
import { DecisionManagementPanel } from "./DecisionManagementPanel/DecisionManagementPanel"
import { useClientFundExpContext } from "../../provider/ClientFundExpProvider"
import { useVoucherStore } from "../../store/useVoucherStore"
import { useDeleteVoucherByIds } from "../../hooks/useDeleteVoucherByIds"
import { STATES_CLIENT_DECISION } from "../../const"
import { PROFILES_FUNDEXPIRATION } from "../../const/profile.const"

export const ManageClientDetail = () => {

    const { selectedClientFundExp, setSelectedClientFundExp, setCurrentClientDecision, currentClientDecision, setValidationErrors,
        profile
     } = useClientFundExpContext()
    const depositsStore = useVoucherStore(state => state.deposits)
    const resetDeposits = useVoucherStore(state => state.resetDeposits)
    const { deleteVoucherByIdsAsync } = useDeleteVoucherByIds()

    const handleBackPanel = async () => {
        if (depositsStore.length > 0) {
            let depositsToDelete = depositsStore
                            .filter(d => !d.noDelete)
                            .map(d => d.id)

            if (currentClientDecision?.investments.length > 0 && currentClientDecision?.investments[0].deposits.length > 0) {
                const currentDeposits = currentClientDecision.investments[0].deposits;
                const existingDepositIds = new Set(currentDeposits.map(c => c.id));

                depositsToDelete = depositsToDelete.filter(id => !existingDepositIds.has(id));
            }

            if (depositsToDelete.length > 0) await deleteVoucherByIdsAsync(depositsToDelete)

            resetDeposits()
        }
        setCurrentClientDecision(null)
        setSelectedClientFundExp(null)
        setValidationErrors([])
    }

    const enableViewMode = selectedClientFundExp.status !== STATES_CLIENT_DECISION.PENDING.ID

    return (
        <div className="space-y-4">

            <div className='bg-white rounded-b-[10px] w-full mt-2 flex items-center gap-3 py-5 cursor-pointer'
                onClick={() => handleBackPanel()}
            >
                <ArrowBackIcon className="text-[#0C1438] ml-6" />
                <h2 className="text-xl font-medium text-[#14205B]">Detalle de vencimiento - {selectedClientFundExp.clientManageId}</h2>
            </div>

            <div className="grid grid-cols-[360px_1fr] gap-5 items-start">

                <div className="space-y-4">
                    <ClientDataCard client={selectedClientFundExp} />
                    <FundExpirationDataCard client={selectedClientFundExp} />
                </div>

                <div className="space-y-4">
                    <DecisionManagementPanel 
                        client={selectedClientFundExp}
                        viewMode={enableViewMode} 
                    />
                </div>

            </div>

        </div>
    )
}
