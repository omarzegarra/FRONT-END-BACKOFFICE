import { useForm, useWatch } from "react-hook-form";
import { asistentesReqSchema, AsistentesReqSchema } from "../../schema/asistentes.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { INITIAL_VALUES_ASISTENTES_FILTERS } from "../../const/asistentes.const";
import { useGetConvocatoriaAsambleas } from "modules/asambleas-saf/modules/nomina-previo/hooks/useGetConvocatoriaAsambleas";
import { formatRegistranteReqSchema, formatToRegistrantFullSendEmail, formatToRegistrantSendEmail } from "../../adapter/asistentes.adapter";
import { IConvocatoriaResponse } from "modules/asambleas-saf/modules/nomina-previo/interface/asistencia-prev.interface";
import { useEffect, useState } from "react";
import { useAsambleaRegistrantesContext } from "../../provider/AsambleaRegistrantesProvider";
import { INITIAL_VALUES_PAGINATION } from "modules/asambleas-saf/modules/setup-admin/const";
import { useRegisteToWebinarMasivo } from "../../hooks/useRegisteToWebinarMasivo";
import { useQueryClient } from "@tanstack/react-query";
import { useSendEmailInvitationMasivo } from "../../hooks/useSendEmailInvitationMasivo";
import { useGetAsistantListOption } from "../../hooks/useGetAsistantListOption";

export const useAsambleaRegistrantesFilters = () => {
    const queryClient = useQueryClient();

    const { setRegistranteFiltersBody, setUrlSearchPagParams, listRegistrantesSelected, listRegEnvioSelected } = useAsambleaRegistrantesContext()
    const [convocatoriaSelected, setConvocatoriaSelected] = useState<IConvocatoriaResponse>()

    const { control, watch, setValue, formState: { errors, isValid }, handleSubmit, resetField, trigger } = useForm<AsistentesReqSchema>({
        defaultValues: INITIAL_VALUES_ASISTENTES_FILTERS,
        mode: "all",
        resolver: yupResolver(asistentesReqSchema)
    });

    const watchAnio = useWatch({
        control,
        name: "anio",
    });

    const watchConvId = watch("asambleaConvId")

    const { mutateAsync } = useRegisteToWebinarMasivo();
    const { sendEmailAsync } = useSendEmailInvitationMasivo();

    const { listConvocatoriaAsamblea, isFetchingListConvAsamblea } = useGetConvocatoriaAsambleas(watchAnio);
    const { asistantList, isFetchingAsistantList } = useGetAsistantListOption(watchConvId);

    const handleRegisterToWebinar = () => {
        mutateAsync(listRegistrantesSelected.map(a => a.registrantId));
    }

    const handleSendEmailInvitation = () => {
        sendEmailAsync(formatToRegistrantFullSendEmail(listRegEnvioSelected, Number(watchConvId)));
    }

    const onSelectConvocatoria = (item: IConvocatoriaResponse) => {
        if (!!item) {
            setConvocatoriaSelected(item);
        } else {
            setConvocatoriaSelected(null);
        }
    }

    const handleActualizarTable = () => {
        queryClient.invalidateQueries({
                queryKey: ["getRegistrantesAsamblea"]
            });
    }

    const onSubmit = (data: AsistentesReqSchema) => {
        let filtersBodyForm = formatRegistranteReqSchema(data, convocatoriaSelected);

        setRegistranteFiltersBody(filtersBodyForm)
        setUrlSearchPagParams(INITIAL_VALUES_PAGINATION)
    }

    useEffect(() => {
            if (convocatoriaSelected) {
                setValue("fechaAsamblea", convocatoriaSelected.fundCloseDate)
                trigger("fechaAsamblea")
            }
        }, [convocatoriaSelected]);

    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        isFetchingListConvAsamblea, listConvocatoriaAsamblea,
        isValid, onSelectConvocatoria, handleRegisterToWebinar, listRegistrantesSelected,
        handleActualizarTable,
        handleSendEmailInvitation, listRegEnvioSelected,
        asistantList, isFetchingAsistantList
    }
}