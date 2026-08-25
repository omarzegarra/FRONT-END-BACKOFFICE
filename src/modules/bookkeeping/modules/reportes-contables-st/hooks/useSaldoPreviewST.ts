import { useEffect, useState } from "react";
import { SaldoPreviewResponse, SaldoReportType } from "../../accounting-entries/ui/modal-preview-report-accounting/hooks/useSaldoPreview";
import { AccountingContext } from "../../accounting-entries/ui/modal-preview-report-accounting/types/accounting";
import { getReportSaldoCuentaDolares2Digitos, getReportSaldoCuentasDolares10Digitos } from "../../accounting-entries/services/saldos-contables.service";

export const useSaldoPreviewST = (context: AccountingContext | null, type: SaldoReportType) => {
    const [data, setData] = useState<SaldoPreviewResponse | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isError, setIsError] = useState(false);

    useEffect(() => {
        if (!context) return;
        setIsLoading(true);
        setIsError(false);

        let request;
        switch (type) {
            case 'SALDO_2':
                request = getReportSaldoCuentaDolares2Digitos({
                    companyCode: context.companyCode,
                    periodo: context.periodo // DD/MM/YYYY directo
                });
                break;
            case 'SALDO_10':
                request = getReportSaldoCuentasDolares10Digitos({
                    companyCode: context.companyCode,
                    periodo: context.periodo // DD/MM/YYYY directo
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