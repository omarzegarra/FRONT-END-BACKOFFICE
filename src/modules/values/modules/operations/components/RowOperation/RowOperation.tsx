import {
  ArrowDownIcon,
  DocumentTextIcon,
  MessageEditIcon,
} from "@global/icons";
import { useRowSelection } from "@global/providers/RowSelectionProvider";
import { currencyFormat } from "@global/utils/currencyFormat";
import { TableRow } from "@mui/material";
import { BoxStatusOperation } from "@ui/Atoms/BoxStatusOperation/BoxStatusOperation";
import { CustomCheckbox } from "@ui/Atoms/CustomCheckbox/CustomCheckbox";
import { ICustodyLetter } from "modules/values/interfaces/response/custody-letter.interface";
import { useEffect } from "react";
import { useRowOperation } from "./useRowOperation";
import { CollapseTableOperations } from "../CollapseTableOperations/CollapseTableOperations";
import { VirtualItem, Virtualizer } from "@tanstack/react-virtual";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { RowModals } from "../RowModals";
import { TABLE_COLUMNS_OPERATIONS } from "../../const/table-columns";

const cols = TABLE_COLUMNS_OPERATIONS;

interface Props {
  data: ICustodyLetter;
  virtualRow: VirtualItem;
  rowVirtualizer: Virtualizer<HTMLDivElement, HTMLTableRowElement>;
}

export const RowOperation = ({ data, virtualRow, rowVirtualizer }: Props) => {
  const {
    commentsStatus,
    documentViewer,
    editNumber,
    managementHistory,
    handleOpenManagementHistory,
    handleOpenEditNumber,
    handleOpenCommentsStatus,
    currentValue,
    selectedCodes,
    setSelectedCodes,
    open,
    setOpen,
    massiveIndividual,
    handleOpenMassiveIndividual,
    filePreview,
    handleOpenFilePreview,
  } = useRowOperation();

  const { handleSelectRow, selectRow } = useRowSelection();

  useEffect(() => {
    setSelectedCodes({
      companyCode: data.companyCode,
      letterCode: data.letterCode,
      userRegLetter: data.userRegLetter,
    });
  }, [data]);

  return (
    <>
      <RowModals
        data={data}
        selectedCodes={selectedCodes}
        currentValue={currentValue}
        modals={{
          commentsStatus: commentsStatus,
          documentViewer: documentViewer,
          editNumber: editNumber,
          managementHistory: managementHistory,
          massiveIndividual: massiveIndividual,
          filePreview: filePreview,
        }}
      />

			<tbody
				data-index={virtualRow.index}
				ref={rowVirtualizer.measureElement as any}
				style={{
					transform: `translateY(${virtualRow.start}px)`,
					position: 'absolute',
					width: '100%',
				}}>
      <TableRow
        className={`${selectRow.includes(data) ? 'bg-skyblue-150' : 'bg-white'}`}
        style={{ width: '100%', display: 'flex' }}
        sx={{ '& > td': { minWidth: 0, fontSize: '0.75rem' } }}
      >
        {/* filter - cols[0] = 4% */}
        <CustomTableCell align="center" sx={{ width: cols[0].width, flex: `0 1 ${cols[0].width}` }}>
          <div className="flex flex-col items-center">
            <h3>TOTAL: ({data.numberValues})</h3>
            <CustomCheckbox
              checked={selectRow.includes(data)}
              onChange={() => handleSelectRow(data)}
            />
            <button onClick={() => setOpen(!open)}>
              <ArrowDownIcon />
            </button>
          </div>
        </CustomTableCell>

        {/* cardNumber - cols[1] = 8% */}
        <CustomTableCell
          align="center"
          sx={{ width: cols[1].width, flex: `0 1 ${cols[1].width}` }}
        >
          <div
            className="flex items-center gap-1 cursor-pointer hover:bg-skyblue-150 transition-all duration-300"
            onClick={documentViewer.openModal}
          >
            <DocumentTextIcon sx={{ marginRight: "10px" }} />
            {data.letterCode}
          </div>
        </CustomTableCell>

        {/* date - cols[2] = 8% */}
        <CustomTableCell align="center" sx={{ width: cols[2].width, flex: `0 1 ${cols[2].width}` }}>
          {data.dateRegLetter}
          <br />
          {data.hourRegLetter}
        </CustomTableCell>

        {/* customer - cols[3] = 15% */}
        <CustomTableCell align="center" sx={{ width: cols[3].width, flex: `0 1 ${cols[3].width}` }}>
          {data.nameCustomer}
        </CustomTableCell>

        {/* valueNumber - cols[4] = 8% */}
        <CustomTableCell
          align="center"
          sx={{ width: cols[4].width, flex: `0 1 ${cols[4].width}` }}
          onClick={() => data.values[0].isExistUploadFile && handleOpenFilePreview(data.values[0])}
          className={`${data.values[0].isExistUploadFile ? "hover:bg-skyblue-150 cursor-pointer transition-all duration-300" : "bg-white"}`}
        >
          <DocumentTextIcon sx={{ marginRight: "10px" }} />
          {data.values[0].valueCode}
        </CustomTableCell>

        {/* valueType - cols[5] = 5% */}
        <CustomTableCell
          align="center"
          sx={{ width: cols[5].width, flex: `0 1 ${cols[5].width}` }}
          className="hover:bg-skyblue-150 cursor-pointer transition-all duration-300"
          onClick={() => handleOpenEditNumber(data.values[0])}
        >
          <div className="flex flex-col gap-y-2 items-center justify-center">
            <MessageEditIcon sx={{ color: "#292D32", fontSize: "24px" }} />
            {data.values[0].memotechnical} {data.values[0].isinValue}
          </div>
        </CustomTableCell>

        {/* type - cols[6] = 6% */}
        <CustomTableCell align="center" sx={{ width: cols[6].width, flex: `0 1 ${cols[6].width}` }}>
          <span className="underline decoration-solid">
            {data.values[0].typeDocDescription}
          </span>
        </CustomTableCell>

        {/* documentNumber - cols[7] = 8% */}
        <CustomTableCell align="center" sx={{ width: cols[7].width, flex: `0 1 ${cols[7].width}` }}>
          {data.values[0].docNumberValue}
        </CustomTableCell>

        {/* amount - cols[8] = 8% */}
        <CustomTableCell align="center" sx={{ width: cols[8].width, flex: `0 1 ${cols[8].width}` }}>
          {data.values[0].descCurrencyValue}{" "}
          {currencyFormat(data.values[0].amountValue)}
        </CustomTableCell>

        {/* obligated - cols[9] = 6% */}
        <CustomTableCell align="center" sx={{ width: cols[9].width, flex: `0 1 ${cols[9].width}` }}>
          {data.values[0].nameRequiredValue}
        </CustomTableCell>

        {/* issueDate - cols[10] = 8% */}
        <CustomTableCell align="center" sx={{ width: cols[10].width, flex: `0 1 ${cols[10].width}` }}>
          {data.values[0].dateIssueValue}
        </CustomTableCell>

        {/* dueDate - cols[11] = 8% */}
        <CustomTableCell align="center" sx={{ width: cols[11].width, flex: `0 1 ${cols[11].width}` }}>
          {data.values[0].dateExpirationValue}
        </CustomTableCell>

        {/* status - cols[12] = 6% */}
        <CustomTableCell align="center" sx={{ width: cols[12].width, flex: `0 1 ${cols[12].width}` }}>
          <div className="flex flex-col items-center justify-center gap-y-3">
            <BoxStatusOperation status={+data.values[0].codeStateValue} />
            <span style={{ fontSize: '10px' }}>
              {data.values[0].dateConf1Value} {data.values[0].hourConf1Value}
            </span>
          </div>
        </CustomTableCell>

      </TableRow>
				{open && (
					<CollapseTableOperations
						open={open}
						values={data.values.filter((_, index) => index !== 0)}
						handleEditnumber={handleOpenEditNumber}
						handleCommentsStatus={handleOpenCommentsStatus}
						handleManagementHistory={handleOpenManagementHistory}
						handleOpenMassiveIndividual={handleOpenMassiveIndividual}
						handleOpenFilePreview={handleOpenFilePreview}
						letter={data}
					/>
				)}
			</tbody>
    </>
  );
};
