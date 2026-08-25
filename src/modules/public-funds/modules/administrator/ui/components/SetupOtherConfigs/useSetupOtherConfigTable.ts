import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useGetListOtherConfigFunds } from "../../../hooks/useGetListOtherConfigFunds";
import { useEffect } from "react";
import { useGetAgentColsByFund } from "../../../hooks/useGetAgentColsByFund";
import { useGetCronogConfigByFund } from "../../../hooks/useGetCronogConfigByFund";

export const useSetupOtherConfigTable = () => {
    
    const { dataTable, isFetchingDataTable, urlSearchPagParams3, totalElements, totalPages, setUrlSearchPagParams3 } = useGetListOtherConfigFunds();
    const { agentColsByFund, isFetchingAgentColsByFund} = useGetAgentColsByFund(dataTable.map((d) => Number(d.codFondo)))
    const { cronoConfigFund, isFetchingCronoConfigFund} = useGetCronogConfigByFund(dataTable.map((d) => Number(d.codFondo)))

    const { parentRef, virtualizer } = useVirtualizedRows({
        items: dataTable,
        estimateSize: 200,
    });

    const validateInfoCronograma = (objConfig) => {

        let infoCronoObj = cronoConfigFund[Number (objConfig.codFondo)];
        if (infoCronoObj !== undefined) {
            if (infoCronoObj.nroFecCrng === 0 || infoCronoObj.nroFecCrng === -1)
                return false;
        }

        return true
    }

    return {
        parentRef,
        virtualizer,
        isFetchingDataTable,
        dataTable,
        setUrlSearchPagParams3,
        totalElements,
        totalPages,
        urlSearchPagParams3,
        agentColsByFund,
        isFetchingAgentColsByFund,
        validateInfoCronograma,
        isFetchingCronoConfigFund
    };
}