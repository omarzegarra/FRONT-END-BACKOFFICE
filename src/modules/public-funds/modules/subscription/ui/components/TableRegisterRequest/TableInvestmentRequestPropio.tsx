import { Skeleton, TableRow } from "@mui/material";
import { useTableInvestmentRequestPropio } from "./useTableInvestmentRequestPropio";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { RowInvestmentRequestPropio } from "./RowInvestmentRequestPropio";
import { PLACEMENT_TYPE, TABLE_SUBSCRIPTION_COLUMNS_PROPIO, TABLE_SUBSCRIPTION_COLUMNS_TERCERO } from "modules/public-funds/const";
import { useSubscriptionContext } from "../../../provider/SubscriptionFundProvider";


export const TableInvestmentRequestPropio = () => {
  const {
		dataTable,
		isFetchingDataTable,
		parentRef,
		virtualizer,
		setUrlParams,
		totalElements,
		totalPages,
		urlParams,
	} = useTableInvestmentRequestPropio();
	const { placementType } = useSubscriptionContext();

	return (
		<div className='space-y-5'>
			{(isFetchingDataTable || !placementType) ? (
				<Skeleton
					variant='rectangular'
					height={450}
				/>
			) : (
				<CustomTableContainer
					classNameTable="overflow-hidden rounded-2xl"
					parentRef={parentRef}
					data={virtualizer.getVirtualItems()}>
					<CustomTableHead>
						<TableRow>
							{(placementType == PLACEMENT_TYPE.propio ? TABLE_SUBSCRIPTION_COLUMNS_PROPIO : TABLE_SUBSCRIPTION_COLUMNS_TERCERO)
								.map((col) => (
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
							const investmentRequest = dataTable[virtualRow.index];

							return (
								<TableRow
									data-index={virtualRow.index}
									key={virtualRow.index}
									ref={virtualizer.measureElement}
									style={{
										transform: `translateY(${virtualRow.start}px)`,
										position: 'absolute',
										width: '100%',
										backgroundColor: '#FFF',
										display: "table",
          								tableLayout: "fixed",
									}}>
									<RowInvestmentRequestPropio
										key={virtualRow.index}
										investmentRequest={investmentRequest}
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
						setUrlParams={setUrlParams}
						size={urlParams.size}
						lastOpntion={totalElements}
					/>
					<PaginationTable
						totalPages={totalPages}
						setUrlParams={setUrlParams}
						pageParams={urlParams.page}
					/>
				</div>
			)}
		</div>
	);
}
