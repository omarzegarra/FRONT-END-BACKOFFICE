import { useForm, useWatch } from "react-hook-form";
import { monitorEventReqSchema, MonitorEventReqSchema } from "../../schema/monitor-event.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { INIT_VALUES_CONV_SELECTED, INIT_VALUES_MONITOR_EVENT_FILTERS } from "../../const/monitor-event.const";
import { useEffect, useState } from "react";
import { useGetConvocatoriaAsambleas } from "modules/asambleas-saf/modules/nomina-previo/hooks/useGetConvocatoriaAsambleas";
import { useExportAttendance } from "../../hooks/useExportAttendance";
import { IConvocatoriaResponse } from "modules/asambleas-saf/modules/nomina-previo/interface/asistencia-prev.interface";
import { formatAttendanceToFilterReq } from "../../adapter/monitoring.adapter";
import { useMonitorEventContext } from "../../provider/MonitorEventProvider";
import { INITIAL_VALUES_PAGINATION } from "modules/asambleas-saf/modules/setup-admin/const";
import { useGetAsistantListOption } from "modules/asambleas-saf/modules/asistentes/hooks/useGetAsistantListOption";
import { useUpdateStatusAttendance } from "../../hooks/useUpdateStatusAttendance";
import { useCalculateQuorum } from "../../hooks/useCalculateQuorum";
import dayjs from "dayjs";
import { useCalculateCurrentQuorum } from "../../hooks/useCalculateCurrentQuorum";
import { customRound } from "modules/asambleas-saf/modules/asistentes/adapter/asistentes.adapter";
import { useInstallationReport } from "../../hooks/useInstallationReport";

export const useMonitoringEventFilters = () => {

    const [convocatoriaSelected, setConvocatoriaSelected] = useState<IConvocatoriaResponse>(INIT_VALUES_CONV_SELECTED)
    const { setAttendanceFiltersBody, setSearchTrigger, setUrlSearchPagParams, currentQuorum } = useMonitorEventContext()

    const { control, watch, setValue, formState: { errors, isValid }, handleSubmit } = useForm<MonitorEventReqSchema>({
        defaultValues: INIT_VALUES_MONITOR_EVENT_FILTERS,
        mode: "all",
        resolver: yupResolver(monitorEventReqSchema)
    });

    const watchAnio = watch("anio");
    const watchConvocationId = watch("convocatoriaId");

    const { listConvocatoriaAsamblea, isFetchingListConvAsamblea } = useGetConvocatoriaAsambleas(Number(watchAnio));
    const { asistantList, isFetchingAsistantList } = useGetAsistantListOption(watchConvocationId);
    const { listAttendanceIN, isFetchingListAttendanceIN } = useCalculateCurrentQuorum(watchConvocationId, 
        dayjs(convocatoriaSelected?.fundCloseDate).format('DD-MM-YYYY'), 
        String(convocatoriaSelected?.fundCode));

    const { exportAsistenciaAsync } = useExportAttendance();
    const { mutateAsync } = useUpdateStatusAttendance();
    const { updateRepreAsync } = useCalculateQuorum();

    const { saveInstallationAsync, downloadInstallationAsync } = useInstallationReport();

    const handleSaveInstallation = () => {
        if (watchConvocationId) saveInstallationAsync(Number(watchConvocationId));
    };

    const handleDownloadInstallation = () => {
        if (watchConvocationId) downloadInstallationAsync(Number(watchConvocationId));
    };

    const handleExportAsistencia = () => {
        exportAsistenciaAsync(Number(watchConvocationId))
    }

    const handleUpdateStatusAttendance = () => {
        mutateAsync(Number(watchConvocationId))
    }

    const handleUpdateRepresentation = () => {
        updateRepreAsync(
            {
                ...convocatoriaSelected,
                fundCloseDate: dayjs(convocatoriaSelected.fundCloseDate).format('DD-MM-YYYY')
            })
    }



    const onSelectConvocatoria = (item: IConvocatoriaResponse) => {
        if (!!item) {
            setConvocatoriaSelected(item);
        } else {
            setConvocatoriaSelected(null);
        }
    }

    const onSubmit = (data: MonitorEventReqSchema) => {
        let filtersBodyForm = formatAttendanceToFilterReq(data, convocatoriaSelected);

        setAttendanceFiltersBody(filtersBodyForm)
        setUrlSearchPagParams(INITIAL_VALUES_PAGINATION)
        setSearchTrigger(prev => prev + 1);
    }

    useEffect(() => {
        setValue("currentQuorum", customRound(currentQuorum, 4) + " %");
    }, [currentQuorum, setValue]);

    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        isFetchingListConvAsamblea, listConvocatoriaAsamblea,
        isValid,
        onSelectConvocatoria,
        handleExportAsistencia,
        asistantList, isFetchingAsistantList,
        handleUpdateStatusAttendance,
        handleUpdateRepresentation,
        isFetchingListAttendanceIN,
        handleSaveInstallation,
        handleDownloadInstallation
    }
}