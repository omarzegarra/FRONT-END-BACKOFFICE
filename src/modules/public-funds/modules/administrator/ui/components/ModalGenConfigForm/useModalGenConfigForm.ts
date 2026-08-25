import { useForm } from "react-hook-form";
import { generalConfigReqSchema, GeneralConfigReqSchema } from "../../../schema/administrator.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { CURRENCIES, INITIAL_VALUES_GENCONFIG, PAYMENT_FREQUENCY } from "../../../const/SetupFundConst";
import { useEffect, useState } from "react";
import { useGetGenConfByFund } from "../../../hooks/useGetGenConfByFund";
import { useGetF86ConfigByFund } from "../../../hooks/useGetF86ConfigByFund";
import { toast } from "react-toastify";
import { useSaveGeneralConfig } from "../../../hooks/useSaveGeneralConfig";
import { formatGenConfigSchemaToRequest } from "../../../adapter/setup-fund.adapter";
import { useSetupFundContext } from "../../../provider/SetupFundProvider";
import { useUpdateGeneralConfig } from "../../../hooks/useUpdateGeneralConfig";
import { useModal } from "@global/hooks/useModal";
import { IGeneralConfigResp } from "../../../interface/setup-fund.interface";


export const useModalGenConfigForm = () => {

    const { genConfigFundRequest, modalGenConfigForm } = useSetupFundContext()

    const [currency, setCurrency] = useState(CURRENCIES.SOLES.ID);
    const [payFreq, setPayFreq] = useState(PAYMENT_FREQUENCY.MENSUAL.ID);
    const modalMethods = useModal()
    const [objToSave, setObjToSave] = useState<IGeneralConfigResp>();

    const { control, watch, setValue, handleSubmit, trigger, formState: { errors, isValid } } = useForm<GeneralConfigReqSchema>({
        defaultValues: INITIAL_VALUES_GENCONFIG,
        mode: "all",
        resolver: yupResolver(generalConfigReqSchema)
    })

    const watchFundCode = watch("invFundCode");

    const { isFetchingGenConfigFund, refetchGetGenConfig } = useGetGenConfByFund(watchFundCode);
    const { isFetchingF86ConfigFund, refetchGetF86Config } = useGetF86ConfigByFund(watchFundCode);
    const { saveGenConfig, isSuccessSave } = useSaveGeneralConfig();
    const { updateGenConfig, isSuccessUpdate } = useUpdateGeneralConfig();

    const onBlurFundField = async () => {
        if (!!watchFundCode) {
            const { data: genConfigFund } = await refetchGetGenConfig();

            if (genConfigFund) {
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

    const onSubmit = (data: GeneralConfigReqSchema) => {
        let saveData = formatGenConfigSchemaToRequest(data, currency, payFreq);
        console.log("onSubmit", saveData);

        setObjToSave(saveData)

        modalMethods.openModal();
    }

    const onConfirmAction = () => {

        if (genConfigFundRequest) {
            objToSave.id = genConfigFundRequest.id
            updateGenConfig(objToSave)
        } else {
            saveGenConfig(objToSave)
        }

        modalMethods.closeModal()
    }

    const onCloseConfirm = () => {
        setObjToSave(null)
        modalMethods.closeModal()
    }

    useEffect(() => {
        const subscription = watch((value, { name }) => {
            if (name === "iniPreopeDate") {
                trigger("iniOpeDate"); // 👈 forza revalidar el otro campo
            }
        });
        return () => subscription.unsubscribe();
    }, [watch, trigger]);

    useEffect(() => {
        if (isSuccessUpdate || isSuccessSave) {
            modalGenConfigForm.closeModal()
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isSuccessUpdate, isSuccessSave])

    useEffect(() => {
        if (genConfigFundRequest) {
            console.log(genConfigFundRequest)
            setValue("invFundName", genConfigFundRequest.fundName)
            setValue("invFundCode", String(genConfigFundRequest.codFon))
            setValue("periodStay", String(genConfigFundRequest.plazo))
            setPayFreq(genConfigFundRequest.utilidad)
            setValue("teaPreOpe", String(genConfigFundRequest.teaIni))
            setValue("teaOpe", String(genConfigFundRequest.teaOpe))
            setValue("minQuotes", String(genConfigFundRequest.cuotasMinimas))
            setValue("iniPreopeDate", genConfigFundRequest.fechaIniPreoperativa)
            setValue("iniOpeDate", genConfigFundRequest.fechaFinPreoperativa)
            setValue("limitSimDate", genConfigFundRequest.fechaFinOperativa)
            setCurrency(String(genConfigFundRequest.moneda))
        }
    }, []);

    return {
        control,
        currency,
        setCurrency,
        payFreq,
        setPayFreq,
        onBlurFundField,
        isFetchingF86ConfigFund,
        isFetchingGenConfigFund,
        handleSubmit: handleSubmit(onSubmit),
        errors,
        isValid,
        genConfigFundRequest,
        modalMethods,
        onCloseConfirm,
        onConfirmAction
    };
}