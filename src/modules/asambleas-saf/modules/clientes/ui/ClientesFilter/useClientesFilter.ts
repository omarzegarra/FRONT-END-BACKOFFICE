import { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { clientesFilterSchema, ClientesFilterSchema } from "../../schema/clientes.schema";
import { DEFAULT_CLIENTES_FILTER } from "../../const/client-config";
import { useGetListParticipants } from "../../hooks/useGetListParticipants";
import { INITIAL_VALUES_URL, useFilterParamsClient } from "../../store/useFilterParamsClient";
import { formatSchemaToFilterBody } from "../../adapter/clientes.adapter";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useGetListOfficials } from "../../hooks/useGetListOfficials";
import { IGetListOfficialsResponse } from "../../interface/clients.interface";
import { queryClient } from "@global/providers";


export const useClientesFilter = () => {
    const { user } = useAuthStore();
    const [search, setSearch] = useState("");
    const [selectedOfficial, setSelectedOfficial] = useState<IGetListOfficialsResponse>(null);

    const { control, handleSubmit, formState: { isValid }, watch, resetField } = useForm<ClientesFilterSchema>({
        defaultValues: DEFAULT_CLIENTES_FILTER,
        mode: "all",
        resolver: yupResolver(clientesFilterSchema),
    });

    const officialCode = useWatch({
        control,
        name: "officialCode",
    });

    const { officialList, isFetchingOfficialList } = useGetListOfficials(user);
    const { participantList, isFetchingParticipantList } = useGetListParticipants(officialCode, search);

    const setBodyRequest = useFilterParamsClient((state) => state.setBodyRequest);
    const setUrlParams = useFilterParamsClient((state) => state.setUrlParams);

    const onSelectOfficial = (officialSelected: IGetListOfficialsResponse) => {
        if (!!officialSelected) {
            setSelectedOfficial(officialSelected);
        } else {
            setSelectedOfficial(null);
        }

    }

    const onSubmit = (data: ClientesFilterSchema) => {
        const formatData = formatSchemaToFilterBody(data);
        setBodyRequest(formatData);
        setUrlParams(INITIAL_VALUES_URL);
    };

    const handleActualizar = () => {
        queryClient.invalidateQueries({ queryKey: ["getClientesCartaPoderList"] });
    }

    useEffect(() => {
        if (officialCode)
            resetField("clientCode")

    }, [officialCode])

    return {
        control,
        setSearch,
        isValid,
        participantList,
        isFetchingParticipantList,
        officialList,
        isFetchingOfficialList,
        handleSubmit: handleSubmit(onSubmit),
        onSelectOfficial,
        selectedOfficial,
        handleActualizar
    };
};
