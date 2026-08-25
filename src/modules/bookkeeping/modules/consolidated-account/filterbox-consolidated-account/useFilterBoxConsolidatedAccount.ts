import { useLoaderStore } from "@global/store/loader/useLoader";
import { yupResolver } from "@hookform/resolvers/yup"
import { useForm } from "react-hook-form"
import { consolidatedAccountSchema, ConsolidatedAccountSchema } from "../schema/consolidated-account.schema";
import { FILTERS_CONSOLIDATED_ACCOUNT_DEFAULT } from "../const";
import { useConsolidatedAccountParams } from "../store/useConsolidatedAccountParams";
import { getCurrentPeriod } from "@global/utils/getCurrentPeriod";
import { getAsientosContablesExportUrl } from "../../accounting-entries/services/accounting-entries.service";
import { toPeriod } from "../../accounting-close/util/toPeriod";
import { getPatrimonyClosureExcel } from "../../accounting-close/services/accounting-close.service";

export const useFilterBoxConsolidatedAccount = () => {

    const { control, handleSubmit, formState: { isValid }, reset, getValues } = useForm<ConsolidatedAccountSchema>({
        resolver: yupResolver(consolidatedAccountSchema),
        defaultValues: FILTERS_CONSOLIDATED_ACCOUNT_DEFAULT
    });

    const setBodyRequest = useConsolidatedAccountParams((state) => state.setBodyRequest);
    const setUrlParams = useConsolidatedAccountParams((s) => s.setUrlParams);

    const setLoader = useLoaderStore((state) => state.setLoader);

    const bodyRequest = useConsolidatedAccountParams((state) => state.bodyRequest);

    const onSubmit = (data: ConsolidatedAccountSchema) => {
        setLoader(true);
        setBodyRequest(data);
        setUrlParams({ page: 1, size: 10 });
    }

    const handleClean = () => {
        reset();
        setBodyRequest({ company: bodyRequest.company, dateInit: getCurrentPeriod(), dateEnd: getCurrentPeriod() });
        setUrlParams({ page: 1, size: 20 });
    }

    const handleExport = async () => {
        setLoader(true);
        try {
            const { dateInit, dateEnd, company } = getValues();
            const start = toPeriod(String(dateInit)) || getCurrentPeriod();
            const end = toPeriod(String(dateEnd)) || getCurrentPeriod();
            const companyCode = Number(company);
            await getAsientosContablesExportUrl(
                { companyCode },
                start,
                end
            );
        } catch (error) {
            console.error("Error al exportar Excel:", error);
        } finally {
            setLoader(false);
        }
    };

    const handleConsolidadoExport = async () => {
        setLoader(true);
        try {
            const anio = bodyRequest?.dateInit? new Date(bodyRequest.dateInit).getFullYear() + 1: undefined;
            await getPatrimonyClosureExcel(
                anio
            );
        } catch (error) {
            console.error("Error al exportar Excel:", error);
        } finally {
            setLoader(false);
        }
    }

    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        isValid,
        handleClean,
        handleExport,
        handleConsolidadoExport
    }

}