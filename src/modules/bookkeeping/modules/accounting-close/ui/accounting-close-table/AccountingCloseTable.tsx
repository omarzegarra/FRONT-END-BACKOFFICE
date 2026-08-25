import { Box, Skeleton, TableCell, TableRow } from '@mui/material';
import { CustomTableContainer } from '@ui/Atoms/Table/CustomTableContainer';
import { CustomTableHead } from '@ui/Atoms/Table/CustomTableHead';
import { useAccountingCloseTable } from './useAccountingCloseTable';
import { CustomTableBody } from '@ui/Atoms/Table/CustomTableBody';
import { CustomCheckbox } from '@ui/Atoms/CustomCheckbox/CustomCheckbox';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';
import { TotalElementSelect } from '@ui/Atoms/TotalElementSelect/TotalElementSelect';
import { PaginationTable } from '@ui/Atoms/PaginationTable/PaginationTable';
import { COLUMNS_ACCOUNTING_CLOSE } from '../../const/columns.const';
import { TemplateReadySearch } from 'modules/bookkeeping/components/TemplateReadySearch/TemplateReadySearch';
import { ConciliationStatusButton } from '@ui/Atoms/ConciliationStatusButton/ConciliationStatusButton';
import { CustomModalConfirmation } from '@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation';
import { CustomModalInput } from '@ui/Atoms/CustomModalInput/CustomModalInput';
import { useRef } from 'react';
import { RefreshButton } from '@ui/Atoms/RefreshButton/RefreshButton';
import ExchangeAdjustmentResultModal from '../ResultModal/ExchangeAdjustmentResultModal';
import ChargeAllocationResultModal from '../ResultModal/ChargeAllocationResultModal';
import ExchangeReversalResultModal from '../ResultModal/ExchangeReversalResultModal';
import ChargeAllocationReversalResultModal from '../ResultModal/ChargeAllocationReversalResultModal';

export const AccountingCloseTable = () => {
	const {
		parentRef,
		dataTable,
		handleSelectRow,
		handleSelectAll,
		selectRow,
		isFetchingDataTable,
		setUrlParams,
		totalElements,
		totalPages,
		page,
		size,
		handleBalanceComprobacionDownloadReport,
		handleExchangeAdjustmentReversal,
		handleExchangeAdjustmentProcess,
		handleChargeAllocationProcess,
		handleAccountingClosure,

		modalMethods,
		modalExtornoMethods,
		modalExtornoChargeAllocationMethods,
		handleChargeAllocationReversal,
		modalAdjustmentResultMethods,
		modalChargeAllocationResultMethods,
		modalReverseResultMethods,
		setExchangeAdjustmentResult,
		exchangeAdjustmentResult,
		setChargeAllocationResult,
		chargeAllocationResult,
		setExchangeReversalResult,
		exchangeReversalResult,
		modalReverseChargeResultMethods,
		setChargeReversalResult,
		chargeReversalResult,
		handleDownloadChargeAllocationPdf,
		handleDownloadExchangeDifferenceAdjustmentPdf

	} = useAccountingCloseTable();

	const selectedRowRef = useRef<any>(null);

	return (
		<Box>
			{dataTable.length === 0 ? (
				<TemplateReadySearch
					title='Empieza tu búsqueda'
					desc='Usa los filtros y presiona buscar para ver los registros contables.'
				/>
			) : (
				<>
					{isFetchingDataTable ? (
						<Skeleton
							variant='rectangular'
							height='400px'
						/>
					) : (
						
						<CustomTableContainer
							parentRef={ parentRef }
							data={ dataTable }>
							<CustomTableHead>
								<TableRow>
									<TableCell
										align='center'
										width='200px'>
											<CustomCheckbox
												onChange={handleSelectAll}
											/>

									</TableCell>

									{COLUMNS_ACCOUNTING_CLOSE.map((column, i) => (
										<CustomTableCell
											key={column.key}
											align='center'
											width='200px'>
											{column.label}
										</CustomTableCell>
									))}
								</TableRow>
							</CustomTableHead>
							<CustomTableBody>
								{dataTable.map((row, index) => (
										<TableRow
											key={row.libreria}
											sx={{
												backgroundColor: !selectRow.includes(row) ? '#FFFFFF' : '#d2e3f6',
											}}>
											<CustomTableCell
												width='200px'
												align='center'>
												<CustomCheckbox
													checked={ selectRow.includes(row) }
													onChange={ () => handleSelectRow(row) }
												/>
											</CustomTableCell>
											<CustomTableCell
												width='200px'
												align='center'>
												{row.codSubG ?? '--'}
											</CustomTableCell>
											<CustomTableCell
												width='200px'
												align='center'>
												{row.nomEmp ?? '--'}
											</CustomTableCell>
											<CustomTableCell
												width='200px'
												align='center'>
												{row.ruc ?? '0'}
											</CustomTableCell>
											<CustomTableCell
												width='200px'
												align='center'>
												{row.dirEmp ?? '0.00'}
											</CustomTableCell>
											<CustomTableCell
												width='200px'
												align='center'>
												{row.libreria ?? '--'}
											</CustomTableCell>
											<CustomTableCell
												width='200px'
												align='center'>
												{row.closingPeriod ?? '--'}
											</CustomTableCell>
											<CustomTableCell
												width='200px'
												align='center'>
													<div
														style={{
														display: 'flex',
														alignItems: 'center',
														justifyContent: 'center',
														gap: 8, // separación entre check y botón
														}}
													>
														<ConciliationStatusButton
															status={row.ajusteTipoCambioEstado?? 'INIT'}
															onClick={() => {
																selectedRowRef.current = row;

																if (!row.ajusteTipoCambioEstado || row.ajusteTipoCambioEstado === 'INIT') {
																	modalMethods.openModal();
																} else {
																	handleDownloadExchangeDifferenceAdjustmentPdf(row);
																}
															}}
														/>
														{ row.ajusteTipoCambioEstado === 'OK' && (
															<RefreshButton
																onClick={() => {
																	selectedRowRef.current = row;
																	modalExtornoMethods.openModal();
																}}
															/>
														) }

													</div>
											</CustomTableCell>
											<CustomTableCell
												width='200px'
												align='center'>
													<div
														style={{
														display: 'flex',
														alignItems: 'center',
														justifyContent: 'center',
														gap: 8, // separación entre check y botón
														}}
													>
													<ConciliationStatusButton
														status={ row.cargasInputbalesEstado?? 'DISABLED' }

														onClick={
															row.cargasInputbalesEstado === 'OK' ? 
															() => handleDownloadChargeAllocationPdf(row) :
															() => handleChargeAllocationProcess([row])
														}
													/>
													{ row.cargasInputbalesEstado === 'OK' && (
														<RefreshButton
															onClick={() => {
																selectedRowRef.current = row;
																modalExtornoChargeAllocationMethods.openModal();
															}}
														/>
													) }
													</div>
												
											</CustomTableCell>
											<CustomTableCell
												width='200px'
												align='center'>
												<ConciliationStatusButton
													status={ row.conciliacionEstado?? 'DISABLED' }
													onClick={ () => handleBalanceComprobacionDownloadReport(row) }
												/>
											</CustomTableCell>
											<CustomTableCell
												width='200px'
												align='center'>
												<ConciliationStatusButton
													status={row.cierreContableEstado?? 'DISABLED'}
													onClick={() => handleAccountingClosure(row.codEmp, row.libreria)}
												/>
											</CustomTableCell>
										</TableRow>
								))}
							</CustomTableBody>
						</CustomTableContainer>
					)}

					<div className='mt-[25px] mb-3 flex justify-between'>
						{isFetchingDataTable ? (
							<Skeleton
								variant='rectangular'
								width='400px'
								height={48}
							/>
						) : (
							<TotalElementSelect
								totalElement={totalElements}
								setUrlParams={setUrlParams}
								lastOpntion={totalElements}
								size={size}
							/>
						)}
						{isFetchingDataTable ? (
							<Skeleton
								variant='rectangular'
								width='400px'
								height={48}
							/>
						) : (
							<PaginationTable
								totalPages={totalPages}
								setUrlParams={setUrlParams}
								pageParams={page}
							/>
						)}
					</div>
				</>
			)}
			<CustomModalInput
				open={modalMethods.open}
				onClose={modalMethods.closeModal}
				title="Ajustes de Tipo de Cambio"
				content="Ingrese el tipo de cambio"
				onConfirm={(form) => {
					handleExchangeAdjustmentProcess(
						[selectedRowRef.current],
						{
							purchase: form.exchangeRateBuying,
							sale: form.exchangeRateSelling,
						}
					);
					modalMethods.closeModal();
				}}
			/>

			<CustomModalConfirmation
				onClose={modalExtornoMethods.closeModal}
				open={modalExtornoMethods.open}
				onConfirm={() => handleExchangeAdjustmentReversal(selectedRowRef.current)}
				title='Generar Extorno'
				content='¿Está seguro de realizar el extorno?'
				question='Una vez confirmado el extorno, este no podrá ser modificado.'
			/>

			<CustomModalConfirmation
				onClose={modalExtornoChargeAllocationMethods.closeModal}
				open={modalExtornoChargeAllocationMethods.open}
				onConfirm={() => handleChargeAllocationReversal(selectedRowRef.current)}
				title='Generar Extorno'
				content='¿Está seguro de realizar el extorno?'
				question='Una vez confirmado el extorno, este no podrá ser modificado.'
			/>

		<ExchangeAdjustmentResultModal
			isOpen={modalAdjustmentResultMethods.open}
			onClose={() => {
				modalAdjustmentResultMethods.closeModal();
				setExchangeAdjustmentResult(null);
			}}
			result={exchangeAdjustmentResult}
		/>

		<ChargeAllocationResultModal
			isOpen={modalChargeAllocationResultMethods.open && chargeAllocationResult !== null}
			onClose={() => {
				modalChargeAllocationResultMethods.closeModal();
				setChargeAllocationResult(null);
			}}
			result={chargeAllocationResult}
		/>

		<ExchangeReversalResultModal
			isOpen={modalReverseResultMethods.open}
			onClose={() => {
				modalReverseResultMethods.closeModal();
				setExchangeReversalResult(null);
			}}
			result={exchangeReversalResult}
		/>

		<ChargeAllocationReversalResultModal
			isOpen={modalReverseChargeResultMethods.open}
			onClose={() => {
				modalReverseChargeResultMethods.closeModal();
				setChargeReversalResult(null);
			}}
			result={chargeReversalResult}
		/>
		</Box>
	);
};