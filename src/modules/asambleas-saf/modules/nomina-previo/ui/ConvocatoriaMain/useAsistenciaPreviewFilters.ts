import { useForm, useWatch } from "react-hook-form";
import { asistenciaPreviewReqSchema, AsistenciaPreviewReqSchema } from "../../schema/asistencia-preview.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useAsistenciaPreviewContext } from "../../provider/AsistenciaPreviewProvider";
import { INITIAL_VALUES_ASISTENCIA_PREVIEW } from "../../const/asistencia-preview.const";
import { formatAsistenciaPrevReqSchema, formatListAsistSaveReq } from "../../adapter/asistencia-preview.adapter";
import { INITIAL_VALUES_PAGINATION } from "modules/asambleas-saf/modules/setup-admin/const";
import { useSaveAsistenciaMasivo } from "../../hooks/useSaveAsitenciaMasivo";
import { useGetConvocatoriaAsambleas } from "../../hooks/useGetConvocatoriaAsambleas";
import { useEffect, useState } from "react";
import { IConvocatoriaResponse } from "../../interface/asistencia-prev.interface";
import { useExportExcelPrevNomina } from "../../hooks/useExportExcelPrevNomina";

export const useAsistenciaPreviewFilters = () => {

    const { setAsistenciaPrevFiltersBody, setUrlSearchPagParams, listAsistentePrevSelected } = useAsistenciaPreviewContext()
    const [convocatoriaSelected, setConvocatoriaSelected] = useState<IConvocatoriaResponse>()

    const { control, watch, setValue, formState: { errors, isValid }, handleSubmit, trigger } = useForm<AsistenciaPreviewReqSchema>({
        defaultValues: INITIAL_VALUES_ASISTENCIA_PREVIEW,
        mode: "all",
        resolver: yupResolver(asistenciaPreviewReqSchema)
    });

    const watchAnio = useWatch({
        control,
        name: "anio",
    });

    const { mutateAsync } = useSaveAsistenciaMasivo();
        const { exportPrevNominaAsync } = useExportExcelPrevNomina();

    const { listConvocatoriaAsamblea, isFetchingListConvAsamblea } = useGetConvocatoriaAsambleas(watchAnio);

    const handleRegistrarAsistencia = () => {
        mutateAsync(formatListAsistSaveReq(listAsistentePrevSelected, convocatoriaSelected.idConvocation))
    }

    const handleExportExcelPrevAsistencia = () => {
        exportPrevNominaAsync()
    }

    const onSelectConvocatoria = (item: IConvocatoriaResponse) => {
        if (!!item) {
            setConvocatoriaSelected(item);
        } else {
            setConvocatoriaSelected(null);
        }
    }

    const onSubmit = (data: AsistenciaPreviewReqSchema) => {
        let filtersBodyForm = formatAsistenciaPrevReqSchema(data, convocatoriaSelected);

        setAsistenciaPrevFiltersBody(filtersBodyForm)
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
        isValid,
        onSelectConvocatoria,
        handleRegistrarAsistencia,
        handleExportExcelPrevAsistencia
    }
}