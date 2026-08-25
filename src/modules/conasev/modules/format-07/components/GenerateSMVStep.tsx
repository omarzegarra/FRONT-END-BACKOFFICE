import { ArrowRightIcon } from '@mui/x-date-pickers';
import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { BoxDropzone } from '@ui/BoxDropzone/ui/BoxDropzone';
import { OPTIONS_PERIODICITY } from '../constants';
import { useGenerateSMV } from '../hooks/useGenerateSMV';

interface Props {
	reset: () => void;
}

export const GenerateSMVStep = ({ reset }: Props) => {
	const { control, handleSubmit, onSubmit, isValid, periodicityWatch } =
		useGenerateSMV(reset);

	const isMonthDisabled = () => {
		if (!periodicityWatch || periodicityWatch === '') return false;
		return periodicityWatch === 'ANUAL';
	};

	return (
		<form className='grid grid-cols-1 lg:grid-cols-2 px-8 py-12 w-full gap-8 relative flex-1 '>
			<div className='space-y-4'>
				<CustomSelectForms
					control={control}
					name='periodicity'
					label='Seleccione la periodicidad'
					options={OPTIONS_PERIODICITY}
					width='100%'
					labelClassName='label-blue-dark'
					variant='secondary'
				/>

				<CustomDatePicker
					name='year'
					control={control}
					width='100%'
					view={'year'}
					label='Seleccione el año'
					floatingLabelText={false}
					labelClassName='label-blue-dark'
				/>

				<CustomDatePicker
					name='month'
					control={control}
					width='100%'
					view={'month'}
					label='Seleccione el Mes'
					floatingLabelText={false}
					disabled={isMonthDisabled()}
					labelClassName={
						isMonthDisabled() ? 'label-blue-dark--disabled' : 'label-blue-dark'
					}
				/>
			</div>
			<div className='max-w-[600px] mx-auto sm:px-8 space-y-8 flex items-center flex-col w-full'>
				<h2 className='text-center text-xl font-medium'>
					Generar Archivo de Texto para SMV
				</h2>

				<BoxDropzone
					variant='primary'
					maxFiles={1}
					typeFile='xlsx'>
					{({ files, isPending }) => (
						<button
							className='bg-blue-200 px-10 py-4 text-white rounded-lg inline-flex gap-2 items-center justify-center text-base sm:text-xl w-full sm:w-fit lg:absolute lg:bottom-4 lg:left-1/2 lg:-translate-x-1/2 mt-4 disabled:bg-blue-200/40'
							onClick={handleSubmit((data) => onSubmit(data, files))}
							disabled={isPending || !files.length || isValid}>
							Generar Archivo <ArrowRightIcon />
						</button>
					)}
				</BoxDropzone>
			</div>
		</form>
	);
};
