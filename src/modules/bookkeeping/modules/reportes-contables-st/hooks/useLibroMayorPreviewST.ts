import { useEffect, useState } from "react";
import { ILibroMayorResponse } from "../../accounting-entries/interface/accounting-entries.interface";
import { AccountingContext } from "../../accounting-entries/ui/modal-preview-report-accounting/types/accounting";
import { getReportLibroMayorCuentaMonedaNacional } from "../../accounting-entries/services/libro-contable.service";

export const useLibroMayorPreviewST = (context: AccountingContext | null) => {
    const [data, setData] = useState<ILibroMayorResponse[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isError, setIsError] = useState(false);

    useEffect(() => {
        if (!context) return;
        setIsLoading(true);
        setIsError(false);
        getReportLibroMayorCuentaMonedaNacional({
            companyCode: context.companyCode,
            periodo: context.periodo, // DD/MM/YYYY directo
            page: 0,
            size: 1000
        })
        .then(res => setData(res.data))
        .catch(() => setIsError(true))
        .finally(() => setIsLoading(false));
    }, [context]);

    return { data, isLoading, isError };
};