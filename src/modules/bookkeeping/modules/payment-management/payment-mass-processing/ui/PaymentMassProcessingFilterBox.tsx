'use client';

import { Control, useWatch } from "react-hook-form";
import { PaymentMassProcessingFiltersForm } from "../interfaces/payment-mass-processing.interface";
import { BancoFilterResponse, CuentaBancariaFilterResponse } from "../interfaces/response/payment-mass-processing-filter.interface";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { CustomDatePicker } from "@ui/Atoms/CustomDatePicker/CustomDatePicker";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";

interface PaymentMassProcessingFilterBoxProps {
	control: Control<PaymentMassProcessingFiltersForm>;
	submitFilters: (event?: React.BaseSyntheticEvent) => void;
	handleClean: () => void;
	handleGenerateReport: () => void;
	handleOpenUploadModal: () => void;
	bancos: BancoFilterResponse[];
	cuentas: CuentaBancariaFilterResponse[];
	isLoadingBancos: boolean;
	isLoadingCuentas: boolean;
	isGeneratingReport: boolean;
}

const LOAD_TYPE_OPTIONS = [
	{ value: 'excel', label: 'Excel (Carga masiva)' },
	// { value: 'pdf', label: 'PDF' },
	{ value: 'prometeo', label: 'Prometeo' },
];

const STATUS_OPTIONS = [
	{ value: '', label: 'Todos' },
	{ value: '1', label: 'Pendiente' },
	{ value: '2', label: 'Procesado' },
];

export const PaymentMassProcessingFilterBox = ({
	control,
	submitFilters,
	handleClean,
	handleGenerateReport,
	handleOpenUploadModal,
	bancos,
	cuentas,
	isLoadingBancos,
	isLoadingCuentas,
	isGeneratingReport,
}: PaymentMassProcessingFilterBoxProps) => {
	const selectedBank = useWatch({
		control,
		name: 'banco',
	});

	return (
		<section className='rounded-[20px] border border-[#E7EEF9] bg-white px-4 py-5 shadow-[0_6px_24px_rgba(17,100,231,0.04)] lg:px-5'>
			<form
				onSubmit={submitFilters}
				className='grid grid-cols-1 gap-x-5 gap-y-4 md:grid-cols-2 xl:grid-cols-4'
			>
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
					disabled={!selectedBank && !isLoadingBancos}
				/>
				<CustomSelectForms
					name='tipoCarga'
					label='Tipo de carga'
					control={control}
					width='100%'
					options={LOAD_TYPE_OPTIONS}
					disabledDefaultValue={false}
					// placeholder='Todas'
					labelClassName='mb-1 block'
				/>
				<CustomSelectForms
					name='estado'
					label='Estado'
					control={control}
					width='100%'
					options={STATUS_OPTIONS}
					disabledDefaultValue={false}
					// placeholder='Todos'
					labelClassName='mb-1 block'
				/>
				<CustomDatePicker
					name='fechaInicio'
					label='Fecha inicio'
					control={control}
					width='100%'
					view='full'
					labelClassName='mb-1 block'
				/>
				<CustomDatePicker
					name='fechaFin'
					label='Fecha fin'
					control={control}
					width='100%'
					view='full'
					labelClassName='mb-1 block'
				/>

				{/* <div className='flex items-end gap-3'> */}
				<CustomButton
					type='submit'
					variant='primary-icon'
					sizes='md'
					className='w-full'
				>

					Buscar
				</CustomButton>
				<CustomButton
					type='button'
					onClick={handleClean}
					variant='outline-icon'
					sizes='md'
					className='w-full !rounded-[10px] !border-[#1164E7] !px-6 !text-base lg:!text-base'
				>
					Limpiar
				</CustomButton>
				{/* </div> */}

				<div className='flex items-end gap-4 md:col-span-2 xl:col-span-4'>
					<CustomButton
						type='button'
						onClick={handleGenerateReport}
						disabled={isGeneratingReport}
						variant='outline-icon'
						sizes='md'
						className='!min-w-[170px] !rounded-[10px] !border-[#1164E7] !px-5 !text-base lg:!text-base'
					>
						{isGeneratingReport ? 'Generando...' : 'Generar reporte'}
					</CustomButton>
					<CustomButton
						type='button'
						onClick={handleOpenUploadModal}
						variant='outline-icon'
						sizes='md'
						className='!min-w-[200px] !rounded-[10px] !border-[#1164E7] !px-5 !text-base lg:!text-base'
					>
						Carga masiva
					</CustomButton>
				</div>
			</form>
		</section>
	);
};