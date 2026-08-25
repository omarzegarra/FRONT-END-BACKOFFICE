import { Skeleton, TableRow } from "@mui/material";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { HEADERCOL_OTHERCONFIG_TABLE } from "../../../const/SetupFundConst";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { useSetupOtherConfigTable } from "./useSetupOtherConfigTable";
import { SetupOtherConfigRow } from "./SetupOtherConfigRow";

export const SetupOtherConfigTable = () => {
	const {
		dataTable,
		isFetchingDataTable,
		parentRef,
		virtualizer,
		setUrlSearchPagParams3,
		totalElements,
		totalPages,
		urlSearchPagParams3,
		agentColsByFund,
        isFetchingAgentColsByFund,
        validateInfoCronograma,
        isFetchingCronoConfigFund
	} = useSetupOtherConfigTable();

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
							{HEADERCOL_OTHERCONFIG_TABLE.map((col) => (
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
							const otherConfigFund = dataTable[virtualRow.index];
							
							const isValidateCrono = !isFetchingCronoConfigFund
								? validateInfoCronograma(otherConfigFund)
								: false

							return (
								<TableRow
									data-index={virtualRow.index}
									key={virtualRow.index}
									ref={virtualizer.measureElement}
									style={{
										transform: `translateY(${virtualRow.start}px)`,
										position: 'absolute',
										width: '100%',
										backgroundColor: '#FFF'
									}}>
									<div style={{ display: "table", width: "100%", tableLayout: "fixed" }}>
										<SetupOtherConfigRow
											key={virtualRow.index}
											otherConfigFund={otherConfigFund}
											isFetchingAgentColsByFund= {isFetchingAgentColsByFund}
											agentColsByFund={agentColsByFund}
											isFetchingCronoConfigFund= {isFetchingCronoConfigFund}
											isValidateCrono={isValidateCrono}
										/>

									</div>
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
						setUrlParams={setUrlSearchPagParams3}
						size={urlSearchPagParams3.size}
						lastOpntion={totalElements}
					/>
					<PaginationTable
						totalPages={totalPages}
						setUrlParams={setUrlSearchPagParams3}
						pageParams={urlSearchPagParams3.page}
					/>
				</div>
			)}
		</div>
	);
}
