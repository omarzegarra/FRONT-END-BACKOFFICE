"use client";

import { TableRow } from "@mui/material";
import { RowTable } from "./RowTable";
import { ModalFilter } from "../ModalFilter/ModalFilter";
import { ICustodyLetter } from "modules/values/interfaces/response/custody-letter.interface";
import { useTableMainCustodyValues } from "./useTableMainCustodyValues";
import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { RegisterLetterProvider } from "modules/values/modules/register-letters/providers/RegisterLetterProvider";
import { TABLE_COLUMNS_CUSTODY } from "../const/table-columns";
interface Props {
  dataTableCustody: ICustodyLetter[];
  hasFilterAdvanced?: boolean;
}

export const TableMainCustodyValues = ({
  dataTableCustody,
  hasFilterAdvanced = true,
}: Props) => {
  const {
    openModalFilter,
    handleCloseModalFilter,
    handleOpenModalFilter,
    toggleSelectAllRows,
    selectRow,
  } = useTableMainCustodyValues();

  const { parentRef, virtualizer } = useVirtualizedRows({
    items: dataTableCustody,
    estimateSize: 109,
  });

  return (
		<div className='p-4 lg:p-0 mt-5'>
			{openModalFilter && (
				<ModalFilter
					open={openModalFilter}
					handleClose={handleCloseModalFilter}
				/>
			)}
			<CustomTableContainer
				data={dataTableCustody}
				parentRef={parentRef}>
				<CustomTableHead>
					<TableRow style={{ display: 'flex', width: '100%' }}>
						{TABLE_COLUMNS_CUSTODY.map((col) => (
							<CustomTableCell
								key={col.key}
								align='center'
								sx={{ flex: `0 1 ${col.width}`, minWidth: 0, fontSize: '0.75rem' }}>
								{col.content
									? col.content({
											data: dataTableCustody,
											toggleSelectAllRows,
											checkedValue:
												dataTableCustody.length > 0 &&
												selectRow.length === dataTableCustody.length,
											openModal: handleOpenModalFilter,
									  })
									: col.label}
							</CustomTableCell>
						))}
					</TableRow>
				</CustomTableHead>
				<CustomTableBody virtualizer={virtualizer}>
					<RegisterLetterProvider>
						{virtualizer.getVirtualItems().map((virtualRow) => {
							const row = dataTableCustody[virtualRow.index];
							return (
								<RowTable
									key={`${virtualRow.index}-${row.letterCode}`}
									data={row}
									rowVirtualizer={virtualizer}
									virtualRow={virtualRow}
								/>
							);
						})}
					</RegisterLetterProvider>
				</CustomTableBody>
			</CustomTableContainer>
		</div>
	);
};
