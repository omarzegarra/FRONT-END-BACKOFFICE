'use client';

import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomDatePicker } from "@ui/Atoms/CustomDatePicker/CustomDatePicker";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { Control } from "react-hook-form";

interface PaymentApplicationFiltersForm {
	fechaInicio: string;
	fechaFin: string;
	numeroOperacion: string;
	banco: string;
	moneda: string;
	cuenta: string;
	cliente: string;
	estado: string;
}

interface PaymentApplicationFilterBoxProps {
	control: Control<PaymentApplicationFiltersForm>;
	submitFilters: (event?: React.BaseSyntheticEvent) => void;
	handleClean: () => void;
}

const CURRENCY_OPTIONS = [
	{ value: '1', label: 'Soles' },
	{ value: '2', label: 'Dólares' },
];

const STATUS_OPTIONS = [
	{ value: 'Pendiente', label: 'Pendiente' },
	{ value: 'Pagado', label: 'Pagado' },
	{ value: 'Desaplicado', label: 'Desaplicado' },
];

export const PaymentApplicationFilterBox = ({
	control,
	submitFilters,
	handleClean,
}: PaymentApplicationFilterBoxProps) => {
	return (
		<form
			onSubmit={submitFilters}
			className='grid w-full grid-cols-1 gap-4 rounded-b-[18px] bg-white px-4 py-6 sm:grid-cols-2 xl:grid-cols-4'
		>
			<CustomDatePicker
				name='fechaInicio'
				label='Período desde'
				control={control}
				width='100%'
				view='full'
				labelClassName='mb-1 block'
			/>
			<CustomDatePicker
				name='fechaFin'
				label='Período hasta'
				control={control}
				width='100%'
				view='full'
				labelClassName='mb-1 block'
			/>
			<CustomInput
				name='numeroOperacion'
				label='Número de operación'
				control={control}
				width='100%'
				placeholder='Ej. 2604161111884'
			/>
			<CustomInput
				name='cuenta'
				label='Cuenta'
				control={control}
				width='100%'
				placeholder='Ej. 00110347010005326523'
			/>
			<CustomInput
				name='banco'
				label='Banco'
				control={control}
				width='100%'
				type='number'
				placeholder='Código de banco'
			/>
			<CustomSelectForms
				name='moneda'
				label='Moneda'
				control={control}
				width='100%'
				options={CURRENCY_OPTIONS}
				disabledDefaultValue={false}
				// placeholder='Todas'
				labelClassName='mb-1 block'
			/>
			<CustomInput
				name='cliente'
				label='Cliente'
				control={control}
				width='100%'
				placeholder='Ej. 2263, CORFID2263 o XIMA'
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
			<div className='flex items-end gap-3 sm:col-span-2 xl:col-span-1'>
				<CustomButton type='submit' variant='primary' sizes='md' className='w-full !min-w-0'>
					Buscar
				</CustomButton>
				<CustomButton
					type='button'
					variant='outline'
					sizes='md'
					className='w-full !min-w-0'
					onClick={handleClean}
				>
					Limpiar
				</CustomButton>
			</div>
		</form>
	);
};