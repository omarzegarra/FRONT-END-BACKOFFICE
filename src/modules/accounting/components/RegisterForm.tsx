import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { Control, FieldValues, Path } from 'react-hook-form';
import { ButtonAccounting } from './ButtonAccounting';
import { CustomMultipleSelect } from '@ui/Atoms/CustomMultipleSelect/CustomMultipleSelect';
import { Typography } from '@mui/material';

interface Field<T> {
	name: Path<T>;
	label: string;
}

export interface FieldsProps<T> {
	select?: Field<T>;
	company: Field<T>;
	year: Field<T>;
	month: Field<T>;
	hasChangeAccountingPlan?: Field<T>;
}

export interface Select {
	value: string;
	label: string;
}

interface RegisterFormProps<T extends FieldValues> {
	control: Control<T>;
	onSubmit?: () => void;
	isDisabled?: boolean;
	companyOptions?: Select[];
	selectOptions?: Select[];
	fieldNames: FieldsProps<T>;
	labelButtonExport?: string;
	hasReportSIRE?: boolean;
	hasPurchaseResgister?: boolean;
	onReportSIRE?: () => void;
	periodicity?: string;
	salesType?: string;
	labelButtonGenerateReport?: string;
	handleCompareSIRE?: () => void;
	isCompareSIREBlocked?: boolean;
	hasSalesRegister?: boolean;
	handleComplementSIRE?: () => void;
	yearMaxDate?: string | Date;
	monthMinDate?: string | Date;
	monthMaxDate?: string | Date;
}

export const RegisterForm = <T extends FieldValues>({
	control,
	onSubmit,
	isDisabled = false,
	selectOptions = [],
	companyOptions = [],
	fieldNames,
	hasReportSIRE,
	hasPurchaseResgister = false,
	hasSalesRegister = false,
	periodicity = '',
	onReportSIRE,
	salesType,
	labelButtonExport = 'Exportar excel',
	labelButtonGenerateReport = 'Generar reporte',
	handleCompareSIRE,
	isCompareSIREBlocked = false,
	handleComplementSIRE,
	yearMaxDate,
	monthMinDate,
	monthMaxDate,
}: RegisterFormProps<T>) => {
	const isMonthDisabled = () => {
		if (!periodicity || periodicity === '') return false;
		return periodicity === 'anual';
	};

	const getGridClasses = () => {
		if (
			(hasReportSIRE && hasPurchaseResgister) ||
			(hasReportSIRE && hasSalesRegister)
		)
			return 'grid-cols-1 lg:grid-cols-3';
		if (!hasPurchaseResgister && selectOptions.length)
			return 'grid-cols-1 lg:grid-cols-2';
		return 'grid-cols-1';
	};

	return (
		<form
			className='space-y-4'
			onSubmit={onSubmit}>
			<div className='space-y-2'>
				<Typography className='label-blue-dark'>
					Seleccione la empresa
				</Typography>
				<CustomMultipleSelect
					name={fieldNames.company.name}
					control={control}
					label={fieldNames.company.label}
					items={companyOptions}
					height='h-[50px]'
					placeholder='--Seleccione--'
					hasSelectAll
				/>
			</div>

			{fieldNames.select && (
				<CustomSelectForms
					name={fieldNames.select.name}
					control={control}
					label={fieldNames.select.label}
					options={selectOptions}
					width='100%'
					labelClassName='label-blue-dark'
					variant='secondary'
				/>
			)}

			<CustomDatePicker
				name={fieldNames.year.name}
				control={control}
				width='100%'
				view={'year'}
				label={fieldNames.year.label}
				floatingLabelText={false}
				labelClassName='label-blue-dark'
				maxDate={yearMaxDate}
			/>

			<CustomDatePicker
				name={fieldNames.month.name}
				control={control}
				width='100%'
				view={'month'}
				label={fieldNames.month.label}
				disabled={isMonthDisabled()}
				labelClassName={
					isMonthDisabled() ? 'label-blue-dark--disabled' : 'label-blue-dark'
				}
				floatingLabelText={false}
				minDate={monthMinDate}
				maxDate={monthMaxDate}
			/>

			<div className={`grid ${getGridClasses()} gap-4`}>
				<ButtonAccounting
					type='submit'
					disabled={isDisabled}
					label={labelButtonExport}
				/>
				{hasReportSIRE && (
					<ButtonAccounting
						type='button'
						disabled={
							isDisabled ||
							periodicity === 'anual' ||
							(salesType && salesType !== 'TODOS')
						}
						label={labelButtonGenerateReport}
						onClick={onReportSIRE}
					/>
				)}
				{hasPurchaseResgister && (
					<>
						<ButtonAccounting
							type='button'
							label='RCE SUNAT Propuesta'
							disabled={periodicity !== 'mensual' || isDisabled || isCompareSIREBlocked}
							onClick={handleCompareSIRE}
						/>
						<ButtonAccounting
							type='button'
							label='Reporte complemento de propuesta RCE'
							className='lg:col-span-3'
							disabled={
								isDisabled ||
								periodicity === 'anual' ||
								(salesType && salesType !== 'TODOS')
							}
							onClick={handleComplementSIRE}
						/>
					</>
				)}
				{hasSalesRegister && (
					<ButtonAccounting
						type='button'
						label='RVIE SUNAT propuesta'
						disabled={salesType !== 'TODOS' || isDisabled}
						onClick={handleCompareSIRE}
					/>
				)}
			</div>
		</form>
	);
};
