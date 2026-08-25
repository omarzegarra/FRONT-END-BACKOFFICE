import { SearchIcon } from '@global/icons';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { useFilterBoxDataRecipients } from './useFilterBoxDataRecipients';

export const FilterBoxDataRecipients = () => {
	const { control, handleSubmit, isValid } = useFilterBoxDataRecipients();

	return (
		<form
			className='sm:grid sm:grid-cols-1 md:grid-cols-2 sm:gap-4 xl:grid-cols-4 space-y-4 sm:space-y-0 bg-white w-full px-4 py-6 rounded-b-xl'
			onSubmit={handleSubmit}>
			<CustomInput
				name='phoneNumber'
				control={control}
				label='Celular:'
				placeholder='Digite el celular'
				width='100%'
			/>

			<CustomInput
				name='clientName'
				control={control}
				label='Nombre del cliente:'
				placeholder='Digite el nombre del cliente'
				width='100%'
			/>

			<CustomSelectForms
				control={control}
				name='documentType'
				label='Tipo de Documento:'
				options={[
					{
						value: '01',
						label: 'DNI',
					},
				]}
				width='100%'
			/>

			<CustomInput
				name='documentNumber'
				control={control}
				label='N° Documento:'
				placeholder='Digite el N° de documento'
				width='100%'
			/>

			<div className='flex flex-col sm:flex-row items-center gap-4 w-full justify-end md:col-span-2 xl:col-span-4'>
				<button
					className='w-full lg:w-[200px] h-12 btn-blue'
					type='submit'
					disabled={!isValid}>
					<SearchIcon />
					<span className='block'>Buscar</span>
				</button>

				<button
					className='w-full lg:w-[200px] h-12 btn-white-blue'
					type='button'>
					Limpiar
				</button>
			</div>
		</form>
	);
};
