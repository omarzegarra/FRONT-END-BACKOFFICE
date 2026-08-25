import { Checkbox, Tooltip } from "@mui/material";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { EyeFillIcon } from "@global/icons";
import { formatDateTimeDDMMYYYYHHmm } from "@global/utils/formatDate";
import { useApprovalModalState } from "../store/useApprovalModalState";
import { IPendingIndividualFormat } from "../interfaces/approval-management.interface";

interface Props {
  dataTable: IPendingIndividualFormat;
  isSelected: boolean;
  onToggleSelected: (id: number) => void;
}

const dash = (value: string | null | undefined) => value?.trim() || "-";

export const PendingEliminacionRows = ({ dataTable, isSelected, onToggleSelected }: Props) => {
  const openEliminacion = useApprovalModalState((state) => state.openEliminacion);

  return (
    <>
      <CustomTableCell width="60px" align="center">
        <Checkbox checked={isSelected} onChange={() => onToggleSelected(dataTable.id)} />
      </CustomTableCell>
      <CustomTableCell width="175px" align="center">{dash(dataTable.company)}</CustomTableCell>
      <CustomTableCell width="150px" align="center">{dash(dataTable.linkageType)}</CustomTableCell>
      <CustomTableCell width="150px" align="center">{dash(dataTable.documentNumber)}</CustomTableCell>
      <CustomTableCell width="200px" align="center">{dash(dataTable.name)}</CustomTableCell>
      <CustomTableCell width="150px" align="center">{dash(dataTable.relation)}</CustomTableCell>
      <CustomTableCell width="100px" align="center">{dash(dataTable.position)}</CustomTableCell>
      <CustomTableCell width="170px" align="center">{formatDateTimeDDMMYYYYHHmm(dataTable.requestDate)}</CustomTableCell>
      <CustomTableCell width="150px" align="center">{dash(dataTable.requestedBy)}</CustomTableCell>
      <CustomTableCell width="90px" align="center">
        <button
          type="button"
          onClick={() => openEliminacion(dataTable.id)}
          className="cursor-pointer text-blue-200"
        >
          <Tooltip title="Ver detalle" placement="top" arrow>
            <span>
              <EyeFillIcon />
            </span>
          </Tooltip>
        </button>
      </CustomTableCell>
    </>
  );
};
