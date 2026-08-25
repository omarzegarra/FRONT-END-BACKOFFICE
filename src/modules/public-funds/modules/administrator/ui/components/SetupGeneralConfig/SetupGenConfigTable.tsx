import { Skeleton, TableRow } from "@mui/material";
import { useSetupGenConfigTable } from "./useSetupGenConfigTable";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { HEADERCOL_GENCONFIG_TABLE } from "../../../const/SetupFundConst";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { SetupGenConfigRow } from "./SetupGenConfigRow";

export const SetupGenConfigTable = () => {
	const {
		dataTable,
		isFetchingDataTable,
		parentRef,
		virtualizer,
		setUrlSearchPagParams,
		totalElements,
		totalPages,
		urlSearchPagParams,
	} = useSetupGenConfigTable();

	return (
		<div className='space-y-5 mt-4'>
			{isFetchingDataTable ? (
				<Skeleton
					variant='rectangular'
					height={450}
				/>
			) : (
				<CustomTableContainer
					parentRef={parentRef}
					data={virtualizer.getVirtualItems()}>
					<CustomTableHead>
						<TableRow>
							{HEADERCOL_GENCONFIG_TABLE.map((col) => (
								<CustomTableCell
									align='center'
									width={col.width}
									key={col.id}>
									{col.label}
								</CustomTableCell>
							))}
						</TableRow>
					</CustomTableHead>
					
					<CustomTableBody virtualizer={virtualizer}>
						{virtualizer.getVirtualItems().map((virtualRow) => {
							const genConfigFund = dataTable[virtualRow.index];

							return (
								<TableRow
									data-index={virtualRow.index}
									key={virtualRow.index}
									ref={virtualizer.measureElement}
									style={{
										transform: `translateY(${virtualRow.start}px)`,
										position: 'absolute',
										width: '100%',
										display: "table",
          								tableLayout: "fixed",
										backgroundColor: '#FFF',
									}}>
									<SetupGenConfigRow
										key={virtualRow.index}
										generalFundConfig={genConfigFund}
									/>
								</TableRow>
							);
						})}
					</CustomTableBody>
				</CustomTableContainer>
			)}

			{isFetchingDataTable ? (
				<Skeleton
					variant='rectangular'
					width='100%'
					height={50}
				/>
			) : (
				<div className=' flex justify-between'>
					<TotalElementSelect
						totalElement={totalElements}
						setUrlParams={setUrlSearchPagParams}
						size={urlSearchPagParams.size}
						lastOpntion={totalElements}
					/>
					<PaginationTable
						totalPages={totalPages}
						setUrlParams={setUrlSearchPagParams}
						pageParams={urlSearchPagParams.page}
					/>
				</div>
			)}
		</div>
	);
}
