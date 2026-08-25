import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { useFilterBoxRefrendoMasive } from './useFilterBoxRefrendoMasive';
import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import { CustomCheckbox } from '@ui/Atoms/CustomCheckbox/CustomCheckbox';
import { DocumentUploadIcon, SearchIcon } from '@global/icons';
import { DownloadIcon } from '@global/icons/DownloadIcon';
import { CustomSearchInput } from '@ui/Atoms/CustomSearchInput/CustomSearchInput';
import { CircularProgress } from '@mui/material';

export const FilterBoxRefrendoMasive = () => {
	const {
		control,
		handleSubmit,
		isValid,
		checked,
		handleChecked,
		filtersListRefrendo,
		clientsList,
		isFetchingClients,
		setSearch,
		watchDateFrom,
		handleReset,
		refrendo,
		modalDigitalOrder,
		handleDownload,
		loading,
	} = useFilterBoxRefrendoMasive();

	return (
		<div className='bg-white w-full px-4 py-6 rounded-b-xl'>
			<form
				onSubmit={handleSubmit}
				className='sm:grid sm:grid-cols-1 md:grid-cols-2 sm:gap-4 xl:grid-cols-4 space-y-4 sm:space-y-0'>
				<CustomSelectForms
					name='filterBy'
					label='Filtrar por:'
					control={control}
					options={filtersListRefrendo}
					width='100%'
				/>

				<CustomSearchInput
					name='client'
					label='Cliente:'
					control={control}
					placeholder='Digite el nombre del cliente'
					options={clientsList}
					loading={isFetchingClients}
					onSearch={setSearch}
					width='100%'
				/>

				<CustomDatePicker
					name='dateFrom'
					control={control}
					label='Fecha desde:'
					width='100%'
				/>

				<CustomDatePicker
					name='dateTo'
					control={control}
					width='100%'
					minDate={watchDateFrom}
					label='Fecha hasta:'
					disabled={!watchDateFrom}
				/>

				<div className='flex flex-col gap-2 text-blue-400 sm:col-span-2 md:col-span-1 xl:col-span-2'>
					<span className='font-medium'>
						¿Desea mostrar solo los documentos no firmados?
					</span>
					<div className='flex items-center gap-2'>
						<CustomCheckbox
							checked={checked}
							onChange={handleChecked}
						/>
						<span>Sí, filtrar no firmadas</span>
					</div>
				</div>

				<div className='flex flex-col sm:flex-row items-center gap-4 w-full justify-end  sm:col-span-2 lg:col-span-1 xl:col-span-2'>
					<button
						className='w-full lg:w-[200px] h-12 btn-blue'
						type='submit'
						disabled={!isValid || loading}>
						{!loading ? (
							<SearchIcon className='size-4' />
						) : (
							<CircularProgress
								color='inherit'
								size={20}
							/>
						)}
						<span className='block'>Buscar</span>
					</button>

					<button
						className='w-full lg:w-[200px] h-12 btn-white-blue'
						type='button'
						disabled={loading}
						onClick={handleReset}>
						Limpiar
					</button>
				</div>
			</form>

			<div className='w-full mt-4 flex flex-col md:flex-row items-center justify-end gap-4'>
				<button
					className='w-full lg:w-[250px] h-12 btn-white-blue space-x-2'
					disabled={refrendo.length === 0}
					onClick={handleDownload}>
					<DownloadIcon fill={refrendo.length === 0 ? '#9fa4bc' : '#1164E7'} />
					<span className='block'>Descargar orden</span>
				</button>

				<button
					className='w-full lg:w-[200px] h-12 btn-white-blue space-x-2'
					disabled={refrendo.length === 0}
					onClick={modalDigitalOrder.openModal}>
					<DocumentUploadIcon fill='#1164E7' />
					<span className='block'>Refrendo masivo</span>
				</button>
			</div>
		</div>
	);
};
