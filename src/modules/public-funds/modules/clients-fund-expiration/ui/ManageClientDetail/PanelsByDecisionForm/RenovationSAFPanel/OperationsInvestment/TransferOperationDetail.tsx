import { Skeleton } from "@mui/material"
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput"
import { Control } from "react-hook-form"
import { RenovationSafFormSchema } from "modules/public-funds/modules/clients-fund-expiration/schema/client-fundexp.schema"
import { IFundExpAccountsResponse, IOptionsCommercialResponse } from "modules/public-funds/modules/adm-fund-expiration/interfaces/fund-expiration.interface"
import { formatToSelectOptionsProcess } from "modules/public-funds/modules/clients-fund-expiration/adapter/client-fundexp.adapter"
import { useClientFundExpContext } from "modules/public-funds/modules/clients-fund-expiration/provider/ClientFundExpProvider"
import { CustomInput } from "modules/public-funds/modules/simulator/atoms/CustomInput"
import { formatNumberSigns } from "modules/public-funds/modules/simulator/utils/formatUtils"
import { ITotalValidationErrors } from "modules/public-funds/modules/clients-fund-expiration/interfaces/client-fundexp.interface"
import { formatDateString } from "modules/public-funds/utils/formatUtils"

interface IProps {
    control: Control<RenovationSafFormSchema>
    index: number
    bursatilOptions: IOptionsCommercialResponse[]
    showAmountInput: boolean
    //handleOnBlurAmount: () => void,
    handleOnChange: (data: string) => string,
    handleOnOptionSelected: (data: any) => void,
    isFetchingBankAccount: boolean
    bankAccount: IFundExpAccountsResponse,
    validationsErrorsAmount: ITotalValidationErrors
    viewMode?: boolean
}

export const TransferOperationDetail = ({
    control,
    index,
    bursatilOptions,
    showAmountInput,
    //handleOnBlurAmount,
    handleOnOptionSelected,
    bankAccount,
    isFetchingBankAccount,
    validationsErrorsAmount,
    viewMode = false,
    handleOnChange
}: IProps) => {

    const { selectedClientFundExp, currentFundProcess } = useClientFundExpContext()
    return (
        <>
            <div className={`grid gap-y-[15px] gap-x-5 mt-2 ${showAmountInput ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'}`}>
                <CustomSearchInput
                    control={control}
                    name={`operations.${index}.operationOption`}
                    label='Fondo'
                    width='100%'
                    options={formatToSelectOptionsProcess(bursatilOptions)}
                    variant="secondary"
                    classNameContainer={viewMode ? "[&_.MuiInputBase-root]:bg-[#F3F4F6]" : "[&_.MuiInputBase-root]:bg-[#FFFFFF]"}
                    disabled={viewMode}
                    onOptionSelect={handleOnOptionSelected}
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
                        onChange={handleOnChange}
                        hasValidation={validationsErrorsAmount?.validations.some(v => v.isValidAmount === false)}
                        errorMessage={validationsErrorsAmount?.validations.some(v => v.isValidAmount === false) 
                            ? validationsErrorsAmount?.validations.find(v => v.isValidAmount === false).errorMesage 
                            : ""}
                    />
                }
            </div>

            <div className="grid grid-cols-1">
                <div>
                    <p className="text-xs text-gray-400 h-5">Nombre de Titular</p>
                    {isFetchingBankAccount
                        ? <Skeleton variant='rectangular' height={20} width={"50%"} />
                        : <p className="font-medium text-[#14205B]">
                            {!!bankAccount ? bankAccount.accountHolderName : ""}
                        </p>
                    }
                </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
                <div>
                    <p className="text-xs text-gray-400 h-5">CCI</p>
                    {isFetchingBankAccount
                        ? <Skeleton variant='rectangular' height={20} width={"50%"} />
                        : <p className="font-medium text-[#14205B]">{bankAccount?.cci}</p>
                    }
                </div>
                <div>
                    <p className="text-xs text-gray-400 h-5">Número de Cuenta Bancaria</p>
                    {isFetchingBankAccount
                        ? <Skeleton variant='rectangular' height={20} width={"50%"} />
                        : <p className="font-medium text-[#14205B]">{bankAccount?.accountNumber}</p>
                    }
                </div>
                <div>
                    <p className="text-xs text-gray-400 h-5">Código SAB</p>
                    {isFetchingBankAccount
                        ? <Skeleton variant='rectangular' height={20} width={"50%"} />
                        : <p className="font-medium text-[#14205B]">{selectedClientFundExp.clientSabCode}</p>
                    }
                </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
                <div>
                    <p className="text-xs text-gray-400 h-5">Nombre Cliente</p>
                    {isFetchingBankAccount
                        ? <Skeleton variant='rectangular' height={20} width={"50%"} />
                        : <p className="font-medium text-[#14205B]">{selectedClientFundExp.clientName}</p>
                    }
                </div>
                <div>
                    <p className="text-xs text-gray-400 h-5">Fecha de Inversión</p>
                    {isFetchingBankAccount
                        ? <Skeleton variant='rectangular' height={20} width={"50%"} />
                        : <p className="font-medium text-[#14205B]">
                            {formatDateString(currentFundProcess.investmentDate)}
                        </p>
                    }
                </div>
            </div>
        </>
    )
}
