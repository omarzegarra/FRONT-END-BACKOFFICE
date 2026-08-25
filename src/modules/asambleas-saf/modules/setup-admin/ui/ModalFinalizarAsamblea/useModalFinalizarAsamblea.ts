import { useForm } from "react-hook-form";
import { asambleaFormReqSchema, AsambleaFormReqSchema, finalAsambleaReqSchema, FinalAsambleaReqSchema } from "../../schema/setup-asamblea.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { ASAMBLEA_STATES, INITIAL_VALUES_ASAMBLEA_FORM } from "../../const";
import { useGetMiembrosCdv } from "../../hooks/useGetMiembrosCdv";
import { useSaveAsamblea } from "../../hooks/useSaveAsamblea";
import { IAsambleaBasicInfo } from "../../interface/setup-asamblea.interface";
import { formatAsambFormReqAdapter, formatToAsambFinal } from "../../adapter/setup-asambleas.adapter";
import { useEffect, useState } from "react";
import { useModal } from "@global/hooks/useModal";
import { useSetupAsambleaContext } from "../../provider/SetupAsambleaProvider";
import dayjs, { Dayjs } from "dayjs";
import { useGetDiasFeriados } from "modules/asambleas-saf/hooks/useGetDiasFeriados";
import { toast } from "react-toastify";
import { useUpdateAsamblea } from "../../hooks/useUpdateAsamblea";
import { useFinalizarAsamblea } from "../../hooks/useFinalizarAsamblea";

export const useModalFinalAsambleaForm = () => {
    const [objToSave, setObjToSave] = useState<FinalAsambleaReqSchema>();
    const modalMethods = useModal()
    const { asambleaFinalFormValue } = useSetupAsambleaContext()

    const { control, watch, setValue, handleSubmit, formState: { errors, isValid } } = useForm<FinalAsambleaReqSchema>({
        defaultValues: { nroConvFinal: "", nomFon: ""},
        mode: "all",
        resolver: yupResolver(finalAsambleaReqSchema)
    })

    const {mutateAsync} = useFinalizarAsamblea();

    const onSubmit = (data: FinalAsambleaReqSchema) => {
        setObjToSave(data);
        modalMethods.openModal()
    }

    const onConfirmAction = () => {
        const dataToSave = formatToAsambFinal(asambleaFinalFormValue, objToSave);
        dataToSave.estado = ASAMBLEA_STATES.FINALIZADA.ID
        mutateAsync(dataToSave)
    }

    const onCloseConfirm = () => {
        modalMethods.closeModal()
    }

    useEffect(() => {
        setValue("nomFon", asambleaFinalFormValue.nomFon)
    }, [])


    return {
        control,
        errors,
        isValid,
        onCloseConfirm,
        onConfirmAction,
        modalMethods,
        asambleaFinalFormValue,
        handleSubmit: handleSubmit(onSubmit)
    };
}