import { useRef } from 'react';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { useModalMassRegistration } from './useModalMassRegistration';
import { FormProvider } from 'react-hook-form';
import { BoxDropzoneController, BoxDropzoneControllerHandle } from '@ui/BoxDropzoneController/BoxDropzoneController';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { Tooltip, TableRow } from '@mui/material';
import { CircleCheckIcon, WarningIcon } from '@global/icons';
import { XCircleIcon } from '@heroicons/react/24/outline';
import { CustomTableContainer } from '@ui/Atoms/Table/CustomTableContainer';
import { CustomTableHead } from '@ui/Atoms/Table/CustomTableHead';
import { CustomTableBody } from '@ui/Atoms/Table/CustomTableBody';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';
import { IPreconfirmarMasivoItem } from '../../../interfaces/register-orders.interface';

interface IModalMassRegistrationProps {
	isOpen: boolean;
	onClose: () => void;
}

// Nacional (PER) siempre Nuam, Extranjero (USA) siempre Viewtrade/Canaccord (mismo criterio de
// negocio que ModalManageOrder.tsx) — la moneda de la columna "Operación" se deriva del broker,
// ya que PreconfirmarMasivoItem no trae mercado/moneda por separado.
const CURRENCY_BY_BROKER: Record<string, string> = {
	Nuam: 'S/',
	Viewtrade: '$',
	Canaccord: '$',
};

const OperacionCell = ({ item }: { item: IPreconfirmarMasivoItem }) => {
	const isCompra = item.tipoOrden === 'C';
	const currency = CURRENCY_BY_BROKER[item.broker] ?? 'S/';
	const qty = Number(item.cantidad).toLocaleString('en-US');
	// Precio de mercado: el Excel no trae precio para estas filas -> PreconfirmarMasivoItem.precio
	// llega null desde el backend. Sin este chequeo, el template literal interpola "null" tal cual
	// (texto literal "S/null"), leyéndose como si el tipo de precio no se hubiera guardado. Mismo
	// criterio ya confirmado por diseño/Figma para la tabla principal (RowRegisterOrders.tsx,
	// 2026-08-19): mostrar "MERCADO" en vez de moneda+precio. Number(null) === 0, así que el mismo
	// chequeo cubre tanto null (preview, este caso) como 0 (orden ya persistida).
	const isMarketPrice = Number(item.precio) === 0;
	return (
		<span className='text-sm'>
			<strong style={{ color: isCompra ? '#12AC59' : '#D32F2F' }}>{item.tipoOrden}</strong>
			{` ${qty} ${item.emisor} @ ${isMarketPrice ? 'MERCADO' : `${currency}${item.precio}`}`}
		</span>
	);
};

const ValidacionCell = ({ item }: { item: IPreconfirmarMasivoItem }) => {
	if (!item.tieneAdvertencias) {
		return <CircleCheckIcon sx={{ fontSize: 22 }} />;
	}
	return (
		<Tooltip
			arrow
			title={
				<div className='py-1'>
					<p className='font-semibold mb-1'>
						{item.advertencias.length} advertencia{item.advertencias.length > 1 ? 's' : ''}
					</p>
					{item.advertencias.map((advertencia, index) => (
						<p key={index}>{advertencia.mensaje}</p>
					))}
				</div>
			}>
			<span className='inline-flex cursor-default'>
				<WarningIcon sx={{ fontSize: 22 }} fill='#F57F17' />
			</span>
		</Tooltip>
	);
};

export const ModalMassRegistration = ({
	isOpen,
	onClose,
}: IModalMassRegistrationProps) => {
	const {
		formMassRegistration,
		step,
		file,
		handleValidate,
		handleConfirm,
		handleCancel,
		handleUploadAgain,
		isValidating,
		isConfirming,
		previewItems,
		filasValidas,
		filasConObservacion,
		fieldErrors,
	} = useModalMassRegistration(onClose);

	const dropzoneRef = useRef<BoxDropzoneControllerHandle>(null);

	return (
		<CustomModal
			open={isOpen}
			onClose={handleCancel}
			width={step === 'preview' ? '832px' : '612px'}>
			<div className='px-5 pt-3 pb-6'>
				<h3 className='text-2xl font-bold text-[#14205B]'>Registro Masivo</h3>

				{step === 'select' && (
					<FormProvider {...formMassRegistration}>
						<form className='mt-5 flex flex-col gap-5'>
							{/* BoxDropzoneController ya renderiza el recuadro "Arrastra o sube tus archivos"
							   solo mientras no hay archivo, y la fila del archivo (nombre/tamaño/tacho) apenas
							   se adjunta uno — no hace falta ningún estado propio para alternar entre ambas
							   vistas. */}
							<BoxDropzoneController
								ref={dropzoneRef}
								variant='secondary'
								name='files'
								maxFiles={1}
								accept='xlsx'
							/>
							<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
								<CustomButton
									variant='outline'
									sizes='sm'
									type='button'
									className='h-14'
									onClick={handleCancel}>
									Cancelar
								</CustomButton>
								{!file ? (
									<CustomButton
										variant='primary'
										sizes='sm'
										type='button'
										className='h-14'
										onClick={() => dropzoneRef.current?.open()}>
										Cargar
									</CustomButton>
								) : (
									<CustomButton
										variant='primary'
										sizes='sm'
										type='button'
										className='h-14'
										disabled={isValidating}
										onClick={handleValidate}>
										{isValidating ? 'Validando...' : 'Validar'}
									</CustomButton>
								)}
							</div>
						</form>
					</FormProvider>
				)}

				{step === 'errors' && (
					<FormProvider {...formMassRegistration}>
						<div className='mt-5 flex flex-col gap-5'>
							{/* Mismo BoxDropzoneController del paso "select" — el archivo ya adjunto se sigue
							   mostrando arriba del bloque de errores, igual que en el Figma "Upload file-3". */}
							<BoxDropzoneController
								ref={dropzoneRef}
								variant='secondary'
								name='files'
								maxFiles={1}
								accept='xlsx'
							/>
							<div
								className='rounded-[10px] px-4 py-3 flex flex-col gap-2'
								style={{ backgroundColor: '#FCE4EC' }}>
								<div className='flex items-center gap-2'>
									<XCircleIcon className='h-5 w-5 shrink-0' style={{ color: '#D32F2F' }} />
									<p className='font-semibold text-sm' style={{ color: '#D32F2F' }}>
										El archivo contiene {fieldErrors.length} error
										{fieldErrors.length > 1 ? 'es' : ''}
									</p>
								</div>
								<ul className='list-disc pl-9'>
									{fieldErrors.map((error, index) => (
										<li key={index} className='text-sm' style={{ color: '#D32F2F' }}>
											{`Fila ${error.fila}`}
											{error.campo ? ` | ${error.campo}` : ''}
											{` | ${error.detalle}`}
										</li>
									))}
								</ul>
							</div>
							<CustomButton
								variant='primary'
								sizes='sm'
								type='button'
								className='h-14'
								onClick={handleUploadAgain}>
								Subir de nuevo
							</CustomButton>
						</div>
					</FormProvider>
				)}

				{step === 'preview' && (
					<div className='mt-5 flex flex-col gap-5'>
						<div className='grid grid-cols-2 gap-4'>
							<div className='rounded-[10px] px-4 py-3' style={{ backgroundColor: '#E7F7EE' }}>
								<p className='text-sm font-medium' style={{ color: '#12AC59' }}>Filas válidas</p>
								<p className='text-2xl font-bold' style={{ color: '#12AC59' }}>{filasValidas}</p>
							</div>
							<div className='rounded-[10px] px-4 py-3' style={{ backgroundColor: '#FFF8E1' }}>
								<p className='text-sm font-medium' style={{ color: '#F57F17' }}>Filas con observación</p>
								<p className='text-2xl font-bold' style={{ color: '#F57F17' }}>{filasConObservacion}</p>
							</div>
						</div>

						<CustomTableContainer data={previewItems}>
							<CustomTableHead>
								<TableRow>
									<CustomTableCell align='center'>Código del cliente</CustomTableCell>
									<CustomTableCell align='center'>Broker</CustomTableCell>
									<CustomTableCell align='center'>Operación</CustomTableCell>
									<CustomTableCell align='center' width='110px'>Validación</CustomTableCell>
								</TableRow>
							</CustomTableHead>
							<CustomTableBody>
								{previewItems.map((item, index) => (
									<TableRow key={index}>
										<CustomTableCell align='center'>{item.codigoCliente}</CustomTableCell>
										<CustomTableCell align='center'>{item.broker}</CustomTableCell>
										<CustomTableCell align='center'>
											<OperacionCell item={item} />
										</CustomTableCell>
										<CustomTableCell align='center'>
											<ValidacionCell item={item} />
										</CustomTableCell>
									</TableRow>
								))}
							</CustomTableBody>
						</CustomTableContainer>

						<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
							<CustomButton
								variant='outline'
								sizes='sm'
								type='button'
								className='h-14'
								onClick={handleCancel}>
								Cancelar
							</CustomButton>
							<CustomButton
								variant='primary'
								sizes='sm'
								type='button'
								className='h-14'
								disabled={isConfirming}
								onClick={handleConfirm}>
								{isConfirming ? 'Confirmando...' : 'Confirmar carga'}
							</CustomButton>
						</div>
					</div>
				)}
			</div>
		</CustomModal>
	);
};
