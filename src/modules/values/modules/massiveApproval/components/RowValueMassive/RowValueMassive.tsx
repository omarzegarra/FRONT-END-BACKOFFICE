import { currencyFormat } from "@global/utils/currencyFormat";
import { TableRow } from "@mui/material";
import { BoxStatusOperation } from "@ui/Atoms/BoxStatusOperation/BoxStatusOperation";
import { CustomCheckbox } from "@ui/Atoms/CustomCheckbox/CustomCheckbox";
import { IValuesCustodyLetter } from "modules/values/interfaces/response/custody-letter.interface";
import { useRowSelect } from "@global/providers/RowSelectProvider";
import { VirtualItem, Virtualizer } from "@tanstack/react-virtual";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { TABLE_COLUMNS_MASSIVE } from "../../const/table-columns-massive";

interface RowValueMassiveProps {
  data: IValuesCustodyLetter;
  virtualizer: Virtualizer<HTMLDivElement, HTMLTableRowElement>;
  virtualRow: VirtualItem;
}

export const RowValueMassive = ({
  data,
  virtualRow,
  virtualizer,
}: RowValueMassiveProps) => {
  const { handleSelectRow, selectRow } = useRowSelect();

  return (
    <TableRow
      data-index={virtualRow.index}
      className={`${selectRow.includes(data) ? "bg-skyblue-150" : "bg-white"}`}
      ref={virtualizer.measureElement}
      style={{
        transform: `translateY(${virtualRow.start}px)`,
        position: "absolute",
        width: "100%",
        display: "flex",
      }}
    >
      <CustomTableCell sx={{ width: TABLE_COLUMNS_MASSIVE[0].width, flex: `0 1 ${TABLE_COLUMNS_MASSIVE[0].width}` }} align="center">
        <CustomCheckbox
          checked={selectRow.includes(data)}
          onChange={() => handleSelectRow(data)}
          disabled={['2', '3'].includes(data.codeStateValue ?? '')}
        />
      </CustomTableCell>
      <CustomTableCell sx={{ width: TABLE_COLUMNS_MASSIVE[1].width, flex: `0 1 ${TABLE_COLUMNS_MASSIVE[1].width}` }} align="center">{data.valueCode}</CustomTableCell>
      <CustomTableCell sx={{ width: TABLE_COLUMNS_MASSIVE[2].width, flex: `0 1 ${TABLE_COLUMNS_MASSIVE[2].width}` }} align="center">
        {data.memotechnical} {data.isinValue}
      </CustomTableCell>
      <CustomTableCell sx={{ width: TABLE_COLUMNS_MASSIVE[3].width, flex: `0 1 ${TABLE_COLUMNS_MASSIVE[3].width}` }} align="center">
        <span className="underline decoration-solid">
          {data.typeDocDescription}
        </span>
      </CustomTableCell>
      <CustomTableCell sx={{ width: TABLE_COLUMNS_MASSIVE[4].width, flex: `0 1 ${TABLE_COLUMNS_MASSIVE[4].width}` }} align="center">{data.docNumberValue}</CustomTableCell>
      <CustomTableCell sx={{ width: TABLE_COLUMNS_MASSIVE[5].width, flex: `0 1 ${TABLE_COLUMNS_MASSIVE[5].width}` }} align="center">
        {data.descCurrencyValue} {currencyFormat(data.amountValue)}
      </CustomTableCell>
      <CustomTableCell sx={{ width: TABLE_COLUMNS_MASSIVE[6].width, flex: `0 1 ${TABLE_COLUMNS_MASSIVE[6].width}` }} align="center">{data.nameRequiredValue}</CustomTableCell>
      <CustomTableCell sx={{ width: TABLE_COLUMNS_MASSIVE[7].width, flex: `0 1 ${TABLE_COLUMNS_MASSIVE[7].width}` }} align="center">{data.dateIssueValue}</CustomTableCell>
      <CustomTableCell sx={{ width: TABLE_COLUMNS_MASSIVE[8].width, flex: `0 1 ${TABLE_COLUMNS_MASSIVE[8].width}` }} align="center">{data.dateExpirationValue}</CustomTableCell>
      <CustomTableCell sx={{ width: TABLE_COLUMNS_MASSIVE[9].width, flex: `0 1 ${TABLE_COLUMNS_MASSIVE[9].width}` }} align="center">{data.codeTransferValue}</CustomTableCell>
      <CustomTableCell sx={{ width: TABLE_COLUMNS_MASSIVE[10].width, flex: `0 1 ${TABLE_COLUMNS_MASSIVE[10].width}` }} align="center">{data.codeRegister}</CustomTableCell>
      <CustomTableCell sx={{ width: TABLE_COLUMNS_MASSIVE[11].width, flex: `0 1 ${TABLE_COLUMNS_MASSIVE[11].width}` }} align="center">
        <div className="flex flex-col items-center justify-center gap-y-3">
          <BoxStatusOperation status={+data.codeStateValue} />
        </div>
      </CustomTableCell>
    </TableRow>
  );
};
