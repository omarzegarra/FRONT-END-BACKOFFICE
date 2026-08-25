import { Skeleton, TableRow } from "@mui/material";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { useTableCargaInicial } from "./useTableCargaInicial";
import { TABLE_CARGA_INICIAL_COLUMNS } from "modules/conciliations-saf/interm-file-process/const";
import { RowCargaInicial } from "./RowCargaInicial";

export const CargaInicialTable = () => {
  const {
		dataTable,
		isFetchingDataTable,
		parentRef,
		virtualizer,
		setUrlParams,
		totalElements,
		totalPages,
		urlParams,
	} = useTableCargaInicial();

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
							{(TABLE_CARGA_INICIAL_COLUMNS)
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
							const loadedFile = dataTable[virtualRow.index];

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
									<RowCargaInicial
										key={virtualRow.index}
										loadedFileData={loadedFile}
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
