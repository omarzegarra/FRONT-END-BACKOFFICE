import { DownloadArrowIcon, TrashIcon } from "@global/icons"
import { formatCurrencyInput, unFormattedStringToNumber } from "modules/public-funds/utils/formatUtils"
import { CURRENCY_SYMBOL } from "modules/public-funds/modules/clients-fund-expiration/const"
import { useOperationIncreaseExpansionCard } from "./useOperationIncreaseExpansionCard"
import { VoucherManagement } from "../../../../ManageVouchers/VoucherManagement"
import { Control, FieldErrors, UseFormSetValue } from "react-hook-form"
import { IncreaseExpansionFormSchema, SupportedDecisionSchema } from "modules/public-funds/modules/clients-fund-expiration/schema/client-fundexp.schema"
import { IDetailComponentRules } from "modules/public-funds/modules/clients-fund-expiration/interfaces/client-fundexp.interface"
import { InvestmentIncreaseDetail } from "./InvestmentIncreaseDetail"
import { WithDrawalOperationDetail } from "../../../../WithdrawalOption/WithdrawalOperationDetail"

interface IProps {
    componentConfig: IDetailComponentRules
    control: Control<IncreaseExpansionFormSchema>
    setValue: UseFormSetValue<IncreaseExpansionFormSchema>
    index: number,
    handleDeleteOperation: () => void
    errors: FieldErrors<SupportedDecisionSchema>
    viewMode?: boolean
}

export const OperationIncreaseExpansionCard = ({
    componentConfig,
    control,
    setValue,
    index,
    handleDeleteOperation,
    errors,
    viewMode = false
}: IProps) => {

    const {
        selectedClientFundExp,
        isFetchingOpeInfoIncreaseExpansion,
        opeInfoIncreaseExpansion,
        handleGenerateSchedule,
        //handleOnBlurAmount,
        watchAmount,
        watchInvFund,
        validationErrors,
        fundAvailableQuotes,
        isValidForm,
        updateValidationStatus,
        fondoOptions,
        handleOnChange
    } = useOperationIncreaseExpansionCard(control, setValue, index, componentConfig)

    const currencySymbol = CURRENCY_SYMBOL[selectedClientFundExp?.currencyId]

    console.log("validationErros xz", validationErrors)
    return (
        <div className="bg-[#F3F7FC] rounded-[8px] p-6 space-y-4">

            {/* *********************** Titulo Principal ************************ */}
            <div className="flex items-center justify-between gap-4">
                <div>
                    <p className="text-lg font-medium text-[#14205B] mb-3">{componentConfig?.title1}</p>
                </div>
                {componentConfig.showDeleteCardButton &&
                    <div>
                        <button type="button" onClick={handleDeleteOperation}
                        >
                            <span>
                                <TrashIcon color="error" />
                            </span>
                        </button>
                    </div>
                }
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

            {/* *********************** Formulario Principal de la Operacion ************************ */}
            {componentConfig.isWithdrawalOperation
                ? <WithDrawalOperationDetail control={control} setValue={setValue} index={index} errors={errors} viewMode={viewMode} />  /* ********* Formulario de Retiro ********** */
                : <InvestmentIncreaseDetail /* ********* Formulario de Operacion Inversión ********** */
                    control={control} index={index} fondoOptions={fondoOptions}
                    showAmountInput={componentConfig.showAmountInput}
                    //handleOnBlurAmount={handleOnBlurAmount}
                    handleOnChange={handleOnChange}
                    isFetchingDecisionAmount={isFetchingOpeInfoIncreaseExpansion}
                    decisionAmountInfo={opeInfoIncreaseExpansion}
                    currencySymbol={currencySymbol}
                    validationsErrorsAmount={validationErrors.length > 0
                        ? validationErrors.find(v => v.index === index)
                        : null}
                    fundAvailableQuotes={fundAvailableQuotes}
                    viewMode={viewMode}
                />
            }

            {/* *********************** Gestión de Vouchers de Depositos ************************ */}
            {componentConfig.showVoucherManagement &&
                <VoucherManagement
                    increaseAmount={unFormattedStringToNumber(watchAmount)}
                    currencyId={selectedClientFundExp?.currencyId}
                    fundCode={Number(watchInvFund)}
                    updateValidationStatus={updateValidationStatus}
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
                    disabled={!opeInfoIncreaseExpansion || !isValidForm}
                >
                    <DownloadArrowIcon className="text-base"
                    />
                    Descargar cronograma preliminar
                </button>
            }

        </div>

    )
}
