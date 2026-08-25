import { SearchIcon } from '@global/icons';
import { DownloadIcon } from '@global/icons/DownloadIcon';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { useFilterBoxCustomerManage } from './useFilterBoxCustomerManage';

export const FilterBoxCustomerManage = () => {
	const { control, handleSubmit, isValid, onResetValues, handleDownloadSession } = useFilterBoxCustomerManage();

	return (
		<form
			className='sm:grid sm:grid-cols-1 md:grid-cols-2 sm:gap-4 xl:grid-cols-4 space-y-4 sm:space-y-0 bg-white w-full px-4 py-6 rounded-b-xl'
			onSubmit={handleSubmit}>
			<CustomInput
				name='documentNumber'
				control={control}
				label='N° Documento:'
				placeholder='Digite el N° de documento'
				width='100%'
			/>

			<CustomInput
				name='clientName'
				control={control}
				label='Nombre del cliente:'
				placeholder='Digite el nombre del cliente'
				width='100%'
			/>

			<CustomInput
				name='clientCode'
				control={control}
				label='Código del cliente:'
				placeholder='Digite el código del cliente'
				width='100%'
			/>

			<CustomSelectForms
				control={control}
				name='state'
				label='Estado:'
				options={[
					{
						value: '',
						label: 'Ninguno',
					},
					{
						value: 'RECEIVED',
						label: 'Recibido',
					},
					{
						value: 'IN_PROGRESS',
						label: 'En proceso',
					},
					{
						value: 'DERIVED',
						label: 'Derivado',
					},
					{
						value: 'ATTENDED',
						label: 'Atendido',
					},
					{
						value: 'CLOSED',
						label: 'Cerrado',
					},
				]}
				width='100%'
			/>

			<div className='flex flex-col sm:flex-row items-center gap-4 w-full justify-end sm:col-span-2 md:col-span-2 xl:col-span-4'>
				<button
					className='w-full lg:w-[200px] h-12 btn-blue'
					type='submit'
					disabled={!isValid}>
					<SearchIcon />
					<span className='block'>Buscar</span>
				</button>

				<button
					className='w-full lg:w-[200px] h-12 btn-white-blue'
					type='button' onClick={onResetValues}>
					Limpiar
				</button>

				<button
					className='w-full lg:w-[200px] h-12 btn-white-blue space-x-2'
					type='button'
					onClick={() => handleDownloadSession.mutate()}>
					<DownloadIcon fill='#1164E7' />
					<span className='block'>Exportar</span>
				</button>
			</div>
		</form>
	);
};
