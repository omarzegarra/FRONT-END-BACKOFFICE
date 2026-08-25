import { SearchIcon, SendSquareIcon } from '@global/icons';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { useFilterBoxUifReports } from './useFilterBoxUifReports';

export const FilterBoxUifReports = () => {
	const { control, handleSubmit } = useFilterBoxUifReports();

	return (
		<form
			className='bg-white w-full px-4 py-6 rounded-b-xl flex flex-col items-center gap-4'
			onSubmit={handleSubmit}>
			<div className='sm:grid sm:grid-cols-2 gap-4 xl:grid-cols-4 w-full space-y-4 sm:space-y-0'>
				<CustomSelectForms
					control={control}
					name='company'
					label='Empresa:'
					width='100%'
					options={[]}
				/>

				<CustomDatePicker
					control={control}
					name='date'
					label='Periodo:'
					width='100%'
				/>

				<CustomInput
					control={control}
					name='customerCode'
					label='Cliente:'
					width='100%'
					placeholder='Digite el código'
				/>

				<CustomInput
					control={control}
					name='lastName'
					label='Apellidos:'
					width='100%'
					placeholder='Digite el cliente'
				/>

				<CustomInput
					control={control}
					name='name'
					label='Nombres '
					width='100%'
					placeholder='Digite el cliente'
				/>

				<CustomSelectForms
					control={control}
					name='risk'
					label='Riesgo:'
					width='100%'
					options={[]}
				/>

				<CustomDatePicker
					control={control}
					name='registrationDate'
					label='Fecha de registro:'
					width='100%'
				/>
			</div>

			<div className='flex justify-end gap-4 w-full'>
				<div className='w-full md:max-w-lg gap-4 flex flex-col sm:flex-row '>
					<CustomButton
						type='submit'
						sizes='sm'
						className='w-full'>
						<SearchIcon className='mr-1 text-lg' /> Buscar
					</CustomButton>

					<CustomButton
						type='button'
						variant='outline'
						sizes='sm'
						className='w-full'>
						Limpiar
					</CustomButton>

					<CustomButton
						sizes='sm'
						type='button'
						variant='outline-icon'
						className='w-full'>
						<SendSquareIcon sx={{ fontSize: '17px', color: 'blue.200' }} />
						Exportar excel
					</CustomButton>
				</div>
			</div>
		</form>
	);
};
