import { formatCurrencyInput } from "modules/public-funds/utils/formatUtils"
import { CURRENCY_SYMBOL, FORM_IDS, FORMS_COMPONENTS } from "modules/public-funds/modules/clients-fund-expiration/const"
import { useOperationRenov3420Card } from "./useOperationRenov3420Card"
import { Control, FieldErrors, UseFormSetValue } from "react-hook-form"
import { Renovation3420FormSchema, SupportedDecisionSchema } from "modules/public-funds/modules/clients-fund-expiration/schema/client-fundexp.schema"
import { IDetailComponentRules } from "modules/public-funds/modules/clients-fund-expiration/interfaces/client-fundexp.interface"
import { TransferOperation3420Detail } from "./TransferOperation3420Detail"
import { WithDrawalOperationDetail } from "../../../../WithdrawalOption/WithdrawalOperationDetail"

interface IProps {
    componentConfig: IDetailComponentRules
    control: Control<Renovation3420FormSchema>
    setValue: UseFormSetValue<Renovation3420FormSchema>
    index: number,
    calculateOperationAmount: (index: number, editedIndex?: number, editedValue?: string) => void
    errors: FieldErrors<SupportedDecisionSchema>
    viewMode?: boolean
}

export const OperationRenov3420Card = ({
    componentConfig,
    control,
    setValue,
    index,
    calculateOperationAmount,
    errors,
    viewMode = false
}: IProps) => {

    const {
        selectedClientFundExp,
        //handleOnBlurAmount,
        handleOnChange,
        fundDecisionAccount,
        isFetchingFundDecisionAccount,
        selectedForm,
        watchAmount,
        listAccountTypes,
        validationErrors
    } = useOperationRenov3420Card(control, index, componentConfig, calculateOperationAmount)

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

            {/* *********************** Importe para Retiro solo en Renovacion SAF - OTRO ************************ */}
            {(selectedForm.formCatalogId === FORM_IDS.RNV_3420_OTRO && index === 1) &&
                <div>
                    <p className="text-xs text-gray-400">Importe</p>
                    <p className="font-medium text-[#14205B]">{currencySymbol + formatCurrencyInput(watchAmount)}</p>
                </div>
            }


            {/* *********************** Formulario Principal de la Operacion ************************ */}
            {componentConfig.isWithdrawalOperation
                ? <WithDrawalOperationDetail control={control} setValue={setValue} index={index} errors={errors} viewMode={viewMode} />
                : <TransferOperation3420Detail /* ********* Formulario de Operación Transferencia ********** */
                    control={control} index={index} showAmountInput={componentConfig.showAmountInput}
                    //handleOnBlurAmount={handleOnBlurAmount}
                    handleOnChange={handleOnChange}
                    bankAccount={fundDecisionAccount}
                    isFetchingBankAccount={isFetchingFundDecisionAccount}
                    listAccountTypes={listAccountTypes}
                    validationsErrorsAmount={validationErrors.length > 0
                                        ? validationErrors.find(v => v.index === index)
                                        : null
                                     }
                    viewMode={viewMode}
                />

            }

        </div>

    )
}
