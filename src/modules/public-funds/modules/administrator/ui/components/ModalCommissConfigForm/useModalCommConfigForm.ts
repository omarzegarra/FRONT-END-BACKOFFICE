import { useForm } from "react-hook-form";
import { CommissionConfigReqSchema, commissionConfReqSchema } from "../../../schema/administrator.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { INITIAL_VALUES_COMMCONFIG } from "../../../const/SetupFundConst";
import { useSetupFundContext } from "../../../provider/SetupFundProvider";
import { useModal } from "@global/hooks/useModal";
import { useEffect, useState } from "react";
import { ICommissionResp } from "../../../interface/setup-fund.interface";
import { useGetCommConfByFund } from "../../../hooks/useGetCommConfByFund";
import { useGetF86ConfigByFund } from "../../../hooks/useGetF86ConfigByFund";
import { useSaveCommissionConfig } from "../../../hooks/useSaveCommissionConfig";
import { useUpdateCommissionConfig } from "../../../hooks/useUpdateCommConfig";
import { toast } from "react-toastify";
import { formatCommConfigSchemaToRequest } from "../../../adapter/setup-fund.adapter";

export const useModalCommConfigForm = () => {

    const { commConfigFundRequest, modalCommConfigForm } = useSetupFundContext()

    const modalMethods = useModal()
    const [objToSave, setObjToSave] = useState<ICommissionResp>();

    const { control, watch, setValue, handleSubmit, formState: { errors, isValid }, reset } = useForm<CommissionConfigReqSchema>({
        defaultValues: INITIAL_VALUES_COMMCONFIG,
        mode: "all",
        resolver: yupResolver(commissionConfReqSchema)
    })

    const watchFundCode = watch("invFundCode");

    const { isFetchingCommConfigFund, refetchGetCommConfig } = useGetCommConfByFund(watchFundCode);
    const { isFetchingF86ConfigFund, refetchGetF86Config } = useGetF86ConfigByFund(watchFundCode);
    const { saveCommConfig, isSuccessSave } = useSaveCommissionConfig();
    const { updateCommConfig, isSuccessUpdate } = useUpdateCommissionConfig();

    const onBlurFundField = async () => {
        if (!!watchFundCode) {
            const { data: commConfigFund } = await refetchGetCommConfig();

            if (commConfigFund) {
                toast.error("Ya existe configuración para el código de fondo: " + watchFundCode)
                setValue("invFundCode", "");
                setValue("invFundName", "");

            } else {
                const { data: f86ConfigFund } = await refetchGetF86Config();

                if (f86ConfigFund) {
                    setValue("invFundName", f86ConfigFund.name)
                } else {
                    toast.error("No existe fondo configurado con código: " + watchFundCode);
                    setValue("invFundCode", "");
                    setValue("invFundName", "");
                }
            }

        }
    }

    const onSubmit = (data: CommissionConfigReqSchema) => {
        let saveData = formatCommConfigSchemaToRequest(data);
        setObjToSave(saveData)
        modalMethods.openModal();
    }

    const onConfirmAction = () => {

        if (commConfigFundRequest) {
            objToSave.id = commConfigFundRequest.id
            updateCommConfig(objToSave)
        } else {
            saveCommConfig(objToSave)
        }

        modalMethods.closeModal()
    }

    const onCloseConfirm = () => {
        setObjToSave(null)
        modalMethods.closeModal()
    }

    useEffect(() => {
        if (isSuccessUpdate || isSuccessSave) {
            modalCommConfigForm.closeModal()
        }

    }, [isSuccessUpdate, isSuccessSave])

    useEffect(() => {
        if (commConfigFundRequest) {
            setValue("invFundName", commConfigFundRequest.fundName)
            setValue("invFundCode", String(commConfigFundRequest.codFon))
            setValue("factorTcBVL", String(commConfigFundRequest.factorTipoCambioBvl))
            setValue("valorTcBVL", String(commConfigFundRequest.valorFijoTipoCambioBvl))
            setValue("factorCommSAB", String(commConfigFundRequest.factorComsionSab))
            setValue("valorCommSAB", String(commConfigFundRequest.valorFijoComsionSab))
            setValue("factorEmiPoliza", String(commConfigFundRequest.factorEmisionPoliza))
            setValue("valorEmiPoliza", String(commConfigFundRequest.valorFijoEmisionPoliza))
            setValue("factorConasev", String(commConfigFundRequest.factorArancelConasev))
            setValue("valorConasev", String(commConfigFundRequest.valorFijoArancelConasev))
            setValue("factorCommBvl", String(commConfigFundRequest.factorComsionBvl))
            setValue("valorCommBvl", String(commConfigFundRequest.valorFijoComsionBvl))
            setValue("factorCavali", String(commConfigFundRequest.factorComisionCavali))
            setValue("valorCavali", String(commConfigFundRequest.valorFijoComisionCavali))
            setValue("factorFondoLiq", String(commConfigFundRequest.factorFondoLiquidacion))
            setValue("valorFondoLiq", String(commConfigFundRequest.valorFijoFondoLiquidacion))
            setValue("factorFondoGarnt", String(commConfigFundRequest.factorFondoGarantia))
            setValue("valorFondoGarnt", String(commConfigFundRequest.valorFijoFondoGarantia))
            setValue("factorIgvComm", String(commConfigFundRequest.factorIgvComisiones))
            setValue("valorIgvComm", String(commConfigFundRequest.valorFijoIgvComisiones))
        }
    }, []);

    return {
        control,
        onBlurFundField,
        errors, isValid,
        isFetchingF86ConfigFund,
        isFetchingCommConfigFund,
        handleSubmit: handleSubmit(onSubmit),
        onConfirmAction,
        onCloseConfirm,
        modalMethods,
        commConfigFundRequest
    };
}