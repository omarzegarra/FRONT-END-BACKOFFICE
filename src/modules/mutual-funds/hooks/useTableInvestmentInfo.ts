import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";

export const useTableInvestmentInfo = ({ dataTable }) => {
    const { parentRef, virtualizer } = useVirtualizedRows({
        items: dataTable,
        estimateSize: 10,
    });

    return {
        parentRef,
        virtualizer
    };
}