import { yupResolver } from "@hookform/resolvers/yup";
import { usePatrimonios } from "modules/bookkeeping/modules/dinamica-contable/hooks/usePatrimonios";
import { useForm } from "react-hook-form";
import { reportesContablesSchema, ReportesContablesSchema } from "../../schema/reportes-contables.schema";
import { FILTERS_REPORTES_CONTABLES_DEFAULT } from "../../const";
import { useReportesContablesParams } from "../../store/useReportesContablesParams";
import { AccountingContext } from "modules/bookkeeping/modules/accounting-entries/ui/modal-preview-report-accounting/types/accounting";

export const useFilterBoxReportesContablesST = () => {

    const { control, handleSubmit } = useForm<ReportesContablesSchema>({
        resolver: yupResolver(reportesContablesSchema),
        defaultValues: { ...FILTERS_REPORTES_CONTABLES_DEFAULT }
    });

    const applyFilters = useReportesContablesParams((state) => state.applyFilters);

    const {
        patrimonioList,
        filteredPatrimonio,
        searchPatrimonio,
        handleSearchPatrimonio,
        isFetchingPatrimonios,
        rawPatrimonios
    } = usePatrimonios();

    const onSubmit = (data: ReportesContablesSchema) => {
        const found = rawPatrimonios.find(p => String(p.schema) === data.patrimonio);
         const periodoFormatted = data.periodo? data.periodo.slice(8, 10) + '/' + data.periodo.slice(5, 7) + '/' + data.periodo.slice(0, 4): "";
        const context: AccountingContext | null = found?
            {
                companyName: found.nombre,
                companyCode: Number(found.codigo),
                periodo: periodoFormatted
            }: null;
            applyFilters(data, context);
    };

    return {
        handleSubmit: handleSubmit(onSubmit),
        control,

        searchPatrimonio,
        filteredPatrimonio,
        handleSearchPatrimonio,
        isFetchingPatrimonios,
        patrimonioList
    }
}