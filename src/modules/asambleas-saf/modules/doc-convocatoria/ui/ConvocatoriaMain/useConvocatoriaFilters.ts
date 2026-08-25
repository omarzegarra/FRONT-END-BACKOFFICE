import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { gestionConvocatoriaReqSchema, GestionConvReqSchema } from "../../schema/convocatoria.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import dayjs, { Dayjs } from "dayjs";
import { useGetFondosOpeAlCierre } from "modules/asambleas-saf/hooks/useGetFondosOpeAlCierre";
import { useConvocatoriaContext } from "../../provider/ConvocatoriaProvider";
import { INITIAL_VALUES_PAGINATION } from "modules/asambleas-saf/modules/setup-admin/const";
import { formatConvConfigReqSchema } from "../../adapter/doc-convocatoria.adapter";
import { queryClient } from "@global/providers";
import { useGenerateDocsBaseConvMasivo } from "../../hooks/useGenerateDocsBaseConvMasivo";
import { useGetFechasAvisoConv } from "../../hooks/useGetFechasAvisoConv";
import { usePublicarEstinvMasivo } from "../../hooks/usePublicarEstinvMasivo";
import { useSendConvocatoriaMasivo } from "../../hooks/useSendConvocatoriaMasivo";
import { useEffect, useState } from "react";

export const useConvocatoriaFilters = () => {

    const { setGestionConvFiltersBody, setUrlSearchPagParams, listSelectedConvConfig, listSelectedPublicar, listSelectedSend } = useConvocatoriaContext()
    const [disabledActions, setDisabledActions] = useState(false);

    const { control, watch, setValue, formState: { errors, isValid }, handleSubmit, resetField } = useForm<GestionConvReqSchema>({
        defaultValues: { anio: dayjs().year(), fondo: '', fAvisoConv: '' },
        mode: "all",
        resolver: yupResolver(gestionConvocatoriaReqSchema)
    });

    const watchAnio = watch("anio");
    const watchFechaConv = watch("fAvisoConv");

    const { isFetchingListFondos, listFondosOpe } = useGetFondosOpeAlCierre(Number(watchAnio));
    const { listFechasAviso, isFetchingListFechasAviso } = useGetFechasAvisoConv(String(watchAnio));

    const { mutateAsync } = useGenerateDocsBaseConvMasivo();
    const { publicarEstinvAsync } = usePublicarEstinvMasivo();
    const { enviarCorreoAsync } = useSendConvocatoriaMasivo();

    useEffect(() => {
        if (watchFechaConv != '') {
            if (watchFechaConv === dayjs().format('YYYY-MM-DD')) {
                setDisabledActions(false)
            } else {
                setDisabledActions(true)
            }
        }
    }, [watchFechaConv])

    const shouldDisableDate = (date: Dayjs) => {
        return !listFechasAviso.includes(date.format("YYYY-MM-DD"))
    }

    const onSubmit = (data: GestionConvReqSchema) => {
        let filtersBodyForm = formatConvConfigReqSchema(data, 'Convocatoria');

        setGestionConvFiltersBody(filtersBodyForm)
        setUrlSearchPagParams(INITIAL_VALUES_PAGINATION)
    }

    const handleUpdateInfoTable = () => {
        queryClient.invalidateQueries({
            queryKey: ["getGestionConv"]
        });
    }

    const handleGenerateCPMasivo = () => {
        mutateAsync(listSelectedConvConfig.map(c => ({
            anioAsam: c.anio,
            codFon: c.codFon,
            nomAbrevFon: c.nomAbrevFon,
            nomFormalFondo: c.nomFormalFondo,
            fecAvisoConv: c.fecAvisoConv
        })))
    }

    const handlePublicarExtranetMasivo = () => {
        publicarEstinvAsync(listSelectedPublicar.map(c => ({
            anio: c.anio,
            codFon: c.codFon,
            nameDocInf: c.docInform,
            nameEsquela: c.esquela
        })))
    }

    const handleEnviarFirmaMasivo = () => {
        enviarCorreoAsync(listSelectedSend.map(c => ({
            anio: c.anio,
            codFon: c.codFon,
            nameEsquela: c.esquela,
            nomFormalFondo: c.nomFormalFondo
        })))
    }

    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        handleGenerateCPMasivo,
        isFetchingListFondos, listFondosOpe,
        handleUpdateInfoTable,
        handleEnviarFirmaMasivo,
        handlePublicarExtranetMasivo,
        isValid,
        listFechasAviso,
        isFetchingListFechasAviso,
        shouldDisableDate,
        listSelectedConvConfig,
        listSelectedPublicar,
        listSelectedSend,
        disabledActions
    }
}