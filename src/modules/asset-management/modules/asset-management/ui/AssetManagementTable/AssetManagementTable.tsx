import { Box, Skeleton, TableCell, TableRow } from '@mui/material';
import { useAssetManagementTable } from './useAssetManagementTable';
import { CustomTableContainer } from '@ui/Atoms/Table/CustomTableContainer';
import { CustomTableHead } from '@ui/Atoms/Table/CustomTableHead';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';
import { CustomTableBody } from '@ui/Atoms/Table/CustomTableBody';
import { PaginationTable } from '@ui/Atoms/PaginationTable/PaginationTable';
import { TotalElementSelect } from '@ui/Atoms/TotalElementSelect/TotalElementSelect';
import { ASSET_MANAGEMENT_COLUMNS } from '../../const/columns.const';
import { EyeFillIcon, PencilEditIcon } from '@global/icons';
import { CustomBadgeStatus } from '../CustomBadgeStatus/CustomBadgeStatus';
import { ModalAssetDetails } from '../ModalAssetDetails/ModalAssetDetails';
import { cn } from '@global/utils/mergeClasses';
import { ModalAddTasacion } from '../ModalAddTasacion/ModalAddTasacion';
import { ModalRegularizacion } from '../ModalRegularizacion/ModalRegularizacion';
import { ModalNewRegisterAsset } from '../ModalNewRegisterAsset/ModalNewRegisterAsset';
import { CustomCheckbox } from '@ui/Atoms/CustomCheckbox/CustomCheckbox';
import { BadgeDocumentStatus } from '../BadgeStatus/BadgeDocumentStatus';

export const AssetManagementTable = () => {
	const {
		parentRef,
		virtualizer,
		modalMethodsDetails,
		modalMethodsTasacion,
		modalMethodsRegularizacion,
		dataTable,
		isFetchingDataTable,
		patrimonySelected,
		idPatrimonySelected,
		setUrlParams,
		totalElements,
		totalPages,
		page,
		size,
		companyCode,
		refresh,
		editModalMethods,
		assetToEdit,
		isoCurrencySelected,
		selectedAssets,
  		toggleSelectAsset,
		documentoInicial,
		handleSelectAll
	} = useAssetManagementTable();

	return (
		<Box>

			<ModalAssetDetails
				open={modalMethodsDetails.open}
				onClose={modalMethodsDetails.closeModal}
				asset={patrimonySelected}
				companyCode={companyCode}
			/>

			<ModalAddTasacion
				open={modalMethodsTasacion.open}
				onClose={modalMethodsTasacion.closeModal}
				assetId={idPatrimonySelected}
				currencyIso={isoCurrencySelected}
				mode='standalone'
				companyCode={companyCode}
				onSuccess={refresh}
			/>

			<ModalRegularizacion
				open={modalMethodsRegularizacion.open}
				onClose={modalMethodsRegularizacion.closeModal}
				assetId={idPatrimonySelected}
				documentoInicial={documentoInicial}
				mode='standalone'
				companyCode={companyCode}
				onSuccess={refresh}
			/>

			<ModalNewRegisterAsset
				open={editModalMethods.open}
				onClose={editModalMethods.closeModal}
				companyCode={companyCode}
				assetToEdit={assetToEdit}
			/>

			{isFetchingDataTable ? (
				<Skeleton
					variant='rectangular'
					height={400}
				/>
			) : (
				<CustomTableContainer
					parentRef={parentRef}
					data={virtualizer.getVirtualItems()}>
					<CustomTableHead>
						<TableRow>
							<TableCell
								align='center'
								width='200px'>
									<CustomCheckbox
										checked={
											dataTable.filter(r => r.status !== "OPERATIVO").length > 0 &&
											dataTable
											.filter(r => r.status !== "OPERATIVO")
											.every(r => selectedAssets.includes(String(r.patrimonySubCode)))
										}
										indeterminate={
											dataTable
											.filter(r => r.status !== "OPERATIVO")
											.some(r => selectedAssets.includes(String(r.patrimonySubCode))) &&
											!dataTable
											.filter(r => r.status !== "OPERATIVO")
											.every(r => selectedAssets.includes(String(r.patrimonySubCode)))
										}
										onChange={handleSelectAll}
									/>

								
							</TableCell>
							{ASSET_MANAGEMENT_COLUMNS.map((column, i) => (
								<CustomTableCell
									key={i}
									align='center'
									width='240px'>
									{column.label}
								</CustomTableCell>
							))}
						</TableRow>
					</CustomTableHead>
					<CustomTableBody virtualizer={virtualizer}>
						{virtualizer.getVirtualItems().map((virtualRow) => {
							const row = dataTable[virtualRow.index];
							const currencySymbol = row.currencyIso === "USD" ? "$" : row.currencyIso === "PEN" ? "S/." : "";

							const hasAllRequiredDocuments = row.partidaRegistralBase64 === true && row.tasacionBase64 === true && row.insurancePolicyBase64 === true;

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
									}}>
									<CustomTableCell
										width='240px'
										align='center'>
										<CustomCheckbox
											checked={selectedAssets.includes(String(row.patrimonySubCode))}
											onChange={() => toggleSelectAsset(String(row.patrimonySubCode))}
											disabled={row.status === 'OPERATIVO'}
										/>
									</CustomTableCell>
									<CustomTableCell
										width='240px'
										align='center'>
										{row.patrimonyCode}
									</CustomTableCell>
									<CustomTableCell
										width='240px'
										align='center'>
										{row.patrimonySubCode}
									</CustomTableCell>
									<CustomTableCell
										width='240px'
										align='center'>
										{row.productCode}
									</CustomTableCell>
									<CustomTableCell
										width='240px'
										align='center'>
										{row.productName}
									</CustomTableCell>
									<CustomTableCell
										width='240px'
										align='center'>
										{row.entryDate}
									</CustomTableCell>
									<CustomTableCell
										width='240px'
										align='center'>
										{currencySymbol + " " + row.valuationAmount}
										{/* {currencySymbol + " " + row.netValue} */}
									</CustomTableCell>
									<CustomTableCell
										width='240px'
										align='center'>
										<div className='flex items-center justify-center'>
											<CustomBadgeStatus
												isEdit={true}
												status={row.status.trimEnd()}
												patrimonyCode={row.patrimonySubCode}
												className="min-w-[150px] text-center"
												isDocument={ hasAllRequiredDocuments }
											/>
										</div>
									</CustomTableCell>
									{/* Estado Tasación */}
									<CustomTableCell
										width='240px'
										align='center'>
										<div className='flex items-center justify-center'>
											<BadgeDocumentStatus 
												expirationDate={row.fechaVencimientoTasacion} 
												label="Tasación" 
											/>
										</div>
									</CustomTableCell>
									{/* Estado Poliza de Seguro */}
									<CustomTableCell
										width='240px'
										align='center'>
										<div className='flex items-center justify-center'>
											<BadgeDocumentStatus 
												expirationDate={row.fechaVencimientoPolizaSeguro} 
												label="Póliza" 
											/>
										</div>
									</CustomTableCell>
									<CustomTableCell
										width='240px'
										align='center'>
										<button
											type="button"
											disabled={row.status.trim().toUpperCase() === "LIQUIDADO"}
											className={cn(
											"inline-flex items-center justify-center rounded-xl border px-3 py-2 text-sm whitespace-nowrap shrink-0 min-w-[140px] text-center transition",
											row.status.trim().toUpperCase() === "LIQUIDADO"
												? "border-gray-300 text-gray-50 cursor-not-allowed bg-gray-20"
												: "border-blue-300 text-blue-400 hover:bg-blue-50"
											)}
											onClick={() => modalMethodsTasacion.openModal(row.id, row.currencyIso)}
										>
											<span>Revaluar</span>
										</button>
									</CustomTableCell>
									<CustomTableCell
										width='240px'
										align='center'>
										<button
											type="button"
											disabled={row.status.trim().toUpperCase() === "LIQUIDADO"}
											className={cn(
											"inline-flex items-center justify-center rounded-xl border px-3 py-2 text-sm whitespace-nowrap shrink-0 min-w-[140px] text-center transition",
											row.status.trim().toUpperCase() === "LIQUIDADO"
												? "border-gray-300 text-gray-50 cursor-not-allowed bg-gray-20"
												: "border-blue-300 text-blue-400 hover:bg-blue-50"
											)}
											onClick={() => modalMethodsRegularizacion.openModal(row.id, row.partidaRegistralBase64 === true)}
										>
											<span>Documentos</span>
										</button>
									</CustomTableCell>
									<CustomTableCell
										width='240px'
										align='center'>
											<div className="flex items-center justify-center gap-3">
												<EyeFillIcon
													className='text-blue-400 cursor-pointer'
													onClick={() => modalMethodsDetails.openModal(row)}
												/> 
												{row.status.trim().toUpperCase() === "REGISTRADO" && (
													<PencilEditIcon
														className="w-4 h-4 cursor-pointer"
														onClick={() => editModalMethods.openModal(row)}
													/>
												)}
											</div>
										
									</CustomTableCell>
								</TableRow>
							);
						})}
					</CustomTableBody>
				</CustomTableContainer>
			)}

			<div className='mt-[25px] mb-3 flex justify-between w-full'>
				{isFetchingDataTable ? (
					<Skeleton
						variant='rectangular'
						height={50}
						className='w-full'
					/>
				) : (
					<>
						<TotalElementSelect
							totalElement={totalElements}
							setUrlParams={setUrlParams}
							lastOpntion={totalElements}
							size={size}
						/>

						<PaginationTable
							totalPages={totalPages}
							setUrlParams={setUrlParams}
							pageParams={page}
						/>
					</>
				)}
			</div>
		</Box>
	);
};
