import { formatCurrencyInput } from "modules/public-funds/utils/formatUtils"
import { CURRENCY_SYMBOL } from "modules/public-funds/modules/clients-fund-expiration/const"
import { useOperationWithdrawalCard } from "./useOperationWithdrawalCard"
import { Control, FieldErrors, UseFormSetValue } from "react-hook-form"
import { WithdrwalFormSchema, SupportedDecisionSchema } from "modules/public-funds/modules/clients-fund-expiration/schema/client-fundexp.schema"
import { IDetailComponentRules } from "modules/public-funds/modules/clients-fund-expiration/interfaces/client-fundexp.interface"
import { WithDrawalOperationDetail } from "../../../../WithdrawalOption/WithdrawalOperationDetail"
import { IAvailableFundRenovResponse, IOptionsCommercialResponse } from "modules/public-funds/modules/adm-fund-expiration/interfaces/fund-expiration.interface"

interface IProps {
    componentConfig: IDetailComponentRules
    control: Control<WithdrwalFormSchema>
    setValue: UseFormSetValue<WithdrwalFormSchema>
    index: number,
    fondoOptions: IAvailableFundRenovResponse[],
    bursatilOptions: IOptionsCommercialResponse[],
    handleDeleteOperation: () => void
    calculateOperationAmount: (index: number) => void
    usedRenovationTypes: Array<string>
    errors: FieldErrors<SupportedDecisionSchema>
    viewMode?: boolean
}

export const OperationWithdrawalCard = ({
    componentConfig,
    control,
    setValue,
    index,
    errors,
    viewMode = false
}: IProps) => {

    const {
        selectedClientFundExp
    } = useOperationWithdrawalCard(setValue, index, componentConfig)

    const currencySymbol = CURRENCY_SYMBOL[selectedClientFundExp?.currencyId]

    return (
        <div className="bg-[#F3F7FC] rounded-[8px] p-6 space-y-4">

            {/* *********************** Titulo Principal ************************ */}
            <div className="flex items-center justify-between gap-4">
                <div>
                    <p className="text-lg font-medium text-[#14205B] mb-3">{componentConfig?.title1}</p>
                </div>
            </div>

            {/* *********************** Label de Importe ************************ */}
            {componentConfig.showCapitalLabel &&
                <div>
                    <p className="text-xs text-gray-400">{componentConfig?.titleAmountLabel}</p>
                    <p className="font-medium text-[#14205B]">{currencySymbol + formatCurrencyInput(selectedClientFundExp?.[componentConfig.amountType])}</p>
                </div>
            }

            {/* *********************** Formulario Principal de la Operacion ************************ */}
            <WithDrawalOperationDetail control={control} setValue={setValue} index={index} errors={errors} viewMode={viewMode} />

        </div>

    )
}
