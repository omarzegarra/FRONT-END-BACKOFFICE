import { useForm, useWatch } from "react-hook-form";
import { genCartaPoderReqSchema, GenCartaPoderReqSchema } from "../../schema/generador-cp.schema";
import { INITIAL_VALUES_GENFILTERS_CP, STATES_LOTE_CP } from "../../const/generador-cp";
import { yupResolver } from "@hookform/resolvers/yup";
import { useGetListOfficials } from "modules/asambleas-saf/modules/clientes/hooks/useGetListOfficials";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useEffect, useState } from "react";
import { useGetListParticipants } from "modules/asambleas-saf/modules/clientes/hooks/useGetListParticipants";
import { useGeneradorCPContext } from "../../provider/GenCartaPoderProvider";
import { formatGenCartaPoderReqSchema } from "../../adapter/generador-cp.adapter";
import { INITIAL_VALUES_PAGINATION } from "modules/asambleas-saf/modules/setup-admin/const";
import { useGenerateCPMasivo } from "../../hooks/useGenerateCPMasivo";
import { useGetClienteCartasPoder } from "../../hooks/useGetClienteCartasPoder";
import { useGetFondosOpeAlCierre } from "modules/asambleas-saf/hooks/useGetFondosOpeAlCierre";
import { useExportCPoderExcel } from "../../hooks/useExportCPoderExcel";
import { useQueryClient } from "@tanstack/react-query";
import { useSendToSignCPMasivo } from "../../hooks/useSentToSignCPMasivo";
import { useGetStatesCartasPoder } from "../../hooks/useGetStatesCartasPoder";
import { toast } from "react-toastify";
import { useGetLoteSignCP } from "../../hooks/useGetLoteSignCP";

export const useGeneradorCPFilters = () => {
    const { user } = useAuthStore();
    const [searchParticipant, setSearchParticipant] = useState("");
    const queryClient = useQueryClient();

    const { generadorCPFiltersBody, setGeneradorCPFiltersBody, setUrlSearchPagParams,
        listCartasPoder, listSelectedCPFirma, listCPoderTable } = useGeneradorCPContext();

    const { mutateAsync } = useGenerateCPMasivo();
    const { sendSignatureMasiveAsync } = useSendToSignCPMasivo();
    const { listStatesCartasPoder, isFetchingListStatesCP } = useGetStatesCartasPoder()

    const { control, watch, setValue, formState: { errors, isValid }, handleSubmit, resetField } = useForm<GenCartaPoderReqSchema>({
        defaultValues: INITIAL_VALUES_GENFILTERS_CP,
        mode: "all",
        resolver: yupResolver(genCartaPoderReqSchema)
    });

    const officialCode = useWatch({
        control,
        name: "funcionario",
    });
    const watchAnio = watch("anio");

    const { officialList, isFetchingOfficialList } = useGetListOfficials(user);
    const { participantList, isFetchingParticipantList } = useGetListParticipants(officialCode, searchParticipant);
    const { isFetchingListFondos, listFondosOpe } = useGetFondosOpeAlCierre(watchAnio);
    const { getLastLoteSign } = useGetLoteSignCP();

    const { exportCartaPoderAsync } = useExportCPoderExcel()

    const onSubmit = (data: GenCartaPoderReqSchema) => {
        let cpFiltersBodyForm = formatGenCartaPoderReqSchema(data)

        setGeneradorCPFiltersBody(cpFiltersBodyForm)
        setUrlSearchPagParams(INITIAL_VALUES_PAGINATION)
    }

    const handleUpdateInfoTable = () => {
        queryClient.invalidateQueries({ queryKey: ["getClientesCartaPoder"] });
    }

    const handleGenerateCPMasivo = () => {
        mutateAsync(listCartasPoder)
    }

    const handleExportCPExcel = () => {
        exportCartaPoderAsync(listCPoderTable);
    }

    const handleEnviarFirmaMasivo = async () => {
        const lastLoteSign = await getLastLoteSign(user);
        console.log("lastLoteSign", lastLoteSign)
        if (lastLoteSign.data !== null && lastLoteSign.data !== undefined) {
            if (lastLoteSign.data.estado === STATES_LOTE_CP.PENDING.ID) {
                toast.warning("Ya tienes un lote ejecutandose, revisar Consulta Lote.")
            } else {
                sendSignatureMasiveAsync(listSelectedCPFirma)
            }
        } else {
            sendSignatureMasiveAsync(listSelectedCPFirma)
        }

    }

    const handleConsultaLote = async () => {
        const lastLoteSign = await getLastLoteSign(user);

        if (lastLoteSign.data !== null && lastLoteSign.data !== undefined) {
            toast.warning(
                `Ultimo lote enviado ID: ${lastLoteSign.data.id},  
                Cartas Poder enviadas: ${lastLoteSign.data.cantCPLote}, 
                Estado: ${Object.values(STATES_LOTE_CP).find(s => s.ID === lastLoteSign.data.estado).TEXT},
                Registro: ${lastLoteSign.data.msgLote}
                        `
            );

        } else {
            toast.info("No hay ningún lote enviado")
        }
    }

    useEffect(() => {
        if (officialCode)
            resetField("cliente")

    }, [officialCode])

    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        errors,
        isValid,
        officialList, isFetchingOfficialList,
        participantList, isFetchingParticipantList,
        setSearchParticipant,
        listCartasPoder,
        listSelectedCPFirma,
        handleGenerateCPMasivo,
        isFetchingListFondos, listFondosOpe,
        handleExportCPExcel,
        listCPoderTable,
        handleUpdateInfoTable,
        handleEnviarFirmaMasivo,
        listStatesCartasPoder,
        isFetchingListStatesCP,
        handleConsultaLote
    }
}