import { useEffect, useState } from "react";
import { AccountingContext } from "../../accounting-entries/ui/modal-preview-report-accounting/types/accounting";
import { ILibroCajaBancosResponse } from "../../accounting-entries/interface/accounting-entries.interface";
import { getReportLibroCajaBancos } from "../../accounting-entries/services/libro-contable.service";

export const useLibroCajaPreviewST = (context: AccountingContext | null) => {
    const [data, setData] = useState<ILibroCajaBancosResponse[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isError, setIsError] = useState(false);

    useEffect(() => {
        if (!context) return;
        setIsLoading(true);
        setIsError(false);
        getReportLibroCajaBancos({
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