'use client';

import { useMemo } from "react";
import { usePaymentApplicationManageOperation } from "./hook/usePaymentApplicationManageOperation";
import { AdaptiveDataTable, AdaptiveDataTableColumn } from "@ui/Atoms/Table/AdaptiveDataTable";
import { Autocomplete, CircularProgress, IconButton, TextField } from "@mui/material";
import { BackArrow, TrashIcon } from "@global/icons";
import { PaymentApplicationClient } from "./interfaces/response/payment-application-client.interface";

const amountFormatter = new Intl.NumberFormat('es-PE', {
	minimumFractionDigits: 2,
	maximumFractionDigits: 2,
});

const formatCurrency = (amount: number, currencyLabel: string) => {
	const prefix = currencyLabel === 'Dolares' ? '$/' : 'S/';
	return `${prefix}${amountFormatter.format(amount)}`;
};

export const PaymentApplicationManageOperationContainer = () => {
	const {
		operationNumber,
		currencyLabel,
		operationAmount,
		codigoFideicomiso,
		setCodigoFideicomiso,
		clientSearch,
		selectedCandidate,
		selectedClients,
		clientOptions,
		isSearchingClients,
		isLoadingAssignment,
		remainingAmount,
		totalAssigned,
		progressPercentage,
		allocationErrors,
		canContinue,
		handleBack,
		handleCandidateChange,
		handleCandidateInputChange,
		addSelectedClient,
		removeSelectedClient,
		updateAssignedAmount,
		handleContinue,
	} = usePaymentApplicationManageOperation();

	const isComplete = remainingAmount === 0 && totalAssigned > 0;
	const progressColor = isComplete ? '#56A93F' : '#D91B5C';
	const progressStatusLabel = isComplete
		? 'Monto completo'
		: `Faltan ${formatCurrency(Math.max(remainingAmount, 0), currencyLabel)}`;

	const allocationColumns = useMemo<AdaptiveDataTableColumn<(typeof selectedClients)[number]>[]>(
		() => [
			{
				key: 'index',
				label: 'N°',
				align: 'center',
				minWidth: 72,
				headerSx: { backgroundColor: '#EAF4FF', color: '#4474B5' },
				render: (_, index) => <span className='font-medium text-[#5F7190]'>{index + 1}</span>,
			},
			{
				key: 'cliente',
				label: 'Cliente',
				align: 'left',
				minWidth: 360,
				headerSx: { backgroundColor: '#EAF4FF', color: '#4474B5' },
				render: (row) => {
					const secondaryLabel = row.libreria || row.nombreFideicomiso || '';
					return (
						<div>
							<p className='font-semibold text-[#14205B]'>{row.nombreCliente}</p>
							{secondaryLabel ? (
								<p className='text-xs text-[#7A8BA8]'>{secondaryLabel}</p>
							) : null}
						</div>
					);
				},
			},
			{
				key: 'agenteRetencion',
				label: 'Agente de retención',
				align: 'center',
				minWidth: 220,
				headerSx: { backgroundColor: '#EAF4FF', color: '#4474B5' },
				render: (row) => (
					<span className='font-medium text-[#14205B]'>{row.agenteRetencion ? 'Si' : 'No'}</span>
				),
			},
			{
				key: 'importe',
				label: 'Importe',
				align: 'center',
				minWidth: 240,
				headerSx: { backgroundColor: '#EAF4FF', color: '#4474B5' },
				render: (row) => (
					<div className='mx-auto max-w-[220px]'>
						{/* <NumericFormat
							value={row.importeAsignado || ''}
							prefix={currencyLabel === 'Dolares' ? '$/' : 'S/'}
							thousandSeparator
							decimalScale={2}
							fixedDecimalScale
							allowNegative={false}
							onValueChange={(values) =>
								updateAssignedAmount(row.allocationId, values.floatValue)
							}
							customInput={TextField}
							size='small'
							fullWidth
							error={Boolean(allocationErrors[row.allocationId])}
							helperText={
								allocationErrors[row.allocationId] ||
								`Máximo permitido: ${formatCurrency(
									Math.max(operationAmount - (totalAssigned - row.importeAsignado), 0),
									currencyLabel
								)}`
							}
							sx={{
								'& .MuiOutlinedInput-root': {
									borderRadius: '10px',
									backgroundColor: '#FFFFFF',
									'& fieldset': { borderColor: '#4474B5' },
									'&:hover fieldset': { borderColor: '#1164E7' },
									'&.Mui-focused fieldset': { borderColor: '#1164E7' },
								},
							}}
						/> */}
					</div>
				),
			},
			{
				key: 'accion',
				label: 'Acción',
				align: 'center',
				minWidth: 96,
				headerSx: { backgroundColor: '#EAF4FF', color: '#4474B5' },
				render: (row) => (
					<div className='flex justify-center'>
						<IconButton
							size='small'
							onClick={() => removeSelectedClient(row.allocationId)}
							sx={{ color: '#E23D6B' }}
						>
							<TrashIcon sx={{ fontSize: 18 }} />
						</IconButton>
					</div>
				),
			},
		],
		[
			allocationErrors,
			currencyLabel,
			operationAmount,
			removeSelectedClient,
			totalAssigned,
			updateAssignedAmount,
		]
	);

	return (
		<div className='w-full space-y-5 pt-5'>
			<section className='rounded-[18px] border border-[#C9DCF6] bg-white px-6 py-6 shadow-[0_10px_30px_rgba(17,100,231,0.05)]'>
				<div className='flex flex-col gap-6'>
					<div className='flex flex-col gap-4 border-b border-[#E4ECF7] pb-6'>
						<div className='space-y-4'>
							<button
								type='button'
								onClick={handleBack}
								className='inline-flex items-center gap-2 text-sm font-semibold text-[#14205B]'
							>
								<BackArrow sx={{ fontSize: 18 }} />
								<span>Gestionar operación #{operationNumber}</span>
							</button>
							<div className='flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between'>
								<div className='space-y-1'>
									<p className='text-sm font-medium text-[#7A8BA8]'>Importe total</p>
									<p className='text-[22px] font-semibold leading-none text-[#1164E7]'>
										{formatCurrency(operationAmount, currencyLabel)}
									</p>
								</div>
								<span
									className='w-fit rounded-full px-3 py-1 text-xl font-semibold'
									style={{
										backgroundColor: isComplete ? '#E8F7EC' : '#FCE9EE',
										color: isComplete ? '#14813B' : '#D91B5C',
									}}
								>
									{progressStatusLabel}
								</span>
							</div>
						</div>
					</div>

					<div className='space-y-3 border-b border-[#E4ECF7] pb-6'>
						<div className='h-[7px] w-full overflow-hidden rounded-full bg-[#E5EAF4]'>
							<div
								className='h-full rounded-full transition-all duration-300'
								style={{
									width: `${progressPercentage}%`,
									backgroundColor: progressColor,
								}}
							/>
						</div>
					</div>

					<div className='space-y-4'>
						<div>
							<h2 className='text-xl font-semibold text-[#14205B]'>Seleccionar y asignar monto a clientes</h2>
							<p className='mt-1 text-sm text-[#5F7190]'>
								Busca clientes por número o nombre y distribuye el monto neto antes de continuar.
							</p>
						</div>

						<div className='grid gap-4 lg:grid-cols-[260px_minmax(0,1fr)_140px] lg:items-end'>
							<div className='space-y-1'>
								<label className='text-sm font-medium text-[#5F7190]'>N° de fideicomiso</label>
								<TextField
									value={codigoFideicomiso}
									onChange={(event) => setCodigoFideicomiso(event.target.value)}
									placeholder='Buscar'
									autoComplete='off'
									fullWidth
									sx={{
										'& .MuiOutlinedInput-root': {
											height: 50,
											borderRadius: '10px',
											backgroundColor: 'white',
											'& fieldset': { borderColor: '#4474B5' },
											'&:hover fieldset': { borderColor: '#1164E7' },
											'&.Mui-focused fieldset': { borderColor: '#1164E7' },
										},
										'& .MuiInputBase-input': {
											fontSize: '14px',
											paddingY: '0px',
										},
									}}
								/>
							</div>
							<div className='space-y-1'>
								<label className='text-sm font-medium text-[#5F7190]'>Cliente</label>
								<Autocomplete<PaymentApplicationClient, false, false, false>
									openOnFocus
									options={clientOptions}
									filterOptions={(options) => options}
									loading={isSearchingClients}
									value={selectedCandidate}
									inputValue={clientSearch}
									onChange={handleCandidateChange}
									onInputChange={handleCandidateInputChange}
									getOptionLabel={(option) => option.etiquetaVisible}
									isOptionEqualToValue={(option, value) =>
										option.codigoCliente === value.codigoCliente &&
										option.codigoFideicomiso === value.codigoFideicomiso
									}
									noOptionsText='Sin coincidencias'
									renderOption={(props, option) => (
										<li {...props} key={`${option.codigoCliente}-${option.codigoFideicomiso}`}>
											<div className='flex flex-col'>
												<span className='text-sm font-medium text-[#14205B]'>
													{option.etiquetaVisible}
												</span>
												<span className='text-xs text-[#5F7190]'>
													{option.totalDocumentosPendientes} documentos pendientes | {formatCurrency(option.saldoPendienteTotal, currencyLabel)}
												</span>
											</div>
										</li>
									)}
									renderInput={(params) => (
										<TextField
											{...params}
											placeholder='Seleccione cliente'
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
													height: 50,
													borderRadius: '10px',
													backgroundColor: 'white',
													'& fieldset': { borderColor: '#4474B5' },
													'&:hover fieldset': { borderColor: '#1164E7' },
													'&.Mui-focused fieldset': { borderColor: '#1164E7' },
												},
												'& .MuiInputBase-input': {
													fontSize: '14px',
													paddingY: '0px',
												},
											}}
										/>
									)}
								/>
							</div>
							<button
								type='button'
								onClick={addSelectedClient}
								disabled={!selectedCandidate}
								className='h-[50px] rounded-[12px] bg-[#1164E7] px-5 text-sm font-semibold text-white transition hover:bg-[#0E57CB] disabled:cursor-not-allowed disabled:bg-[#B4C9EB]'
							>
								Agregar
							</button>
						</div>

						{isLoadingAssignment ? (
							<div className='flex items-center justify-center py-10'>
								<CircularProgress size={24} />
							</div>
						) : (
							<AdaptiveDataTable
								data={selectedClients}
								columns={allocationColumns}
								rowKey={(row) => row.allocationId}
								emptyTitle='Sin clientes agregados'
								emptyDescription='Agrega uno o varios clientes para distribuir el importe de la operación.'
								classNameTable='min-w-[1000px]'
								maxHeight={360}
								autoHeightThreshold={5}
								stickyHeader
							/>
						)}
					</div>

					<div className='flex flex-col-reverse gap-3 pt-2 lg:flex-row lg:justify-center'>
						<button
							type='button'
							onClick={handleBack}
							className='h-[52px] min-w-[180px] rounded-[14px] border border-[#1164E7] bg-white px-6 text-base font-semibold text-[#1164E7] transition hover:bg-[#F3F8FF]'
						>
							Cancelar
						</button>
						<button
							type='button'
							onClick={handleContinue}
							disabled={!canContinue}
							className='h-[52px] min-w-[180px] rounded-[14px] bg-[#1164E7] px-6 text-base font-semibold text-white transition hover:bg-[#0E57CB] disabled:cursor-not-allowed disabled:bg-[#B4C9EB]'
						>
							Continuar
						</button>
					</div>
				</div>
			</section>
		</div>
	);
};