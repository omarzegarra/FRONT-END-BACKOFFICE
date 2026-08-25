import { Skeleton } from "@mui/material"
import { Control } from "react-hook-form"
import { Renovation3420FormSchema } from "modules/public-funds/modules/clients-fund-expiration/schema/client-fundexp.schema"
import { IAccountTypeResponse, IFundDecisionAccountResponse } from "modules/public-funds/modules/adm-fund-expiration/interfaces/fund-expiration.interface"
import { useClientFundExpContext } from "modules/public-funds/modules/clients-fund-expiration/provider/ClientFundExpProvider"
import { CustomInput } from "modules/public-funds/modules/simulator/atoms/CustomInput"
import { formatNumberSigns } from "modules/public-funds/modules/simulator/utils/formatUtils"
import { CURRENCY_FUNDS } from "modules/public-funds/const"
import { ITotalValidationErrors } from "modules/public-funds/modules/clients-fund-expiration/interfaces/client-fundexp.interface"

interface IProps {
    control: Control<Renovation3420FormSchema>
    index: number
    showAmountInput: boolean
    //handleOnBlurAmount: () => void,
    handleOnChange: (data: string) => string,
    isFetchingBankAccount: boolean
    bankAccount: IFundDecisionAccountResponse,
    listAccountTypes: any[],
    validationsErrorsAmount: ITotalValidationErrors
    viewMode?: boolean
}

export const TransferOperation3420Detail = ({
    control,
    index,
    showAmountInput,
    //handleOnBlurAmount,
    handleOnChange,
    bankAccount,
    isFetchingBankAccount,
    listAccountTypes,
    validationsErrorsAmount,
    viewMode = false
}: IProps) => {

    return (
        <>
            <div className={`grid gap-y-[15px] gap-x-5 mt-2 ${showAmountInput ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'}`}>
                <div className="w-full">
                    <p className="w-full block text-xs font-normal text-[#14205B] pb-[7px]">Nombre de Titular</p>
                    {isFetchingBankAccount
                        ? <Skeleton variant='rectangular' height={20} width={"50%"} />
                        : <div className="bg-gray-100 rounded-lg px-4 py-3 flex items-center mt-1">
                            <p className="font-medium text-[#14205B]">
                                {!!bankAccount ? bankAccount.bankAccountHolderName : ""}
                            </p>
                        </div>
                    }
                </div>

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

            <div className="grid grid-cols-3 gap-4">
                <div>
                    <p className="text-xs text-gray-400 h-5">Entidad Financiera</p>
                    {isFetchingBankAccount
                        ? <Skeleton variant='rectangular' height={20} width={"50%"} />
                        : <p className="font-medium text-[#14205B]">
                            {bankAccount?.bankLongName}
                        </p>
                    }
                </div>
                <div>
                    <p className="text-xs text-gray-400 h-5">Tipo de Cuenta</p>
                    {isFetchingBankAccount
                        ? <Skeleton variant='rectangular' height={20} width={"50%"} />
                        : <p className="font-medium text-[#14205B]">
                            {!!listAccountTypes && !!bankAccount
                                ? listAccountTypes.find(f => f.value === bankAccount.accountType).label
                                : '-'
                            }
                        </p>
                    }
                </div>
                <div>
                    <p className="text-xs text-gray-400 h-5">Número de Cuenta</p>
                    {isFetchingBankAccount
                        ? <Skeleton variant='rectangular' height={20} width={"50%"} />
                        : <p className="font-medium text-[#14205B]">{bankAccount?.bankAccountAccountNumber}</p>
                    }
                </div>

            </div>

            <div className="grid grid-cols-3 gap-4">
                <div>
                    <p className="text-xs text-gray-400 h-5">Número de CCI Bancario</p>
                    {isFetchingBankAccount
                        ? <Skeleton variant='rectangular' height={20} width={"50%"} />
                        : <p className="font-medium text-[#14205B]">{bankAccount?.bankAccountCci}</p>
                    }
                </div>
                <div>
                    <p className="text-xs text-gray-400 h-5">Moneda</p>
                    {isFetchingBankAccount
                        ? <Skeleton variant='rectangular' height={20} width={"50%"} />
                        : <p className="font-medium text-[#14205B] rounded-lg">
                            {CURRENCY_FUNDS.filter(
                                o => o.value === String(bankAccount?.bankAccountCurrencyId)
                            )[0].label}
                        </p>
                    }
                </div>
                <div>
                    <p className="text-xs text-gray-400 h-5">RUC</p>
                    {isFetchingBankAccount
                        ? <Skeleton variant='rectangular' height={20} width={"50%"} />
                        : <p className="font-medium text-[#14205B]">{bankAccount?.bankAccountRuc}</p>
                    }
                </div>
            </div>
        </>
    )
}
