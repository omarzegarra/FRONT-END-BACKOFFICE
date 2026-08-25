'use client';

import { Control, useWatch } from "react-hook-form";
import { PaymentMassProcessingFiltersForm } from "../interfaces/payment-mass-processing.interface";
import { BancoFilterResponse, CuentaBancariaFilterResponse } from "../interfaces/response/payment-mass-processing-filter.interface";
import { useMemo } from "react";
import { useDropzone } from 'react-dropzone';
import { toast } from "react-toastify";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";

const MAX_FILES = 1;
const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024;

interface PaymentMassProcessingBulkUploadModalProps {
	open: boolean;
	onClose: () => void;
	control: Control<PaymentMassProcessingFiltersForm>;
	bancos: BancoFilterResponse[];
	cuentas: CuentaBancariaFilterResponse[];
	isLoadingBancos: boolean;
	isLoadingCuentas: boolean;
	usarPlantillaActual: boolean;
	onToggleUsarPlantillaActual: (checked: boolean) => void;
	files: File[];
	onAppendFiles: (files: File[]) => void;
	onRemoveFile: (file: File) => void;
	onSubmit: () => void;
	isPending: boolean;
	isSelectionReady: boolean;
	acceptedExtensionsLabel: string;
	isPdfOnly: boolean;
}

const formatFileSize = (size: number) => {
	if (size >= 1024 * 1024) {
		return `${(size / (1024 * 1024)).toFixed(1)}MB`;
	}

	return `${Math.max(1, Math.round(size / 1024))}KB`;
};

const buildAcceptMap = (
	usarPlantillaActual: boolean,
	isPdfOnly: boolean
): Record<string, string[]> => {
	if (usarPlantillaActual) {
		return {
			'application/vnd.ms-excel': ['.xls'],
			'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
		};
	}

	if (isPdfOnly) {
		return {
			'application/pdf': ['.pdf'],
		};
	}

	return {
		'application/vnd.ms-excel': ['.xls'],
		'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
		'text/csv': ['.csv'],
		'application/csv': ['.csv'],
	};
};

export const PaymentMassProcessingBulkUploadModal = ({
	open,
	onClose,
	control,
	bancos,
	cuentas,
	isLoadingBancos,
	isLoadingCuentas,
	usarPlantillaActual,
	onToggleUsarPlantillaActual,
	files,
	onAppendFiles,
	onRemoveFile,
	onSubmit,
	isPending,
	isSelectionReady,
	acceptedExtensionsLabel,
	isPdfOnly,
}: PaymentMassProcessingBulkUploadModalProps) => {
	const selectedBank = useWatch({
		control,
		name: 'banco',
	});
	const accept = useMemo(
		() => buildAcceptMap(usarPlantillaActual, isPdfOnly),
		[isPdfOnly, usarPlantillaActual]
	);

	const { getRootProps, getInputProps, isDragActive } = useDropzone({
		accept,
		disabled: !isSelectionReady || isPending,
		multiple: false,
		maxFiles: MAX_FILES,
		maxSize: MAX_FILE_SIZE_BYTES,
		onDropAccepted: (acceptedFiles) => {
			onAppendFiles(acceptedFiles);
		},
		onDropRejected: (fileRejections) => {
			if (!fileRejections.length) {
				return;
			}

			const firstRejection = fileRejections[0];
			const tooLarge = firstRejection.errors.some(
				(error) => error.code === 'file-too-large'
			);
			const tooManyFiles = fileRejections.some((rejection) =>
				rejection.errors.some((error) => error.code === 'too-many-files')
			);

			if (tooManyFiles) {
				toast.error('Solo puedes cargar un archivo por carga.');
				return;
			}

			if (tooLarge) {
				toast.error('Cada archivo debe pesar como maximo 10MB.');
				return;
			}

			toast.error(
				`Formato no permitido. Usa archivos ${acceptedExtensionsLabel}.`
			);
		},
	});

	return (
		<CustomModal
			open={open}
			onClose={onClose}
			width='760px'
			className='rounded-[24px] p-0'
			// hideCloseButton
		>
			<div className='max-h-[calc(100vh-64px)] overflow-y-auto px-6 py-6'>
				{/* <button
					type='button'
					onClick={onClose}
					disabled={isPending}
					className='absolute right-4 top-4 inline-flex h-[30px] w-[30px] items-center justify-center rounded-full border border-[#14205B] text-[#14205B] transition hover:bg-[#F5F8FF] disabled:cursor-not-allowed disabled:opacity-60'
				>
					<span className='text-[30px] leading-none'>×</span>
				</button> */}

				<div className='flex items-start justify-between gap-4 pr-16'>
					<div>
						<h2 className='text-[24px] font-semibold text-[#14205B]'>
							Carga masiva de operaciones
						</h2>
						<p className='mt-2 text-sm text-[#6B7A99]'>
							Carga un archivo segun el banco y la cuenta bancaria seleccionada.
						</p>
					</div>
				</div>

				<div className='mt-8 grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2'>
					<CustomSelectForms
						name='banco'
						label='Banco'
						control={control}
						width='100%'
						options={bancos.map((item) => ({
							value: String(item.codigo),
							label: item.descripcion,
						}))}
						disabledDefaultValue={false}
						// placeholder='Seleccione'
						labelClassName='mb-1 block'
						isLoading={isLoadingBancos}
					/>
					<CustomSelectForms
						name='cuentaBancaria'
						label='Cuenta bancaria'
						control={control}
						width='100%'
						options={cuentas.map((item) => ({
							value: String(item.codigo),
							label: item.descripcion,
						}))}
						disabledDefaultValue={false}
						// placeholder='Seleccione'
						labelClassName='mb-1 block'
						isLoading={isLoadingCuentas}
						disabled={!selectedBank || isLoadingBancos}
					/>
					<div className='flex flex-col justify-end'>
						<label className='mb-2 text-sm font-medium text-[#23314D]'>Formato</label>
						<label className='inline-flex items-center gap-3 rounded-[12px] border border-[#D8E6FB] bg-[#F8FBFF] px-4 py-3 text-sm text-[#23314D]'>
							<input
								type='checkbox'
								checked={usarPlantillaActual}
								onChange={(event) =>
									onToggleUsarPlantillaActual(event.target.checked)
								}
								className='h-4 w-4 accent-[#1164E7]'
								disabled={isPending}
							/>
							<span>Usar plantilla actual</span>
						</label>
						<p className='mt-2 text-xs text-[#6B7A99]'>
							{usarPlantillaActual
								? 'Se validara con la plantilla interna actual.'
								: 'Se validara segun el banco seleccionado.'}
						</p>
					</div>
				</div>

				<div className='mt-6'>
					<div
						{...getRootProps()}
						className={`rounded-[18px] border border-dashed px-6 py-10 transition ${!isSelectionReady
							? 'cursor-not-allowed border-[#D5DBE8] bg-[#F7F8FC] text-[#A0ABC0]'
							: isDragActive
								? 'border-[#1164E7] bg-[#F0F6FF]'
								: 'cursor-pointer border-[#C9D4EA] bg-white hover:border-[#1164E7] hover:bg-[#F8FBFF]'
							}`}
					>
						<input {...getInputProps()} />
						<div className='flex flex-col items-center text-center'>
							<div className='flex h-14 w-14 items-center justify-center rounded-full bg-[#F0F6FF] text-[#1164E7]'>
								{/* <UploadFileRounded sx={{ fontSize: 30 }} /> */}
							</div>
							<p className='mt-5 text-[18px] font-semibold text-[#14205B]'>
								{isSelectionReady
									? 'Arrastra un archivo aqui o haz clic para seleccionar'
									: 'Selecciona banco y cuenta para habilitar la carga'}
							</p>
							<p className='mt-2 text-sm text-[#7A88A8]'>
								Formato: {acceptedExtensionsLabel}. Max. 10MB.
							</p>
						</div>
					</div>
				</div>

				<div className='mt-5 space-y-3'>
					{files.map((file) => (
						<div
							key={`${file.name}-${file.size}-${file.lastModified}`}
							className='flex items-center justify-between gap-4 rounded-[16px] border border-[#E7EEF9] bg-white px-4 py-4'
						>
							<div className='flex min-w-0 items-center gap-3'>
								<div className='flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] border border-[#D8E6FB] bg-[#F8FBFF] text-[#1164E7]'>
									{/* <InsertDriveFileOutlined /> */}
								</div>
								<div className='min-w-0'>
									<p className='truncate text-sm font-medium text-[#23314D]'>
										{file.name}
									</p>
									<p className='text-sm text-[#7A88A8]'>
										{formatFileSize(file.size)}
									</p>
								</div>
							</div>
							<button
								type='button'
								onClick={() => onRemoveFile(file)}
								disabled={isPending}
								className='inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#FF2D55] transition hover:bg-[#FFF1F4] disabled:cursor-not-allowed disabled:opacity-60'
							>
								{/* <DeleteOutlineRounded /> */}
							</button>
						</div>
					))}
				</div>

				<div className='mt-8 flex flex-col gap-4 sm:flex-row sm:justify-end'>
					<button
						type='button'
						onClick={onClose}
						disabled={isPending}
						className='inline-flex h-[48px] items-center justify-center rounded-[12px] border border-[#1164E7] px-8 text-base font-semibold text-[#1164E7] transition hover:bg-[#F5F8FF] disabled:cursor-not-allowed disabled:opacity-60'
					>
						Cancelar
					</button>
					<button
						type='button'
						onClick={onSubmit}
						disabled={isPending || !isSelectionReady || files.length === 0}
						className='inline-flex h-[48px] items-center justify-center rounded-[12px] bg-[#1164E7] px-8 text-base font-semibold text-white transition hover:bg-[#0E57CB] disabled:cursor-not-allowed disabled:bg-[#AFC9F5]'
					>
						{isPending ? 'Cargando...' : 'Cargar'}
					</button>
				</div>
			</div>
		</CustomModal>
	);
};