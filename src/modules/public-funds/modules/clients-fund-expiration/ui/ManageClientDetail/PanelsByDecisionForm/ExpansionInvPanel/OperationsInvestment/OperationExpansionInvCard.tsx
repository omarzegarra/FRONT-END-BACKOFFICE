import { DownloadArrowIcon } from "@global/icons"
import { formatCurrencyInput } from "modules/public-funds/utils/formatUtils"
import { CURRENCY_SYMBOL, FORM_IDS } from "modules/public-funds/modules/clients-fund-expiration/const"
import { useOperationExpansionInvCard } from "./useOperationExpansionInvCard"
import { Control, FieldErrors, UseFormSetValue } from "react-hook-form"
import { ExpansionInvFormSchema, SupportedDecisionSchema } from "modules/public-funds/modules/clients-fund-expiration/schema/client-fundexp.schema"
import { IDetailComponentRules } from "modules/public-funds/modules/clients-fund-expiration/interfaces/client-fundexp.interface"
import { InvestmentOperationDetail } from "./InvestmentOperationDetail"
import { WithDrawalOperationDetail } from "../../../../WithdrawalOption/WithdrawalOperationDetail"
import { IAvailableFundRenovResponse } from "modules/public-funds/modules/adm-fund-expiration/interfaces/fund-expiration.interface"

interface IProps {
    componentConfig: IDetailComponentRules
    control: Control<ExpansionInvFormSchema>
    setValue: UseFormSetValue<ExpansionInvFormSchema>
    index: number,
    fondoOptions: IAvailableFundRenovResponse[],
    calculateOperationAmount: (index: number, editedIndex?: number, editedValue?: string) => void,
    errors: FieldErrors<SupportedDecisionSchema>
    viewMode?: boolean
}

export const OperationExpansionInvCard = ({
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
        isFetchingOpeInfoExpansion,
        opeInfoExpansion,
        handleGenerateSchedule,
        //handleOnBlurAmount,
        handleOnChange,
        watchAmount,
        validationErrors,
        selectedForm,
        fondoOptions
    } = useOperationExpansionInvCard(control, setValue, index, componentConfig, calculateOperationAmount)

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

            {/* *********************** Título Secundario ************************ */}
            {!!componentConfig.title2 &&
                <p className="text-lg font-medium text-[#14205B] mb-3">{componentConfig?.title2}</p>
            }

            {/* *********************** Importe para Retiro solo en Ampliación - OTRO ************************ */}
            {(selectedForm.formCatalogId === FORM_IDS.AMP_OTRO && index === 1) &&
                <div>
                    <p className="text-xs text-gray-400">Importe</p>
                    <p className="font-medium text-[#14205B]">{currencySymbol + formatCurrencyInput(watchAmount)}</p>
                </div>
            }

            {/* *********************** Formulario Principal de la Operacion ************************ */}
            {componentConfig.isWithdrawalOperation
                ? <WithDrawalOperationDetail control={control} setValue={setValue} index={index} errors={errors} viewMode={viewMode} />
                : <InvestmentOperationDetail /* ********* Formulario de Operacion Inversión ********** */
                    control={control} index={index} fondoOptions={fondoOptions}
                    showAmountInput={componentConfig.showAmountInput}
                    //handleOnBlurAmount={handleOnBlurAmount}
                    handleOnChange={handleOnChange}
                    isFetchingDecisionAmount={isFetchingOpeInfoExpansion}
                    decisionAmountInfo={opeInfoExpansion}
                    currencySymbol={currencySymbol}
                    validationsErrorsAmount={validationErrors.length > 0
                        ? validationErrors.find(v => v.index === index)
                        : null}
                    viewMode={viewMode}
                />

            }

            {/* *********************** Button Generar Cronograma Preliminar ************************ */}
            {componentConfig.isWithdrawalOperation
                ? <></>
                : <button
                    type="button"
                    className="w-full flex items-center justify-center gap-2 border border-blue-500 text-blue-500 rounded-[8px] py-2.5 text-base font-medium hover:bg-blue-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent"
                    onClick={handleGenerateSchedule}
                    disabled={!opeInfoExpansion}
                >
                    <DownloadArrowIcon className="text-base"
                    />
                    Descargar cronograma preliminar
                </button>
            }

        </div>

    )
}
