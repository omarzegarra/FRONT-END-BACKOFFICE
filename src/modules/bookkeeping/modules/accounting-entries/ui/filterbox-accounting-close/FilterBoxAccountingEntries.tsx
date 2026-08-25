import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import { DownloadArrowIcon, SearchIcon } from '@global/icons';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { useFilterBoxAccountingEntries } from './useFilterBoxAccountingEntries';

export const FilterBoxAccountingEntries = () => {
	const { 
		control, 
		handleSubmit, 
		isValid, 
		selectRow,
		handleConsolidadoExport,
		handleClean,
		handleExport 
	} = useFilterBoxAccountingEntries();

	return (
		<form
			onSubmit={handleSubmit}
			className='bg-white w-full px-4 py-6 sm:grid sm:grid-cols-1 md:grid-cols-2 sm:gap-4 xl:grid-cols-4 space-y-4 sm:space-y-0 rounded-b-xl'>
			{/* <CustomSelectForms
				name='company'
				control={control}
				options={companiesList}
				label='Seleccione la empresa:'
				width='100%'
				containerClassName='col-span-2 md:col-span-1 xl:col-span-2'
			/> */}

			<div className='col-span-2 md:col-span-1'>
				<CustomDatePicker
					name='dateFrom'
					label='Período:'
					control={control}
					width='100%'
					view='monthYear'
				/>
			</div>

			{/* <div className='col-span-2 md:col-span-1'>
				<CustomDatePicker
					name='dateTo'
					label='Período hasta:'
					control={control}
					width='100%'
					view='monthYear'
				/>
			</div> */}

			<div className='col-span-2 md:col-span-1 xl:col-span-4 flex flex-col md:flex-row items-center justify-end gap-4 w-full '>
				<button
					className='w-full xl:w-[150px] h-12 btn-blue'
					disabled={!isValid}
					type='submit'>
					<SearchIcon className='text-white text-[17px]' />
					<span className='block'>Buscar</span>
				</button>

				<button
					className='w-full xl:w-[200px] h-12 btn-white-blue'
					type='button'
					onClick={handleClean}>
					<span className='block'>Limpiar</span>
				</button>

				<button
					className='w-full xl:w-[200px] h-12 btn-white-blue'
					// disabled={selectRow.length !== 1}
					onClick={handleConsolidadoExport}
					type='button'>
					<DownloadArrowIcon />
					<span className='block'>Exportar</span>
				</button>
			</div>
		</form>
	);
};
 