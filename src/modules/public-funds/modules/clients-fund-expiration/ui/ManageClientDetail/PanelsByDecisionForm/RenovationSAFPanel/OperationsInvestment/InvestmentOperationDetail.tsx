import { Skeleton, Tooltip } from "@mui/material"
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput"
import { MessageQuestionIcon } from "@global/icons/MessageQuestionIcon"
import { formatDateString, formatDecimalNumber } from "modules/public-funds/utils/formatUtils"
import { PAYMENT_FREQUENCY } from "modules/public-funds/modules/administrator/const/SetupFundConst"
import { Control } from "react-hook-form"
import { RenovationSafFormSchema } from "modules/public-funds/modules/clients-fund-expiration/schema/client-fundexp.schema"
import { IAvailableQuotesResponse, ICapitalClientResponse, ITotalValidationErrors, IValidAmountErrors } from "modules/public-funds/modules/clients-fund-expiration/interfaces/client-fundexp.interface"
import { IAvailableFundRenovResponse } from "modules/public-funds/modules/adm-fund-expiration/interfaces/fund-expiration.interface"
import { formatToSelectAvailableFunds } from "modules/public-funds/modules/clients-fund-expiration/adapter/client-fundexp.adapter"
import { CustomInput } from "modules/public-funds/modules/simulator/atoms/CustomInput"
import { formatNumberSigns } from "modules/public-funds/modules/simulator/utils/formatUtils"
import { useDecisionManagementStore } from "modules/public-funds/modules/clients-fund-expiration/store/useDecisionManagementStore"
import { FORM_IDS } from "modules/public-funds/modules/clients-fund-expiration/const"

interface IProps {
    control: Control<RenovationSafFormSchema>
    index: number
    fondoOptions: IAvailableFundRenovResponse[]
    showAmountInput: boolean
    //handleOnBlurAmount: () => void
    handleOnChange: (data: string) => string
    isFetchingDecisionAmount: boolean
    decisionAmountInfo: ICapitalClientResponse
    currencySymbol: string
    validationsErrorsAmount: ITotalValidationErrors
    fundAvailableQuotes: IAvailableQuotesResponse
    handleOnOptionSelectedInvFund: (data: any) => void,
    viewMode?: boolean
}

export const InvestmentOperationDetail = ({
    control,
    index,
    fondoOptions,
    showAmountInput,
    //handleOnBlurAmount,
    handleOnChange,
    isFetchingDecisionAmount,
    decisionAmountInfo,
    currencySymbol,
    validationsErrorsAmount,
    fundAvailableQuotes,
    handleOnOptionSelectedInvFund,
    viewMode = false
}: IProps) => {

    const selectedForm = useDecisionManagementStore(state => state.selectedForm)

    return (
        <>
            <div className={`grid gap-y-[15px] gap-x-5 mt-2 ${showAmountInput ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'}`}>
                <CustomSearchInput
                    control={control}
                    name={`operations.${index}.invFund`}
                    label='Fondo'
                    width='100%'
                    options={formatToSelectAvailableFunds(fondoOptions)}
                    variant="secondary"
                    classNameContainer={viewMode ? "[&_.MuiInputBase-root]:bg-[#F3F4F6]" : "[&_.MuiInputBase-root]:bg-[#FFFFFF]"}
                    disabled={viewMode}
                    hasInfoMessage={!!fundAvailableQuotes}
                    infoMessage={
                        !!fundAvailableQuotes
                            ? fundAvailableQuotes.operationType == "C"
                                ? `Existen ${fundAvailableQuotes.quotas} cuotas disponibles para la inversión.`
                                : `Existen cuotas disponibles.`
                            : ""
                    }
                    onOptionSelect={handleOnOptionSelectedInvFund}
                />
                {showAmountInput &&
                    <CustomInput
                        width="100%"
                        name={`operations.${index}.amount`}
                        control={control}
                        label="Monto"
                        variant="secondary"
                        backgroundColor={viewMode ? "#F3F4F6" : "#FFFFFF"}
                        disabled={viewMode}
                        //onBlur={handleOnBlurAmount}
                        hasValidation={validationsErrorsAmount?.validations.some(v => v.isValidAmount === false)}
                        errorMessage={validationsErrorsAmount?.validations.some(v => v.isValidAmount === false)
                            ? validationsErrorsAmount?.validations.find(v => v.isValidAmount === false).errorMesage
                            : ""}
                        onChange={handleOnChange}
                    />
                }
            </div>

            {/* *********************** show validations *********************** */}
            {validationsErrorsAmount?.validations.some(v => v.isValidAmount === false) && (selectedForm.formCatalogId === FORM_IDS.RNV_SAF_TOTAL ||
                selectedForm.formCatalogId === FORM_IDS.RNV_SAF_PARCIAL) &&
                <div>
                    <p className="text-xs text-red-400 h-5">{validationsErrorsAmount?.validations.find(v => v.isValidAmount === false).errorMesage}</p>
                </div>
            }

            <div className="grid grid-cols-3 gap-4">
                <div>
                    <p className="text-xs text-gray-400 h-5">Duración comercial</p>
                    {isFetchingDecisionAmount
                        ? <Skeleton variant='rectangular' height={20} width={"50%"} />
                        : <p className="font-medium text-[#14205B]">
                            {!!decisionAmountInfo ? formatDecimalNumber(String(decisionAmountInfo.term / 12), 2) + " año(s)" : "-"}
                        </p>
                    }
                </div>
                <div>
                    <p className="text-xs text-gray-400 h-5">TEA</p>
                    {isFetchingDecisionAmount
                        ? <Skeleton variant='rectangular' height={20} width={"50%"} />
                        : <p className="font-medium text-[#14205B]">
                            {!!decisionAmountInfo ? decisionAmountInfo.fundRate + "%" : "-"}
                        </p>
                    }
                </div>
                <div>
                    <p className="text-xs text-gray-400 h-5">Frecuencia de pago</p>
                    {isFetchingDecisionAmount
                        ? <Skeleton variant='rectangular' height={20} width={"50%"} />
                        : <p className="font-medium text-[#14205B]">
                            {!!decisionAmountInfo
                                ? !!decisionAmountInfo.utilityDistribution
                                    ? Object.values(PAYMENT_FREQUENCY).find(item => item.ID === String(decisionAmountInfo.utilityDistribution))?.TEXT
                                    : ''
                                : "-"
                            }
                        </p>
                    }
                </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
                <div>
                    <p className="text-xs text-gray-400 h-5">Ticket mínimo (cuotas)</p>
                    {isFetchingDecisionAmount
                        ? <Skeleton variant='rectangular' height={20} width={"50%"} />
                        : <p className="font-medium text-[#14205B]">
                            {!!decisionAmountInfo
                                ? decisionAmountInfo.minimumQuota
                                : "-"
                            }
                        </p>
                    }
                </div>
                <div>
                    <p className="text-xs text-gray-400 h-5">Fecha de inversión</p>
                    {isFetchingDecisionAmount
                        ? <Skeleton variant='rectangular' height={20} width={"50%"} />
                        : <p className="font-medium text-[#14205B]">
                            {!!decisionAmountInfo
                                ? formatDateString(decisionAmountInfo.investmentDate)
                                : "-"
                            }

                        </p>
                    }
                </div>
                <div>
                    <p className="text-xs text-gray-400 h-5">Valor cuota</p>
                    {isFetchingDecisionAmount
                        ? <Skeleton variant='rectangular' height={20} width={"50%"} />
                        : <p className="font-medium text-[#14205B]">
                            {!!decisionAmountInfo
                                ? formatDecimalNumber(String(decisionAmountInfo?.quoteValue), 4)
                                : "-"
                            }
                        </p>
                    }
                </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
                <div>
                    <p className="text-xs text-gray-400 h-5">Cuotas a comprar</p>
                    {isFetchingDecisionAmount
                        ? <Skeleton variant='rectangular' height={20} width={"50%"} />
                        : <p className="font-medium text-[#14205B]">
                            {!!decisionAmountInfo
                                ? decisionAmountInfo?.purchasedQuotas
                                : "-"
                            }
                        </p>
                    }
                </div>
                <div>
                    <p className="text-xs text-gray-400 h-5">Monto inversión</p>
                    {isFetchingDecisionAmount
                        ? <Skeleton variant='rectangular' height={20} width={"50%"} />
                        : <p className="font-medium text-[#14205B]">
                            {!!decisionAmountInfo ? currencySymbol + formatDecimalNumber(String(decisionAmountInfo?.investmentAmount), 2) : "-"}
                        </p>
                    }
                </div>
                <div>
                    <div className="flex items-center gap-1 h-5">
                        <p className="text-xs text-gray-400 h-5">Monto devolución</p>
                        <Tooltip title="El monto  de devolución será devuelto el día hábil siguiente a la fecha de inversión." placement="top" arrow>
                            <span className="cursor-pointer text-gray-400">
                                <MessageQuestionIcon sx={{ fontSize: 14 }} />
                            </span>
                        </Tooltip>
                    </div>
                    {isFetchingDecisionAmount
                        ? <Skeleton variant='rectangular' height={20} width={"50%"} />
                        : <p className="font-medium text-[#14205B]">
                            {!!decisionAmountInfo ? currencySymbol + formatDecimalNumber(String(decisionAmountInfo?.refundAmount), 2) : "-"}
                        </p>
                    }
                </div>
            </div>
        </>
    )
}
