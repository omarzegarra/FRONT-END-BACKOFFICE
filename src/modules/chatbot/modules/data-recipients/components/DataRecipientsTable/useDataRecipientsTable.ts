import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useRowSelect } from "@global/providers/RowSelectProvider";

const profiles = [
	{
		phone: "+51 999112233",
		client: "DMV Corporativo S.A.C",
		documentType: "RUC",
		documentNumber: "20112345678",
	},
	{
		phone: "+51 999112233",
		client: "DMV Corporativo S.A.C",
		documentType: "RUC",
		documentNumber: "20112345678",
	},
	{
		phone: "+51 999112233",
		client: "DMV Corporativo S.A.C",
		documentType: "RUC",
		documentNumber: "20112345678",
	},
	{
		phone: "+51 999112233",
		client: "DMV Corporativo S.A.C",
		documentType: "RUC",
		documentNumber: "20112345678",
	},
	{
		phone: "+51 999112233",
		client: "DMV Corporativo S.A.C",
		documentType: "RUC",
		documentNumber: "20112345678",
	},
];

export const useDataRecipientsTable = () => {
	const { parentRef, virtualizer } = useVirtualizedRows({
		items: profiles,
		estimateSize: 50,
		overscan: 5,
	});

	const { selectRow, toggleSelectAllRows, handleSelectRow } = useRowSelect();

	return {
		parentRef,
		virtualizer,
		dataTable: profiles,
		selectRow,
		toggleSelectAllRows,
		handleSelectRow,
	};
};
