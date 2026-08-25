import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { formatDateTimeDDMMYYYYHHmm } from "@global/utils/formatDate";
import { useApprovalModalState } from "../store/useApprovalModalState";
import { IPendingLoteFormat } from "../interfaces/approval-management.interface";

interface Props {
  dataTable: IPendingLoteFormat;
}

const dash = (value: string | null | undefined) => value?.trim() || "-";

export const PendingLotesRows = ({ dataTable }: Props) => {
  const openLote = useApprovalModalState((state) => state.openLote);

  return (
    <>
      <CustomTableCell width="220px" align="center">{dash(dataTable.fileName)}</CustomTableCell>
      <CustomTableCell width="150px" align="center">{dash(dataTable.requestedBy)}</CustomTableCell>
      <CustomTableCell width="170px" align="center">{formatDateTimeDDMMYYYYHHmm(dataTable.requestDate)}</CustomTableCell>
      <CustomTableCell width="120px" align="center">{dataTable.totalRows ?? 0}</CustomTableCell>
      <CustomTableCell width="120px" align="center">
        <span className="px-3 py-1 rounded-md text-sm font-medium text-amber-600 inline-block bg-amber-100">
          {dataTable.pending ?? 0}
        </span>
      </CustomTableCell>
      <CustomTableCell width="100px" align="center">
        <CustomButton sizes="sm" variant="outline" onClick={() => openLote(dataTable.id)}>
          Ver
        </CustomButton>
      </CustomTableCell>
    </>
  );
};
