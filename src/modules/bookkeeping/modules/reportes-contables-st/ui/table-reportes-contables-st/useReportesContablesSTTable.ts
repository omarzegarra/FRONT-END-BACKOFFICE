import { useState } from "react";
import { ReportKey, REPORTS_CONFIG } from "../../const";
import { ReportItem } from "../../interface/reportes-contables.interface";
import { useReportesContablesParams } from "../../store/useReportesContablesParams";

export const useReportesContablesSTTable = () => {

    const [ selectedReport, setSelectedReport ] = useState<ReportKey>('LIBRO_DIARIO');
    const context = useReportesContablesParams((state) => state.context);
    const patrimonio = useReportesContablesParams((state) => state.bodyRequest.patrimonio);

    const groupedReports = REPORTS_CONFIG.reduce<Record<string, ReportItem[]>>(
        (acc, item) => {
            acc[item.group] = acc[item.group] || [];
            acc[item.group].push(item);
            return acc;
        }, {}
    );

    return {
        groupedReports,
        selectedReport,
        setSelectedReport,
        context,
        patrimonio
    };
};