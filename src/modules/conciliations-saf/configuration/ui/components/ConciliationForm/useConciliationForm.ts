import { useAuthStore } from "@global/store/auth/useAuthStore";
import { yupResolver } from "@hookform/resolvers/yup";
import { Dayjs } from "dayjs";
import { formatToConcilConfigRequest } from "modules/conciliations-saf/configuration/adapter/concil-config-adapter";
import { INITIAL_VALUES_CONCIL_CONFIG } from "modules/conciliations-saf/configuration/const";
import { useGetConcilConfiguration } from "modules/conciliations-saf/configuration/hooks/useGetConcilConfiguration";
import { useGetFechaPrevValida } from "modules/conciliations-saf/configuration/hooks/useGetFechaPrevValida";
import { useGetFechasBloqueadas } from "modules/conciliations-saf/configuration/hooks/useGetFechasBloqueadas";
import { useSaveConfigurationConcil } from "modules/conciliations-saf/configuration/hooks/useSaveConfigurationConcil";
import { concilConfigReqSchema, ConcilConfigReqSchema } from "modules/conciliations-saf/configuration/schema/conciliation-config.schema";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

export const useConciliationForm = () => {

    const user = useAuthStore((state) => state.user);

    const {
        control,
        setValue,
        handleSubmit,
        watch,
        formState: { errors, isValid },
        trigger
    } = useForm<ConcilConfigReqSchema>({
        defaultValues: INITIAL_VALUES_CONCIL_CONFIG,
        mode: "all",
        resolver: yupResolver(concilConfigReqSchema)
    });

    const concDate = watch("conciliationDate");
    const cavalDate = watch("cavaliDataDate");

    const { concilConfigInfo } = useGetConcilConfiguration();
    const { fechaPrevValida, isFetchingFechaPrevValida } = useGetFechaPrevValida({ fechaConciliacion: concDate })
    const { fechasBloqueadas, isFetchingFechasBloqueadas } = useGetFechasBloqueadas();
    const { saveConfig, isPendingSaveConfig } = useSaveConfigurationConcil()

    useEffect(() => {
        trigger("conciliationDate");
    }, [concDate, cavalDate, watch]);

    useEffect(() => {
        if (!!concilConfigInfo) {
            setValue("conciliationDate", concilConfigInfo[0].fechaConciliacion);
            setValue("cavaliDataDate", concilConfigInfo[0].fechaDatosCavali);
        }

    }, [concilConfigInfo]);

    useEffect(() => {
        if (fechaPrevValida) {
            setValue("cavaliDataDate", fechaPrevValida.prevValidDate);
        }
    }, [fechaPrevValida]);

    const onSubmit = (data: ConcilConfigReqSchema) => {
        saveConfig(formatToConcilConfigRequest(data, user));
    }

    const shouldDisableDate = (date: Dayjs) => {
        if (!fechasBloqueadas || isFetchingFechasBloqueadas) return false;

        return fechasBloqueadas.some(blockedDate =>
            date.isSame(blockedDate, "day")
        );
    };

    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        errors,
        isValid: isValid && !isFetchingFechaPrevValida && !isFetchingFechasBloqueadas,
        isFetchingFechaPrevValida,
        shouldDisableDate,
        isPendingSaveConfig
    }
}