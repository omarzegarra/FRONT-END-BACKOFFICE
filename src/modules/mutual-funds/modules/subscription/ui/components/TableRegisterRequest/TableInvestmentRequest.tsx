import { Skeleton, TableRow } from "@mui/material";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { TABLE_SUBSCRIPTION_COLUMNS, TABLE_SUBSCRIPTION_COLUMNS_TESORERIA } from "modules/mutual-funds/const";
import { Perfiles } from "modules/mutual-funds/interfaces/mutual-funds.interface";
import { useFMSubscriptionContext } from "../../../provider/FMSubscriptionFundProvider";
import { RowInvestmentRequest } from "./RowInvestmentRequest";
import { useTableInvestmentRequest } from "./useTableInvestmentRequest";


export const TableInvestmentRequest = () => {
  const {
		dataTable,
		isFetchingDataTable,
		parentRef,
		virtualizer,
		setUrlParams,
		totalElements,
		totalPages,
		urlParams,
	} = useTableInvestmentRequest();
	const { perfil } = useFMSubscriptionContext();

	// Suscripciones | Tesorería muestra la columna adicional "Canal"; el resto de perfiles no cambia
	const tableColumns = perfil === Perfiles.TESORERIA
		? TABLE_SUBSCRIPTION_COLUMNS_TESORERIA
		: TABLE_SUBSCRIPTION_COLUMNS;

	const hasRows = dataTable.length > 0;

	return (
		<div className='space-y-5'>
			{(isFetchingDataTable) ? (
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
							{(tableColumns)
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
					<CustomTableBody virtualizer={hasRows ? virtualizer : undefined}>
						{hasRows && virtualizer.getVirtualItems().map((virtualRow) => {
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
									<RowInvestmentRequest
										key={virtualRow.index}
										investmentRequest={investmentRequest}
									/>
								</TableRow>
							);
						})}

						{!hasRows && (
							<TableRow>
								<CustomTableCell colSpan={tableColumns.length}>Sin registros</CustomTableCell>
							</TableRow>
						)}
					</CustomTableBody>
				</CustomTableContainer>
			)}

			{isFetchingDataTable ? (
				<Skeleton
					variant='rectangular'
					width='100%'
					height={50}
				/>
			) : hasRows ? (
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
			) : null
			}
		</div>
	);
}
