'use client';

import dayjs from "dayjs";
import { WithholdingDocument } from "./interfaces/response/withholding-document.interface";
import { useWithholdingApplication } from "./hooks/useWithholdingApplication";
import { useMemo } from "react";
import { AdaptiveDataTable, AdaptiveDataTableColumn } from "@ui/Atoms/Table/AdaptiveDataTable";
import {
	Autocomplete,
	CircularProgress,
	InputAdornment,
	TextField as MuiTextField,
	TextField,
} from '@mui/material';
import { WithholdingApplied } from "./interfaces/response/withholding-applied.interface";
import { WithholdingClient } from "./interfaces/response/withholding-client.interface";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { WarningIcon } from "@global/icons";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { ButtonSpinner } from "@ui/Atoms/ButtonSpinner/ButtonSpinner";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { CalendarInputIcon } from "@global/icons/CalendarInputIcon";

dayjs.locale('es');

interface EditableWithholdingDocument extends WithholdingDocument {
	selected: boolean;
	importeRetencionEditable: string;
}

const amountFormatter = new Intl.NumberFormat('es-PE', {
	minimumFractionDigits: 2,
	maximumFractionDigits: 2,
});

const formatMoney = (amount: number, currency = 'SOL') => {
	const prefix = currency === 'Dolares' || currency === 'USD' ? '$/' : 'S/';
	return `${prefix}${amountFormatter.format(amount ?? 0)}`;
};

const formatPercent = (value: number) => `${amountFormatter.format(value ?? 0)}%`;

const tabClassName = (active: boolean) =>
	`rounded-full px-4 py-2 text-sm font-semibold transition ${active
		? 'bg-[#1164E7] text-white'
		: 'bg-[#F5F8FD] text-[#5F7190] hover:bg-[#EAF4FF]'
	}`;

export const WithholdingApplicationContainer = () => {
	const {
		mode,
		setMode,
		filtersForm,
		submittedFilters,
		updateFilter,
		submitFilters,
		cleanFilters,
		clientOptions,
		selectedCandidate,
		selectedClient,
		changeSelectedCandidate,
		isSearchingClients,
		rows,
		totalItems,
		totalPages,
		page,
		size,
		setUrlParams,
		isLoadingRows,
		selectedRowKeys,
		selectedAppliedRowKeys,
		totalSelectedAmount,
		selectedRetentionPercent,
		canApply,
		canDisapplySelected,
		isApplying,
		isDisapplying,
		confirmOpen,
		confirmDescription,
		confirmLabel,
		confirmIcon,
		applyModalForm,
		updateApplyModalField,
		updateDocumentRetention,
		closeConfirm,
		openApplyConfirm,
		openSelectedDisapplyConfirm,
		confirmExecute,
		toggleDocumentSelection,
		toggleAllDocuments,
		toggleAppliedDocumentSelection,
		toggleAllAppliedDocuments,
	} = useWithholdingApplication();

	const pendingColumns = useMemo<AdaptiveDataTableColumn<EditableWithholdingDocument>[]>(
		() => [
			{
				key: 'fechaEmision',
				label: 'F. emisión',
				align: 'center',
				minWidth: 120,
				render: (row) => row.fechaEmision,
			},
			{
				key: 'tipoDocumento',
				label: 'Tipo doc',
				align: 'left',
				minWidth: 130,
				render: (row) => row.tipoDocumentoDescripcion || row.tipoDocumento,
			},
			{
				key: 'serie',
				label: 'Serie',
				align: 'center',
				minWidth: 110,
				render: (row) => row.serie,
			},
			{
				key: 'numeroDocumento',
				label: 'Número',
				align: 'center',
				minWidth: 130,
				render: (row) => row.numeroDocumento,
			},
			{
				key: 'moneda',
				label: 'Moneda',
				align: 'center',
				minWidth: 90,
				render: (row) => row.moneda,
			},
			{
				key: 'estadoDescripcion',
				label: 'Estado doc',
				align: 'center',
				minWidth: 120,
				render: (row) => (
					<span className='inline-flex min-w-[104px] items-center justify-center rounded-full bg-[#EAF4FF] px-3 py-2 text-xs font-semibold text-[#1164E7]'>
						{row.estadoDescripcion || '-'}
					</span>
				),
			},
			{
				key: 'importeDocumento',
				label: 'Importe documento',
				align: 'right',
				minWidth: 160,
				render: (row) => formatMoney(row.importeDocumento, row.moneda),
			},
			{
				key: 'saldoDocumento',
				label: 'Saldo documento',
				align: 'right',
				minWidth: 160,
				render: (row) => formatMoney(row.saldoDocumento, row.moneda),
			},
			{
				key: 'porcentajeRetencion',
				label: '% retención',
				align: 'right',
				minWidth: 120,
				render: (row) => formatPercent(row.porcentajeRetencion),
			},
			{
				key: 'retencionCalculada',
				label: 'Retención',
				align: 'right',
				minWidth: 170,
				render: (row) => (
					<MuiTextField
						size='small'
						value={row.importeRetencionEditable}
						onChange={(event) => updateDocumentRetention(row.referenciaDocumento, event.target.value)}
						type='number'
						inputProps={{ min: 0, step: '0.01' }}
						InputProps={{
							startAdornment: <InputAdornment position='start'>{row.moneda === 'USD' ? '$/' : 'S/'}</InputAdornment>,
						}}
						sx={{ width: 140 }}
					/>
				),
			},
			{
				key: 'empresaFideicomiso',
				label: 'Fideicomiso',
				align: 'center',
				minWidth: 220,
				render: (row) => (
					<div className='flex flex-col'>
						<span>{row.empresaFideicomiso || '-'}</span>
					</div>
				),
			},
		],
		[]
	);

	const appliedColumns = useMemo<AdaptiveDataTableColumn<WithholdingApplied>[]>(
		() => [
			{
				key: 'fechaEmision',
				label: 'Fecha emisión',
				align: 'center',
				minWidth: 120,
				render: (row) => row.fechaEmision,
			},
			{
				key: 'tipoDocumento',
				label: 'Tipo doc',
				align: 'left',
				minWidth: 130,
				render: (row) => row.tipoDocumentoDescripcion || row.tipoDocumento,
			},
			{
				key: 'serie',
				label: 'Serie',
				align: 'center',
				minWidth: 110,
				render: (row) => row.serie,
			},
			{
				key: 'numeroDocumento',
				label: 'Número',
				align: 'center',
				minWidth: 130,
				render: (row) => row.numeroDocumento,
			},
			{
				key: 'moneda',
				label: 'Moneda',
				align: 'center',
				minWidth: 90,
				render: (row) => row.moneda,
			},
			{
				key: 'estadoDescripcion',
				label: 'Estado doc',
				align: 'center',
				minWidth: 120,
				render: (row) => (
					<span className='inline-flex min-w-[104px] items-center justify-center rounded-full bg-[#E8F7EE] px-3 py-2 text-xs font-semibold text-[#118A4A]'>
						{row.estadoDescripcion || '-'}
					</span>
				),
			},
			{
				key: 'importeDocumento',
				label: 'Importe documento',
				align: 'right',
				minWidth: 160,
				render: (row) => formatMoney(row.importeDocumento, row.moneda),
			},
			{
				key: 'saldoDocumento',
				label: 'Saldo documento',
				align: 'right',
				minWidth: 160,
				render: (row) => formatMoney(row.saldoDocumento, row.moneda),
			},
			{
				key: 'importeRetencion',
				label: 'Importe retención',
				align: 'right',
				minWidth: 170,
				render: (row) => formatMoney(row.importeRetencion, row.moneda),
			},
			{
				key: 'empresaFideicomiso',
				label: 'Fideicomiso',
				align: 'left',
				minWidth: 220,
				render: (row) => (
					<div className='flex flex-col'>
						<span>{row.empresaFideicomiso || '-'}</span>
					</div>
				),
			},
		],
		[]
	);

	const pendingRows = rows as EditableWithholdingDocument[];
	const appliedRows = rows as WithholdingApplied[];
	const hasSearchCriteria = Boolean(selectedClient || submittedFilters.nombreCliente || submittedFilters.numeroFactura);
	const searchSummary = selectedClient
		? `Cliente ${selectedClient.codigoCliente} - ${selectedClient.nombreCliente} | RUC ${selectedClient.ruc}`
		: submittedFilters.numeroFactura
			? `Factura ${submittedFilters.numeroFactura}`
			: submittedFilters.nombreCliente
				? `Cliente ${submittedFilters.nombreCliente}`
				: 'Busca por cliente o factura para consultar sus retenciones.';

	return (
		<div className='w-full space-y-5 pt-5'>
			<section className='rounded-[18px] border border-[#C9DCF6] bg-white px-6 py-5 shadow-[0_10px_30px_rgba(17,100,231,0.06)]'>
				<div className='flex flex-col gap-5'>
					<div className='flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between'>
						<div>
							<h1 className='text-xl font-semibold text-[#14205B]'>Retenciones</h1>
							<p className='mt-1 text-sm text-[#5F7190]'>
								Gestiona retenciones pendientes y aplicadas desde una sola pantalla.
							</p>
						</div>

						<div className='flex flex-wrap gap-2'>
							<button type='button' className={tabClassName(mode === 'pendientes')} onClick={() => setMode('pendientes')}>
								Pendientes de retención
							</button>
							<button type='button' className={tabClassName(mode === 'aplicadas')} onClick={() => setMode('aplicadas')}>
								Retenciones aplicadas
							</button>
						</div>
					</div>

					<div className='grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_240px_auto_auto] lg:items-end'>
						<div className='space-y-1'>
							<label className='text-sm font-medium text-[#5F7190]'>Cliente</label>
							<Autocomplete<WithholdingClient, false, false, false>
								value={selectedCandidate}
								options={clientOptions}
								loading={isSearchingClients}
								onChange={(_, value) => changeSelectedCandidate(value)}
								onInputChange={(_, value, reason) => {
									if (reason === 'input' || reason === 'clear') {
										updateFilter('nombreCliente', value);
									}
								}}
								filterOptions={(options) => options}
								getOptionLabel={(option) => option.etiquetaVisible || option.nombreCliente}
								isOptionEqualToValue={(option, value) =>
									option.codigoCliente === value.codigoCliente &&
									option.codigoFideicomiso === value.codigoFideicomiso
								}
								renderOption={(props, option) => (
									<li {...props} key={`${option.codigoCliente}-${option.codigoFideicomiso}`}>
										<div>
											<p className='font-semibold text-[#14205B]'>{option.nombreCliente}</p>
											<p className='text-xs text-[#5F7190]'>
												Cod. {option.codigoCliente} | RUC {option.ruc} | {option.libreria}
											</p>
										</div>
									</li>
								)}
								renderInput={(params) => (
									<TextField
										{...params}
										placeholder='Ej. Energy gas o 20611764767'
										size='small'
										InputProps={{
											...params.InputProps,
											endAdornment: (
												<>
													{isSearchingClients ? <CircularProgress color='inherit' size={18} /> : null}
													{params.InputProps.endAdornment}
												</>
											),
										}}
										sx={{
											'& .MuiOutlinedInput-root': {
												minHeight: 48,
												borderRadius: '10px',
												backgroundColor: 'white',
											},
										}}
									/>
								)}
								noOptionsText='Sin clientes encontrados'
							/>
						</div>

						<div className='space-y-1'>
							<label className='text-sm font-medium text-[#5F7190]'>N° factura</label>
							<TextField
								value={filtersForm.numeroFactura}
								onChange={(event) => updateFilter('numeroFactura', event.target.value)}
								placeholder='Ej. 20033575'
								fullWidth
								size='small'
								sx={{
									'& .MuiOutlinedInput-root': {
										height: 48,
										borderRadius: '10px',
										backgroundColor: 'white',
									},
								}}
							/>
						</div>

						<button
							type='button'
							onClick={submitFilters}
							className='inline-flex h-[48px] items-center justify-center gap-2 rounded-[12px] bg-[#1164E7] px-5 text-sm font-semibold text-white transition hover:bg-[#0E57CB]'
						>
							{/* <SearchOutlinedIcon sx={{ fontSize: 18 }} /> */}
							Buscar
						</button>
						<button
							type='button'
							onClick={cleanFilters}
							className='h-[48px] rounded-[12px] border border-[#1164E7] bg-white px-5 text-sm font-semibold text-[#1164E7] transition hover:bg-[#F3F8FF]'
						>
							Limpiar
						</button>
					</div>
				</div>
			</section>

			<section className='rounded-[18px] border border-[#C9DCF6] bg-white px-4 py-5 shadow-[0_10px_30px_rgba(17,100,231,0.05)]'>
				<div className='mb-4 flex flex-col gap-3 px-1 lg:flex-row lg:items-center lg:justify-between'>
					<div>
						<h2 className='text-lg font-semibold text-[#14205B]'>
							{mode === 'pendientes' ? 'Documentos con retención pendiente' : 'Retenciones aplicadas'}
						</h2>
						<p className='text-sm text-[#5F7190]'>
							{searchSummary}
						</p>
					</div>

					{mode === 'pendientes' ? (
						<div className='flex flex-col gap-2 sm:flex-row sm:items-center'>
							<div className='rounded-full bg-[#EAF4FF] px-4 py-2 text-sm font-medium text-[#1164E7]'>
								Retención: {formatPercent(selectedRetentionPercent)}
							</div>
							<div className='rounded-full bg-[#EAF4FF] px-4 py-2 text-sm font-medium text-[#1164E7]'>
								Total seleccionado: {formatMoney(totalSelectedAmount)}
							</div>
							<CustomButton
								type='button'
								variant='primary'
								sizes='md'
								className='w-full sm:w-[180px]'
								onClick={openApplyConfirm}
								disabled={!canApply}
							>
								Aplicar retención
							</CustomButton>
						</div>
					) : (
						<div className='flex flex-col gap-2 sm:flex-row sm:items-center'>
							<div className='rounded-full bg-[#EAF4FF] px-4 py-2 text-sm font-medium text-[#1164E7]'>
								Registros: {totalItems}
							</div>
							{selectedAppliedRowKeys.length > 0 ? (
								<CustomButton
									type='button'
									variant='primary'
									sizes='md'
									className='w-full sm:w-[220px]'
									onClick={openSelectedDisapplyConfirm}
									disabled={!canDisapplySelected}
								>
									Desaplicar retención
								</CustomButton>
							) : null}
						</div>
					)}
				</div>

				{mode === 'pendientes' ? (
					<AdaptiveDataTable
						data={pendingRows}
						columns={pendingColumns}
						rowKey={(row) => String(row.referenciaDocumento)}
						loading={isLoadingRows}
						emptyTitle={hasSearchCriteria ? 'Sin facturas cargadas' : 'Ingresa un cliente o N° factura'}
						emptyDescription={
							hasSearchCriteria
								? 'La consulta mostrara aquí las facturas con saldo retenido pendiente.'
								: 'Para consultar retenciones, ingresa nombre de cliente o número de factura.'
						}
						classNameTable='min-w-[1500px]'
						maxHeight={560}
						autoHeightThreshold={5}
						stickyHeader
						selection={{
							selectedRowKeys,
							onToggleRow: toggleDocumentSelection,
							onToggleAll: toggleAllDocuments,
							rowLabel: (row) => `Seleccionar documento ${row.serie}-${row.numeroDocumento}`,
							selectAllLabel: 'Seleccionar todos los documentos',
						}}
						footer={
							totalPages > 0 ? (
								<div className='mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between'>
									<TotalElementSelect
										totalElement={totalItems}
										size={size}
										setUrlParams={setUrlParams}
										// options={[10, 15, 20, 50]}
									/>
									<PaginationTable
										totalPages={Math.max(totalPages, 1)}
										pageParams={page}
										setUrlParams={setUrlParams}
									/>
								</div>
							) : null
						}
					/>
				) : (
					<AdaptiveDataTable
						data={appliedRows}
						columns={appliedColumns}
						rowKey={(row) => String(row.idRetencionAplicada)}
						loading={isLoadingRows}
						emptyTitle={hasSearchCriteria ? 'Sin retenciones aplicadas' : 'Ingresa un cliente o N° factura'}
						emptyDescription={
							hasSearchCriteria
								? 'La consulta mostrara aquí las retenciones ya aplicadas.'
								: 'Para consultar retenciones, ingresa nombre de cliente o número de factura.'
						}
						classNameTable='min-w-[1200px]'
						maxHeight={560}
						autoHeightThreshold={5}
						stickyHeader
						selection={{
							selectedRowKeys: selectedAppliedRowKeys,
							onToggleRow: toggleAppliedDocumentSelection,
							onToggleAll: toggleAllAppliedDocuments,
							rowLabel: (row) => `Seleccionar retención aplicada ${row.serie}-${row.numeroDocumento}`,
							selectAllLabel: 'Seleccionar todas las retenciones aplicadas',
						}}
						footer={
							totalPages > 0 ? (
								<div className='mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between'>
									<TotalElementSelect
										totalElement={totalItems}
										size={size}
										setUrlParams={setUrlParams}
										// options={[10, 15, 20, 50]}
									/>
									<PaginationTable
										totalPages={Math.max(totalPages, 1)}
										pageParams={page}
										setUrlParams={setUrlParams}
									/>
								</div>
							) : null
						}
					/>
				)}
			</section>

			<CustomModal open={confirmOpen} onClose={closeConfirm} width='760px' className='rounded-[28px] px-8 py-10'>
				<div className='flex flex-col items-center text-center'>
					{confirmIcon === 'warning' ? (
						<WarningIcon className='!text-[72px] !text-[#F04D43]' />
					) : (
						<WarningIcon className='!text-[72px] !text-[#1164E7]' />
					)}
					<h3 className='mt-5 text-[40px] font-semibold leading-none text-[#323c61]'>Confirmar</h3>
					{confirmIcon === 'info' ? (
						<div className='mt-6 w-full max-w-[620px] text-left'>
							<div className='grid grid-cols-1 gap-4 lg:grid-cols-2'>
								<LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale='es'>
									<div className='space-y-2'>
										<label className='text-sm font-semibold text-[#5F7190]'>Fecha del comprobante</label>
										<DatePicker
											format='DD/MM/YYYY'
											value={
												applyModalForm.fechaComprobanteRetencion
													? dayjs(applyModalForm.fechaComprobanteRetencion)
													: null
											}
											onChange={(newValue) => {
												updateApplyModalField(
													'fechaComprobanteRetencion',
													newValue ? newValue.format('YYYY-MM-DD') : ''
												);
											}}
											disabled={isApplying || isDisapplying}
											closeOnSelect
											slots={{ openPickerIcon: CalendarInputIcon }}
											slotProps={{
												textField: {
													fullWidth: true,
													size: 'small',
													placeholder: 'DD/MM/YYYY',
													sx: {
														'& .MuiOutlinedInput-root': {
															height: 48,
															borderRadius: '10px',
															backgroundColor: 'white',
														},
													},
												},
											}}
										/>
									</div>
								</LocalizationProvider>
								<div className='space-y-2'>
									<label className='text-sm font-semibold text-[#5F7190]'>N° comprobante</label>
									<MuiTextField
										fullWidth
										size='small'
										value={applyModalForm.numeroComprobanteRetencion}
										onChange={(event) => updateApplyModalField('numeroComprobanteRetencion', event.target.value)}
										placeholder='Ej. E001-500'
										disabled={isApplying || isDisapplying}
										sx={{
											'& .MuiOutlinedInput-root': {
												height: 48,
												borderRadius: '10px',
												backgroundColor: 'white',
											},
										}}
									/>
								</div>
							</div>
							<div className='mt-6 grid grid-cols-1 gap-3 rounded-[16px] bg-[#F7FAFF] p-4 text-sm font-medium text-[#1C2D6B] lg:grid-cols-2'>
								<div>Facturas seleccionadas: {selectedRowKeys.length}</div>
								<div>Total retención: {formatMoney(totalSelectedAmount)}</div>
							</div>
						</div>
					) : (
						<p className='mt-6 text-[18px] text-[#1C2D6B]'>{confirmDescription}</p>
					)}
					<div className='mt-10 grid w-full max-w-[600px] grid-cols-1 gap-5 lg:grid-cols-2'>
						<button
							type='button'
							onClick={closeConfirm}
							disabled={isApplying || isDisapplying}
							className='h-[64px] rounded-[14px] border border-[#1164E7] bg-white px-6 text-[18px] font-semibold text-[#1164E7] transition hover:bg-[#F3F8FF] disabled:cursor-not-allowed disabled:opacity-60'
						>
							Cancelar
						</button>
						<button
							type='button'
							onClick={() => void confirmExecute()}
							disabled={isApplying || isDisapplying}
							className='inline-flex h-[64px] items-center justify-center gap-2 rounded-[14px] bg-[#1164E7] px-6 text-[18px] font-semibold text-white transition hover:bg-[#0E57CB] disabled:cursor-not-allowed disabled:bg-[#B4C9EB]'
						>
							{isApplying || isDisapplying ? <ButtonSpinner /> : null}
							<span>{isApplying || isDisapplying ? 'Procesando...' : confirmLabel}</span>
						</button>
					</div>
				</div>
			</CustomModal>
		</div>
	);
};