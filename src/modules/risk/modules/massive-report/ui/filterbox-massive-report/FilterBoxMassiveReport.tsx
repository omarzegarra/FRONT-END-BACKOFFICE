import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import { useFilterBoxMassiveReport } from './useFilterBoxMassiveReport';
import { SearchIcon } from '@global/icons';
import { DownloadIcon } from '@global/icons/DownloadIcon';
import { CustomModalReport } from 'modules/risk/components/CustomModalReport/CustomModalReport';

export const FilterBoxMassiveReport = () => {
	const {
		control,
		handleSubmit,
		isValid,
		selectRow,
		onProcessMassivePDF,
		watchDate,
		modalMethods,
	} = useFilterBoxMassiveReport();

	return (
		<>
			<CustomModalReport
				onClose={modalMethods.closeModal}
				open={modalMethods.open}
				onSubmit={() => onProcessMassivePDF()}
				title='Descarga de Reporte Masivo'
				desc='¿Estás seguro que deseas descargar este reporte?'
			/>

			<form
				onSubmit={handleSubmit}
				className='bg-white w-full px-4 py-6 sm:grid sm:grid-cols-1 md:grid-cols-2 sm:gap-4 xl:grid-cols-4 space-y-4 sm:space-y-0 rounded-b-xl'>
				<CustomDatePicker
					name='date'
					label='Fecha:'
					control={control}
					width='100%'
				/>

				<div className='col-span-3 md:col-span-1 xl:col-span-3 flex flex-col md:flex-row items-center justify-end gap-4 w-full'>
					<button
						className='w-full lg:w-[150px] h-12 btn-blue'
						disabled={!isValid}
						type='submit'>
						<SearchIcon className='text-white text-[17px]' />
						<span className='block '>Buscar</span>
					</button>

					<button
						className='w-full lg:w-[150px] h-12 btn-success'
						disabled={selectRow.length !== 1 || !watchDate}
						onClick={modalMethods.openModal}
						type='button'>
						<DownloadIcon className='text-white text-[17px]' />
						<span className='block '>Descargar</span>
					</button>
				</div>
			</form>
		</>
	);
};
