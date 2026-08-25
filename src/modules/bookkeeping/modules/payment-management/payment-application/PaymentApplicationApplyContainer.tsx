'use client';

import { SunatExchangeRateCard } from "@global/components/SunatExchangeRateCard";
import { Accordion, AccordionDetails, AccordionSummary, Autocomplete, CircularProgress, IconButton, TextField } from "@mui/material";
import { AdaptiveDataTable, AdaptiveDataTableColumn } from "@ui/Atoms/Table/AdaptiveDataTable";
import { useMemo, useState } from "react";
import { PaymentApplicationClient } from "./interfaces/response/payment-application-client.interface";
import { TrashIcon, WarningIcon } from "@global/icons";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { ButtonSpinner } from "@ui/Atoms/ButtonSpinner/ButtonSpinner";
import { usePaymentApplicationApply } from "./hook/usePaymentApplicationApply";

const amountFormatter = new Intl.NumberFormat('es-PE', {
	minimumFractionDigits: 2,
	maximumFractionDigits: 2,
});

const formatCurrency = (amount: number, currencyLabel: string) => {
	const prefix = currencyLabel === 'Dolares' ? '$/' : 'S/';
	return `${prefix}${amountFormatter.format(amount)}`;
};

const convertUsingVenta = (amount: number, currencyLabel: string, venta?: number) => {
	if (!venta || !Number.isFinite(venta) || venta <= 0) {
		return null;
	}

	if (currencyLabel === 'Dolares') {
		return {
			amount: amount * venta,
			currency: 'Soles',
			label: 'Equivalente hoy en soles',
		};
	}

	return {
		amount: amount / venta,
		currency: 'Dolares',
		label: 'Equivalente hoy en dólares',
	};
};

const toCents = (value: number) => Math.round((value + Number.EPSILON) * 100);

export const PaymentApplicationApplyContainer = () => {
	const [openConfirmModal, setOpenConfirmModal] = useState(false);
	const {
		draft,
		isCreditBalanceSource,
		codigoFideicomiso,
		clientSearch,
		selectedCandidate,
		clientOptions,
		isSearchingClients,
		isLoadingAssignment,
		isLoadingClientDocuments,
		totalApplied,
		remainingAmount,
		progressPercentage,
		clientes,
		tipoCambioInfo,
		expanded,
		isApplying,
		canApply,
		setCodigoFideicomiso,
		handleBack,
		handleCandidateChange,
		handleCandidateInputChange,
		addSelectedClient,
		removeSelectedClient,
		toggleExpanded,
		updateDocumentSelection,
		updateAllDocumentSelection,
		updateDocumentAbono,
		handleApply,
	} = usePaymentApplicationApply();

	const conversionInfo = useMemo(() => {
		if (!draft || !tipoCambioInfo) {
			return null;
		}
		return convertUsingVenta(draft.importeDepositado, draft.moneda, tipoCambioInfo.venta);
	}, [draft, tipoCambioInfo]);

	const documentColumns = useMemo<
		AdaptiveDataTableColumn<(typeof clientes)[number]['documentos'][number]>[]
	>(
		() => [
			{
				key: 'tipoDocumento',
				label: 'Tipo documento',
				align: 'center',
				minWidth: 170,
				headerSx: { backgroundColor: '#EAF4FF', color: '#4474B5' },
				render: (row) => row.tipoDocumento,
			},
			{
				key: 'numeroDocumento',
				label: 'N° Documento',
				align: 'center',
				minWidth: 180,
				headerSx: { backgroundColor: '#EAF4FF', color: '#4474B5' },
				render: (row) => row.numeroDocumento,
			},
			{
				key: 'concepto',
				label: 'Concepto',
				align: 'left',
				minWidth: 280,
				headerSx: { backgroundColor: '#EAF4FF', color: '#4474B5' },
				render: (row) => row.concepto || '-',
			},
			{
				key: 'fechaEmision',
				label: 'Fecha Emisión',
				align: 'center',
				minWidth: 130,
				headerSx: { backgroundColor: '#EAF4FF', color: '#4474B5' },
				render: (row) => row.fechaEmision,
			},
			{
				key: 'importeFactura',
				label: 'Importe factura',
				align: 'right',
				minWidth: 150,
				headerSx: { backgroundColor: '#EAF4FF', color: '#4474B5' },
				render: (row) => formatCurrency(row.importeFactura, row.moneda || draft?.moneda || 'Soles'),
			},
			{
				key: 'importeActual',
				label: 'Saldo pendiente',
				align: 'right',
				minWidth: 150,
				headerSx: { backgroundColor: '#EAF4FF', color: '#4474B5' },
				render: (row) => formatCurrency(row.importeActual, row.moneda || draft?.moneda || 'Soles'),
			},
			{
				key: 'abono',
				label: 'Abono',
				align: 'center',
				minWidth: 240,
				headerSx: { backgroundColor: '#EAF4FF', color: '#4474B5' },
				render: () => null,
			},
		],
		[draft?.moneda]
	);

	if (!draft) {
		return null;
	}

	return (
		<div className='w-full space-y-5 pt-5'>
			<section className='rounded-[18px] border border-[#C9DCF6] bg-white px-6 py-6 shadow-[0_10px_30px_rgba(17,100,231,0.05)]'>
				<div className='flex flex-col gap-6'>
					<div className='relative space-y-4 border-b border-[#E4ECF7] pb-6'>
						<button
							type='button'
							onClick={handleBack}
							className='relative z-20 inline-flex items-center gap-2 text-sm font-semibold text-[#14205B]'
						>
							{/* <ArrowBackOutlinedIcon sx={{ fontSize: 18 }} /> */}
							<span>{isCreditBalanceSource ? 'Aplicar devolución' : 'Aplicar pago'}</span>
						</button>
						<div className='flex flex-col gap-3'>
							<div className='relative z-10 -mt-2 flex justify-start lg:-mt-14 lg:justify-end'>
								<div className='w-full lg:w-auto lg:flex-none'>
									<SunatExchangeRateCard tipoCambioInfo={tipoCambioInfo} className='lg:w-[360px]' />
								</div>
							</div>
							<div className='flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between'>
								<div className='space-y-1'>
									<p className='text-sm font-medium text-[#7A8BA8]'>Monto neto</p>
									<p className='text-[22px] font-semibold leading-none text-[#1164E7]'>
										{formatCurrency(draft.importeDepositado, draft.moneda)}
									</p>
								</div>
								{conversionInfo ? (
									<div className='sm:text-right'>
										<p className='text-xs font-medium uppercase tracking-[0.04em] text-[#7A8BA8]'>{conversionInfo.label}</p>
										<p className='mt-1 text-[22px] font-semibold leading-none text-[#14205B]'>
											{formatCurrency(conversionInfo.amount, conversionInfo.currency)}
										</p>
									</div>
								) : null}
							</div>
						</div>
					</div>

					<div className='space-y-3 border-b border-[#E4ECF7] pb-6'>
						<div className='h-[7px] w-full overflow-hidden rounded-full bg-[#E5EAF4]'>
							<div
								className='h-full rounded-full transition-all duration-300'
								style={{
									width: `${progressPercentage}%`,
									backgroundColor: toCents(remainingAmount) === 0 && totalApplied > 0 ? '#56A93F' : '#D91B5C',
								}}
							/>
						</div>
						<div className='flex justify-end'>
							<span
								className='w-fit rounded-full px-3 py-1 text-sm font-semibold'
								style={{
									backgroundColor: toCents(remainingAmount) === 0 && totalApplied > 0 ? '#E8F7EC' : '#FCE9EE',
									color: toCents(remainingAmount) === 0 && totalApplied > 0 ? '#14813B' : '#D91B5C',
								}}
							>
								{toCents(remainingAmount) === 0 && totalApplied > 0
									? 'Monto completo'
									: `Faltan ${formatCurrency(Math.max(remainingAmount, 0), draft.moneda)}`}
							</span>
						</div>
					</div>

					<div className='space-y-4 border-b border-[#E4ECF7] pb-6'>
						<div>
							<h2 className='text-xl font-semibold text-[#14205B]'>Seleccionar cliente</h2>
							<p className='mt-1 text-sm text-[#5F7190]'>
								{isCreditBalanceSource
									? 'Usa el saldo disponible para seleccionar clientes y aplicar nuevas facturas.'
									: 'Busca el cliente y agrégalo para cargar de inmediato sus facturas pendientes.'}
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
										'& .MuiInputBase-input': { fontSize: '14px', paddingY: '0px' },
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
												<span className='text-sm font-medium text-[#14205B]'>{option.etiquetaVisible}</span>
												<span className='text-xs text-[#5F7190]'>
													{option.totalDocumentosPendientes} documentos pendientes | {formatCurrency(option.saldoPendienteTotal, draft.moneda)}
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
												'& .MuiInputBase-input': { fontSize: '14px', paddingY: '0px' },
											}}
										/>
									)}
								/>
							</div>
							<button
								type='button'
								onClick={() => void addSelectedClient()}
								disabled={!selectedCandidate || isLoadingClientDocuments}
								className='h-[50px] rounded-[12px] bg-[#1164E7] px-5 text-sm font-semibold text-white transition hover:bg-[#0E57CB] disabled:cursor-not-allowed disabled:bg-[#B4C9EB]'
							>
								{isLoadingClientDocuments ? 'Cargando...' : 'Agregar'}
							</button>
						</div>

						{isLoadingAssignment ? (
							<div className='flex items-center justify-center py-10'>
								<CircularProgress size={24} />
							</div>
						) : null}
					</div>

					<div className='space-y-4'>
						{clientes.map((cliente) => {
							const allocationId = `${cliente.codigoCliente}-${cliente.codigoFideicomiso}`;
							const columns = documentColumns.map((column) => {
								if (column.key === 'abono') {
									return {
										...column,
										render: (row: (typeof cliente.documentos)[number]) => (
											<div className='mx-auto max-w-[220px]'>
                                                {/* <NumericFormat
                                                    value={row.abono || ''}
                                                    prefix={(row.moneda || draft.moneda) === 'Dolares' ? '$/' : 'S/'}
                                                    thousandSeparator
                                                    decimalScale={2}
                                                    fixedDecimalScale
                                                    allowNegative={false}
                                                    allowLeadingZeros={false}
                                                    inputMode='decimal'
                                                    isAllowed={({ floatValue }) =>
                                                        floatValue == null || floatValue <= row.saldoPendiente
                                                    }
                                                    disabled={!row.selected}
                                                    onValueChange={(values) =>
                                                        updateDocumentAbono(
                                                                    cliente.codigoCliente,
                                                                    row.referenciaDocumento,
                                                                    values.floatValue,
                                                                    row.saldoPendiente
                                                                )
                                                            }
                                                            customInput={TextField}
                                                            size='small'
                                                            fullWidth
                                                            helperText={`Saldo: ${formatCurrency(row.saldoPendiente, row.moneda || draft.moneda)}`}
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
									};
								}

								return column;
							});

							return (
								<Accordion
									key={allocationId}
									expanded={Boolean(expanded[cliente.codigoCliente])}
									onChange={() => toggleExpanded(cliente.codigoCliente)}
									disableGutters
									sx={{
										border: '1px solid #D8E6FB',
										borderRadius: '16px',
										boxShadow: 'none',
										'&:before': { display: 'none' },
										overflow: 'hidden',
									}}
								>
									<AccordionSummary expandIcon={/*<ExpandMoreIcon sx={{ color: '#1164E7' }} />*/null}>
										<div className='flex w-full flex-col gap-4 lg:flex-row lg:items-start lg:justify-between'>
											<div>
												<p className='text-xl font-semibold text-[#14205B]'>
													{cliente.libreria?.trim()
														? `${cliente.libreria} - ${cliente.nombreCliente}`
														: cliente.nombreCliente}
												</p>
												{/* <p className='mt-1 text-sm text-[#5F7190]'>{cliente.libreria || cliente.nombreFideicomiso}</p> */}
												<p className='mt-2 text-sm text-[#5F7190]'>
													¿Es agente de retención?{' '}
													<span className='font-semibold text-[#14205B]'>
														{cliente.agenteRetencion ? 'Sí' : 'No'}
													</span>
												</p>
											</div>

											<div className='ml-auto flex flex-col items-end gap-3'>
												<div className='text-right'>
													<p className='text-sm text-[#5F7190]'>Monto aplicado</p>
													<p className='text-[18px] font-semibold text-[#1164E7]'>
														{formatCurrency(cliente.totalAbonado, draft.moneda)}
													</p>
												</div>
												<IconButton
													component='div'
													size='small'
													onClick={(event) => {
														event.stopPropagation();
														removeSelectedClient(allocationId);
													}}
													sx={{ color: '#E23D6B' }}
												>
													<TrashIcon sx={{ fontSize: 18 }} />
												</IconButton>
											</div>
										</div>
									</AccordionSummary>
									<AccordionDetails>
										<AdaptiveDataTable
											data={cliente.documentos}
											columns={columns}
											rowKey={(row) => String(row.referenciaDocumento)}
											emptyTitle='Sin documentos pendientes'
											emptyDescription='No existen documentos disponibles para este cliente.'
											classNameTable='min-w-[1100px]'
											maxHeight={360}
											autoHeightThreshold={5}
											stickyHeader
											selection={{
												selectedRowKeys: cliente.documentos
													.filter((documento) => documento.selected)
													.map((documento) => String(documento.referenciaDocumento)),
												onToggleRow: (row, checked) =>
													updateDocumentSelection(cliente.codigoCliente, row.referenciaDocumento, checked),
												onToggleAll: (checked) =>
													updateAllDocumentSelection(cliente.codigoCliente, checked),
												rowLabel: (row) => `Seleccionar documento ${row.numeroDocumento}`,
												selectAllLabel: `Seleccionar todos los documentos de ${cliente.nombreCliente}`,
											}}
										/>
									</AccordionDetails>
								</Accordion>
							);
						})}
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
							onClick={() => setOpenConfirmModal(true)}
							disabled={!canApply || isApplying}
							className='h-[52px] min-w-[180px] rounded-[14px] bg-[#1164E7] px-6 text-base font-semibold text-white transition hover:bg-[#0E57CB] disabled:cursor-not-allowed disabled:bg-[#B4C9EB]'
						>
							{isApplying ? 'Aplicando...' : isCreditBalanceSource ? 'Aplicar devolución' : 'Aplicar pago'}
						</button>
					</div>
				</div>
			</section>

			<CustomModal
				open={openConfirmModal}
				onClose={() => !isApplying && setOpenConfirmModal(false)}
				width='720px'
				className='rounded-[28px] px-8 py-10'
			>
				<div className='flex flex-col items-center text-center'>
					<WarningIcon className='!text-[72px] !text-[#F04D43]' />
					<h3 className='mt-5 text-[40px] font-semibold leading-none text-[#1C2D6B]'>Confirmar</h3>
					<p className='mt-6 text-[18px] text-[#1C2D6B]'>¿Está seguro de aplicar el pago?</p>
					<div className='mt-10 grid w-full max-w-[600px] grid-cols-1 gap-5 lg:grid-cols-2'>
						<button
							type='button'
							onClick={() => setOpenConfirmModal(false)}
							disabled={isApplying}
							className='h-[64px] rounded-[14px] border border-[#1164E7] bg-white px-6 text-[18px] font-semibold text-[#1164E7] transition hover:bg-[#F3F8FF] disabled:cursor-not-allowed disabled:opacity-60'
						>
							Cancelar
						</button>
						<button
							type='button'
							onClick={() => {
								void handleApply();
							}}
							disabled={isApplying}
							className='flex h-[64px] items-center justify-center gap-2 rounded-[14px] bg-[#1164E7] px-6 text-[18px] font-semibold text-white transition hover:bg-[#0E57CB] disabled:cursor-not-allowed disabled:bg-[#B4C9EB]'
						>
							{isApplying ? <ButtonSpinner /> : null}
							<span>{isApplying ? 'Aplicando...' : 'Confirmar'}</span>
						</button>
					</div>
				</div>
			</CustomModal>
		</div>
	);
};