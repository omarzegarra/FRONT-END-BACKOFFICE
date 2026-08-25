import { useForm } from "react-hook-form";
import { setupAsambleaReqSchema, SetupAsambleaReqSchema } from "../../schema/setup-asamblea.schema";
import { INITIAL_VALUES_PAGINATION, INITIAL_VALUES_SETUPASAMBLEA_FILTERS } from "../../const";
import { yupResolver } from "@hookform/resolvers/yup";
import { formatAsambFilterReqAdapter } from "../../adapter/setup-asambleas.adapter";
import { useEffect, useState } from "react";
import { IPaginationParams } from "../../interface/setup-asamblea.interface";
import { useSetupAsambleaContext } from "../../provider/SetupAsambleaProvider";
import { useExportAsambleaXls } from "../../hooks/useExportAsambleaXls";
import { useGetFondosOpeAlCierre } from "modules/asambleas-saf/hooks/useGetFondosOpeAlCierre";

export const useSetupFiltersAsamblea = () => {

    const { setAsambleaFilterBody, setUrlSearchPagParams, openModalAsambleaMasivo, openModalAsambleaForm, asambleaFilterBody } = useSetupAsambleaContext();

    const { control, watch, setValue, formState: { errors, isValid }, handleSubmit } = useForm<SetupAsambleaReqSchema>({
        defaultValues: INITIAL_VALUES_SETUPASAMBLEA_FILTERS,
        mode: "all",
        resolver: yupResolver(setupAsambleaReqSchema)
    });

    const anio = watch("anio");

    const { isFetchingListFondos, listFondosOpe } = useGetFondosOpeAlCierre(anio);
    const { downloadAsamExcel } = useExportAsambleaXls();


    useEffect(() => {
        setValue("fondo", "");
    }, [setValue, anio]);

    const onSubmit = (data: SetupAsambleaReqSchema) => {
        setAsambleaFilterBody(formatAsambFilterReqAdapter(data));
        setUrlSearchPagParams(INITIAL_VALUES_PAGINATION)
    };

    const handleExportInfo = () => {
        downloadAsamExcel(asambleaFilterBody)
    };

    return {
        control,
        listFondosOpe,
        isFetchingListFondos,
        handleSubmit: handleSubmit(onSubmit),
        openModalAsambleaMasivo,
        openModalAsambleaForm,
        errors, isValid,
        handleExportInfo
    }
}