import { useEffect, useState } from "react";
import { BalancePreviewResponse, BalanceReportType } from "../../accounting-entries/ui/modal-preview-report-accounting/BalanceTable";
import { AccountingContext } from "../../accounting-entries/ui/modal-preview-report-accounting/types/accounting";
import { getReportBalanceComprobacion2Digitos, getReportBalanceComprobacionConsolidado, getReporteBalanceEEFF } from "../../accounting-entries/services/balances-contables.service";

export const useBalancePreviewST = (context: AccountingContext | null, type: BalanceReportType) => {
    const [data, setData] = useState<BalancePreviewResponse | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isError, setIsError] = useState(false);

    useEffect(() => {
        if (!context) return;
        setIsLoading(true);
        setIsError(false);

        // BAL_COMP_10 y BAL_ANALITICO_10 esperan MM/YYYY → extraer de DD/MM/YYYY
        const periodoMMYYYY = context.periodo.split('/').slice(1).join('/'); // "08/2026"

        let request;
        switch (type) {
            case 'BAL_COMP_2':
                request = getReportBalanceComprobacion2Digitos({
                    companyCode: context.companyCode,
                    periodo: context.periodo // DD/MM/YYYY directo
                });
                break;
            case 'BAL_COMP_10':
                request = getReportBalanceComprobacionConsolidado({
                    companyCode: context.companyCode,
                    periodo: periodoMMYYYY // MM/YYYY
                });
                break;
            case 'BAL_ANALITICO_10':
                request = getReporteBalanceEEFF({
                    companyCode: context.companyCode,
                    periodo: periodoMMYYYY // MM/YYYY
                });
                break;
            default:
                setIsError(true);
                setIsLoading(false);
                return;
        }

        request
            .then(res => setData(res.data))
            .catch(() => setIsError(true))
            .finally(() => setIsLoading(false));
    }, [context, type]);

    return { data, isLoading, isError };
};