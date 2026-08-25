import { useForm } from "react-hook-form";
import { asambleaFormReqSchema, AsambleaFormReqSchema } from "../../schema/setup-asamblea.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { INITIAL_VALUES_ASAMBLEA_FORM } from "../../const";
import { useGetMiembrosCdv } from "../../hooks/useGetMiembrosCdv";
import { useSaveAsamblea } from "../../hooks/useSaveAsamblea";
import { IAsambleaBasicInfo } from "../../interface/setup-asamblea.interface";
import { formatAsambFormReqAdapter } from "../../adapter/setup-asambleas.adapter";
import { useEffect, useState } from "react";
import { useModal } from "@global/hooks/useModal";
import { useSetupAsambleaContext } from "../../provider/SetupAsambleaProvider";
import dayjs, { Dayjs } from "dayjs";
import { useGetDiasFeriados } from "modules/asambleas-saf/hooks/useGetDiasFeriados";
import { toast } from "react-toastify";
import { useUpdateAsamblea } from "../../hooks/useUpdateAsamblea";
import { useGetFondosOpeAlCierre } from "modules/asambleas-saf/hooks/useGetFondosOpeAlCierre";

export const useModalAsambleaForm = () => {
    const [objToSave, setObjToSave] = useState<IAsambleaBasicInfo>();
    const modalMethods = useModal()
    const { asambleaFormValue } = useSetupAsambleaContext()

    const { control, watch, setValue, handleSubmit, trigger, formState: { errors, isValid } } = useForm<AsambleaFormReqSchema>({
        defaultValues: INITIAL_VALUES_ASAMBLEA_FORM,
        mode: "all",
        resolver: yupResolver(asambleaFormReqSchema)
    })

    const watchAnio = watch("anio");
    const watchCodFon = watch("fondo");
    const watchFecAviso = watch("fechaAvisoConv");
    const watchFecha1 = watch("fechaAsamblea1");
    const watchFecha2 = watch("fechaAsamblea2");

    const { isFetchingListFondos, listFondosOpe } = useGetFondosOpeAlCierre(watchAnio);
    const { isFetchingListMiembrosCdv, listMiembrosCdv } = useGetMiembrosCdv(Number(watchCodFon));
    const { mutateAsync, isPendingSaveAsamblea } = useSaveAsamblea();
    const { updateAsambleaAsync, isPendingUpdateAsamblea } = useUpdateAsamblea();

    const { listDiasFeriados, fetchingDiasFeriados } = useGetDiasFeriados();

    const shouldDisableDate = (date: Dayjs) => {
        if (!listDiasFeriados || fetchingDiasFeriados) return false;

        return listDiasFeriados.some(blockedDate =>
            date.isSame(blockedDate, "day")
        );
    };

    const onSubmit = (data: AsambleaFormReqSchema) => {
        /***** Validacion de rango inicial de fechas asamblea respecto a fecha de aviso. ******/
        let i = 0;
        let fechaRangoInicial = dayjs(data.fechaAvisoConv)

        while (i < 5) {
            fechaRangoInicial = fechaRangoInicial.add(1, 'day')

            while ( listDiasFeriados.indexOf(fechaRangoInicial.format('YYYY-MM-DD')) !== -1 ||
             (fechaRangoInicial.day() === 0 || fechaRangoInicial.day() === 6) ) {
                fechaRangoInicial = fechaRangoInicial.add(1, 'day');
            }

            i++;
        }

        if (new Date(data.fechaAsamblea1) < new Date(fechaRangoInicial.format('YYYY-MM-DD'))) {
            toast.error("La primera convocatoria debe ser por lo menos 5 días hábiles siguientes a la fecha de aviso.")
            return false;
        }
        /*************************** FIN VALIDACION  *******************************/

        let saveData = formatAsambFormReqAdapter(data);
        setObjToSave(saveData)
        modalMethods.openModal();
    }

    const onConfirmAction = () => {

        if (!!asambleaFormValue) {
            updateAsambleaAsync(objToSave)
        } else {
            mutateAsync(objToSave)
        }
        
        modalMethods.closeModal()
    }

    const onCloseConfirm = () => {

        setObjToSave(null)
        modalMethods.closeModal()
    }

    useEffect(() => {
        if (asambleaFormValue) {
            setValue("anio", asambleaFormValue.anio)
            setValue("fondo", String(asambleaFormValue.codFon))
            setValue("fechaAvisoConv", asambleaFormValue.fechaAvisoConv)
            setValue("miembroCdv1", asambleaFormValue.miembroCdv1)
            setValue("miembroCdv2", asambleaFormValue.miembroCdv2)
            setValue("fechaAsamblea1", dayjs(asambleaFormValue.fecAsamb1).format("YYYY-MM-DD"))
            setValue("fechaAsamblea2", dayjs(asambleaFormValue.fecAsamb2).format("YYYY-MM-DD"))
            setValue("horaAsamblea1", dayjs(asambleaFormValue.fecAsamb1).format("HH:mm"))
            setValue("horaAsamblea2", dayjs(asambleaFormValue.fecAsamb2).format("HH:mm"))
            setValue("estado", asambleaFormValue.estado)
            setValue("nroConvFinal", asambleaFormValue.nroConvFinal)
        }
    }, []);

    useEffect(() => {
        const setupAsamSch = watch((value, { name }) => {
            if (name === "fechaAsamblea1") {
                trigger("fechaAsamblea2");
            }

            if (name === "fechaAvisoConv") {
                trigger("fechaAsamblea1");
            }
        });

        return () => setupAsamSch.unsubscribe();
    }, [watch, trigger]);

    return {
        control,
        isFetchingListFondos,
        listFondosOpe,
        isFetchingListMiembrosCdv, listMiembrosCdv,
        handleSubmit: handleSubmit(onSubmit),
        onConfirmAction,
        onCloseConfirm,
        modalMethods,
        asambleaFormValue,
        errors, isValid,
        shouldDisableDate
    };
}