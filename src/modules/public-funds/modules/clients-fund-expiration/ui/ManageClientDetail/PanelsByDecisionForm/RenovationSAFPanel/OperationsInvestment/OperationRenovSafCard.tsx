import { DownloadArrowIcon, TrashIcon } from "@global/icons"
import { formatCurrencyInput, unFormattedStringToNumber } from "modules/public-funds/utils/formatUtils"
import { CURRENCY_SYMBOL, RENOVATION_SAF_TYPES } from "modules/public-funds/modules/clients-fund-expiration/const"
import { useOperationRenovSafCard } from "./useOperationRenovSafCard"
import { RadioGroupForm } from "@ui/Atoms/RadioGroupForm"
import { VoucherManagement } from "../../../../ManageVouchers/VoucherManagement"
import { Control, FieldErrors, UseFormSetValue } from "react-hook-form"
import { RenovationSafFormSchema, SupportedDecisionSchema } from "modules/public-funds/modules/clients-fund-expiration/schema/client-fundexp.schema"
import { IDetailComponentRules } from "modules/public-funds/modules/clients-fund-expiration/interfaces/client-fundexp.interface"
import { InvestmentOperationDetail } from "./InvestmentOperationDetail"
import { TransferOperationDetail } from "./TransferOperationDetail"
import { WithDrawalOperationDetail } from "../../../../WithdrawalOption/WithdrawalOperationDetail"
import { IAvailableFundRenovResponse, IOptionsCommercialResponse } from "modules/public-funds/modules/adm-fund-expiration/interfaces/fund-expiration.interface"

interface IProps {
    componentConfig: IDetailComponentRules
    control: Control<RenovationSafFormSchema>
    setValue: UseFormSetValue<RenovationSafFormSchema>
    index: number,
    fondoOptions: IAvailableFundRenovResponse[],
    bursatilOptions: IOptionsCommercialResponse[],
    handleDeleteOperation: () => void
    calculateOperationAmount: (index: number, editedIndex?: number, editedValue?: string) => void
    usedRenovationTypes: Array<string>
    errors: FieldErrors<SupportedDecisionSchema>
    viewMode?: boolean
}

export const OperationRenovSafCard = ({
    componentConfig,
    control,
    setValue,
    index,
    fondoOptions,
    bursatilOptions,
    handleDeleteOperation,
    calculateOperationAmount,
    usedRenovationTypes,
    errors,
    viewMode = false
}: IProps) => {
    
    const {
        selectedClientFundExp,
        isFetchingOpeInfoRenovationSaf,
        opeInfoRenovationSaf,
        handleGenerateSchedule,
        //handleOnBlurAmount,
        handleOnChange,
        handleOnOptionSelected,
        watchRenovationType,
        bankAccount,
        isFetchingBankAccount,
        watchAmount,
        filteredOptions,
        watchInvFund,
        validationErrors,
        fundAvailableQuotes,
        isValidForm,
        updateValidationStatus,
        handleOnOptionSelectedInvFund
    } = useOperationRenovSafCard(control, setValue, index, componentConfig, calculateOperationAmount, usedRenovationTypes, fondoOptions)

    const currencySymbol = CURRENCY_SYMBOL[selectedClientFundExp?.currencyId]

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
                                <TrashIcon color="error"  />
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

            {/* *********************** Radio Button de Tipo Renovacion ************************ */}
            {componentConfig.showRenovationSafType &&
                <RadioGroupForm
                    name={`operations.${index}.renovationType`}
                    control={control}
                    options={filteredOptions}
                    label=""
                    disabled={viewMode}
                />
            }

            {/* *********************** Importe para Retiro solo en Renovacion SAF - OTRO ************************ */}
            {watchRenovationType === RENOVATION_SAF_TYPES.RETIRO.ID &&
                <div>
                    <p className="text-xs text-gray-400">Importe</p>
                    <p className="font-medium text-[#14205B]">{currencySymbol + formatCurrencyInput(watchAmount)}</p>
                </div>
            }

            {/* *********************** Formulario Principal de la Operacion ************************ */}
            {componentConfig.isWithdrawalOperation || watchRenovationType === RENOVATION_SAF_TYPES.RETIRO.ID
                ? <WithDrawalOperationDetail control={control} setValue={setValue} index={index} errors={errors} viewMode={viewMode} />  /* ********* Formulario de Retiro ********** */
                : !!componentConfig.showRenovationSafType
                    ? !!watchRenovationType
                        ? watchRenovationType === RENOVATION_SAF_TYPES.EXTRABURSATIL.ID
                            ? <InvestmentOperationDetail /* ********* Formulario de Operacion Inversión ********** */
                                control={control} index={index} fondoOptions={fondoOptions}
                                showAmountInput={componentConfig.showAmountInput}
                                //handleOnBlurAmount={handleOnBlurAmount}
                                handleOnChange={handleOnChange}
                                isFetchingDecisionAmount={isFetchingOpeInfoRenovationSaf}
                                decisionAmountInfo={opeInfoRenovationSaf}
                                currencySymbol={currencySymbol}
                                validationsErrorsAmount={validationErrors.length > 0
                                        ? validationErrors.find(v => v.index === index)
                                        : null
                                     }
                                fundAvailableQuotes={fundAvailableQuotes}
                                handleOnOptionSelectedInvFund={handleOnOptionSelectedInvFund}
                                viewMode={viewMode}
                            />
                            : <TransferOperationDetail /* ********* Formulario de Operación Transferencia ********** */
                                control={control} index={index} bursatilOptions={bursatilOptions}
                                showAmountInput={componentConfig.showAmountInput}
                                //handleOnBlurAmount={handleOnBlurAmount}
                                handleOnChange={handleOnChange}
                                handleOnOptionSelected={handleOnOptionSelected}
                                bankAccount={bankAccount}
                                isFetchingBankAccount={isFetchingBankAccount}
                                validationsErrorsAmount={validationErrors.length > 0
                                        ? validationErrors.find(v => v.index === index)
                                        : null
                                     }
                                viewMode={viewMode}
                            />
                        : <></>
                    : <InvestmentOperationDetail /* ********* Formulario de Operacion Inversión ********** */
                        control={control} index={index} fondoOptions={fondoOptions}
                        showAmountInput={componentConfig.showAmountInput}
                        //handleOnBlurAmount={handleOnBlurAmount}
                        handleOnChange={handleOnChange}
                        isFetchingDecisionAmount={isFetchingOpeInfoRenovationSaf}
                        decisionAmountInfo={opeInfoRenovationSaf}
                        currencySymbol={currencySymbol}
                        validationsErrorsAmount={validationErrors.length > 0
                                        ? validationErrors.find(v => v.index === index)
                                        : null}
                        fundAvailableQuotes={fundAvailableQuotes}
                        handleOnOptionSelectedInvFund={handleOnOptionSelectedInvFund}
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
                : !!componentConfig.showRenovationSafType
                    ? watchRenovationType === RENOVATION_SAF_TYPES.EXTRABURSATIL.ID
                        ? <button
                            type="button"
                            className="w-full flex items-center justify-center gap-2 border border-blue-500 text-blue-500 rounded-[8px] py-2.5 text-base font-medium hover:bg-blue-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent"
                            onClick={handleGenerateSchedule}
                            disabled={!opeInfoRenovationSaf || !isValidForm}
                        >
                            <DownloadArrowIcon className="text-base"
                            />
                            Descargar cronograma preliminar
                        </button>
                        : <></>
                    : <button
                        type="button"
                        className="w-full flex items-center justify-center gap-2 border border-blue-500 text-blue-500 rounded-[8px] py-2.5 text-base font-medium hover:bg-blue-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent"
                        onClick={handleGenerateSchedule}
                        disabled={!opeInfoRenovationSaf || !isValidForm}
                    >
                        <DownloadArrowIcon className="text-base"
                        />
                        Descargar cronograma preliminar
                    </button>
            }

        </div>

    )
}
