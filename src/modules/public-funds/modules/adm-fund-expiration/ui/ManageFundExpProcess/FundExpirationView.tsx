import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { IFundExpConfigDto, IFundExpConfigResponse, IFundExpInfoViewResponse } from "../../interfaces/fund-expiration.interface";
import { AddSquareIcon } from "@global/icons";
import { FundExpConfigTable } from "./FundExpConfigTable";
import { useFundExpirationContext } from "../../provider/FundExpirationProvider";
import { DISTRI_UTILIDADES_FONDOS, STATUS_FUNDEXPIRATION, TYPE_COLOCATION_FONDOS } from "modules/public-funds/const";
import { ArrowBackIcon } from "@global/icons/ArrowBackIcon";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { mapperToFundExpConfigDto } from "../../adapter/fund-expiration.adapter";
import { ModalRegisterFundExp } from "../FormFundExpiration/ModalRegisterFundExp";
import { RefreshExtornoIcon } from "@global/icons/RefreshExtornoIcon";
import { isEmptyValue } from "modules/public-funds/utils/formatUtils";
import { useGetFundProcessById } from "../../hooks/useGetFundProcessById";

interface FundExpirationInfo {
    fundExpirationInfo: IFundExpInfoViewResponse
}

export const FundExpirationView = ({fundExpirationInfo} : FundExpirationInfo) => {

    const { setFundExpInfo, modalFormFundExp } = useFundExpirationContext()
    const queryClient = useQueryClient();  
    const [fundExpConfigDto, setFundExpConfigDto] = useState<IFundExpConfigDto>()

    const { fundProcessConfig } = useGetFundProcessById(fundExpirationInfo.fundProcessId);

    const handleRefreshTable = () => {
        queryClient.invalidateQueries({
            queryKey: ["getExpirationConfigByFund"]
        })
    }

    const handleOpenFormFundExp = (itemRow: IFundExpConfigResponse) => {
        setFundExpConfigDto(mapperToFundExpConfigDto(itemRow, fundExpirationInfo))
        modalFormFundExp.openModal()
    }

    return (

        <div className='bg-white rounded-[10px] w-full mt-1 p-4'>
            <div className='flex flex-col items-center gap-4 text-blue-400'>
                <h3 className='font-medium text-xl w-full text-center'>
                    {fundExpirationInfo.fundName}
                </h3>

                <div className="rounded-2xl border border-zinc-400 border-opacity-50 w-full py-4 px-3 grid grid-cols-2 gap-x-8 gap-y-4 place-items-center">
                    <div className="grid grid-cols-[20rem,8rem] gap-x-2 items-center">
                        <span className="font-medium">Colocación:</span>
                        <span className="font-thin">
                            {!!fundExpirationInfo.placementType
                                ? TYPE_COLOCATION_FONDOS[fundExpirationInfo.placementType]
                                : ''
                            }
                        </span>
                    </div>
                    <div className="grid grid-cols-[20rem,8rem] gap-x-2">
                        <span className="font-medium">Plazo (Años):</span>
                        <span className="font-thin">{!isEmptyValue(fundExpirationInfo.term) ? fundExpirationInfo.term : '-' }</span>
                    </div>

                    <div className="grid grid-cols-[20rem,8rem] gap-x-2 items-center">
                        <span className="font-medium">Distribución de Utilidad:</span>
                        <span className="font-thin">
                            {
                                !!fundExpirationInfo.utilityDistribution
                                    ? DISTRI_UTILIDADES_FONDOS[fundExpirationInfo.utilityDistribution]
                                    : ''
                            }
                        </span>
                    </div>
                    <div className="grid grid-cols-[20rem,8rem] gap-x-2 items-center">
                        <span className="font-medium">V.C. Nominal:</span>
                        <span className="font-thin">{fundExpirationInfo.nominalQuotaValue}</span>
                    </div>

                    <div className="grid grid-cols-[20rem,8rem] gap-x-2 items-center">
                        <span className="font-medium">Tasa (TEA):</span>
                        <span className="font-thin">{!isEmptyValue(fundExpirationInfo.rate) ? fundExpirationInfo.rate + '%' : '-'}</span>
                    </div>
                    <div className="grid grid-cols-[20rem,8rem] gap-x-2 items-center">
                        <span className="font-medium">V.C. Vencimiento:</span>
                        <span className="font-thin">{!isEmptyValue(fundExpirationInfo.expirationQuote) ? fundExpirationInfo.expirationQuote : '-'}</span>
                    </div>
                    <div className="grid grid-cols-[20rem,8rem] gap-x-2 items-center">
                        <span className="font-medium">Fecha de Vencimiento:</span>
                        <span className="font-thin">{!isEmptyValue(fundExpirationInfo.expirationDate) ? fundExpirationInfo.expirationDate : '-'}</span>
                    </div>
                    <div className="grid grid-cols-[20rem,8rem] gap-x-2 items-center">
                        <span className="font-medium">Fecha de Duración Legal:</span>
                        <span className="font-thin">{fundExpirationInfo.durationDate}</span>
                    </div>
                    <div className="grid grid-cols-[20rem,8rem] gap-x-2 items-center">
                        <span className="font-medium">Fecha de Pago:</span>
                        <span className="font-thin">{!isEmptyValue(fundExpirationInfo.paymentDate) ? fundExpirationInfo.paymentDate : '-'}</span>
                    </div>
                </div>

            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr_auto] items-center gap-y-4 gap-x-6 mt-4 xl:max-w-[100%] xl:ml-auto">

                {/* Grupo 1 – Izquierda */}
                <div className="grid grid-cols-2 gap-2">
                    <CustomButton
                        variant="outline"
                        sizes="sm"
                        type="button"
                        className="h-10 gap-x-2.5"
                        onClick={() => setFundExpInfo(null)}
                    >
                        <ArrowBackIcon />
                        Regresar
                    </CustomButton>
                </div>

                {/* Spacer */}
                <div className="hidden lg:block" />

                {/* Grupo 2 – Derecha */}
                <div className="grid grid-cols-2 lg:grid-cols-2 gap-x-4 gap-y-4">
                    <CustomButton
                        variant="primary"
                        sizes="sm"
                        type="button"
                        className="h-10"
                        onClick={() => handleRefreshTable()}
                    >
                        <RefreshExtornoIcon />
                        Actualizar
                    </CustomButton>


                    <CustomButton
                        variant="success"
                        sizes="sm"
                        type="button"
                        className="h-full gap-x-2.5"
                        onClick={() => handleOpenFormFundExp(null)}
                        disabled={fundProcessConfig == null || fundProcessConfig.status !== STATUS_FUNDEXPIRATION.PRECONFIG.ID}
                    >
                        <AddSquareIcon className="text-base" />
                        Agregar
                    </CustomButton>
                </div>
            </div>

            <FundExpConfigTable fundExpInfo={fundExpirationInfo} openModalManageForm={handleOpenFormFundExp} />

            {
                modalFormFundExp.open && (
                    <ModalRegisterFundExp
                        isOpen={modalFormFundExp.open}
                        onClose={modalFormFundExp.closeModal}
                        fundExpConfig={fundExpConfigDto}
                    />
                )
            }
            
        </div>


    );
};