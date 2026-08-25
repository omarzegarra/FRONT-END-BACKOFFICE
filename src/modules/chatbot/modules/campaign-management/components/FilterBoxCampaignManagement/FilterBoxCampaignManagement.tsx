import { Controller } from 'react-hook-form';
import { TextField, Typography } from '@mui/material';
import { AddSquareIcon, SearchIcon } from '@global/icons';
import { DownloadIcon } from '@global/icons/DownloadIcon';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { useFilterBoxCampaignManagement } from './useFilterBoxCampaignManagement';
import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import { ModalCreateCampaign } from '../ModalCreateCampaign/ModalCreateCampaign';
import { useModal } from '@global/hooks/useModal';
import { CampaignManagementSchema } from '../../schemas/campaign-management.schema';

const ESTADO_OPTIONS = [
	{ value: 'BORRADOR',  label: 'Borrador'   },
	{ value: 'ENVIANDO',  label: 'En proceso' },
	{ value: 'ENVIADO',   label: 'Enviado'    },
];

export const FilterBoxCampaignManagement = () => {
	const { control, handleSubmit, isCreating, isExporting, handleLimpiar, handleCreate, handleExport } =
		useFilterBoxCampaignManagement();

	const createModal = useModal();

	return (
		<>
			<ModalCreateCampaign
				open={createModal.open}
				onClose={createModal.closeModal}
				onConfirm={(data, pdf, enviarAhora) => handleCreate(data, pdf, createModal.closeModal, enviarAhora)}
				isPending={isCreating}
			/>

			<form
				className='sm:grid sm:grid-cols-1 md:grid-cols-2 sm:gap-4 xl:grid-cols-3 space-y-4 sm:space-y-0 bg-white w-full px-4 py-6 rounded-b-xl'
				onSubmit={handleSubmit}>

				{/* Nombre */}
				<div className='relative'>
					<Typography component='label' variant='primaryLabel'>
						Nombre:
					</Typography>
					<Controller
						name='nombre'
						control={control}
						render={({ field }) => (
							<TextField
								{...field}
								placeholder='Buscar por nombre'
								sx={{
									width: '100%',
									'& .MuiInputBase-root': {
										height: '50px',
										borderRadius: '10px',
										backgroundColor: 'white',
									},
									'& .MuiInputBase-input': {
										paddingTop: '18px',
										paddingBottom: '4px',
										paddingLeft: '15px',
										fontSize: '14px',
									},
									'& .MuiOutlinedInput-notchedOutline': {
										borderColor: '#1164E7',
										borderWidth: '1px',
									},
									'&:hover .MuiOutlinedInput-notchedOutline': {
										borderColor: '#1164E7',
									},
									'&.Mui-focused .MuiOutlinedInput-notchedOutline': {
										borderColor: '#1164E7',
									},
								}}
							/>
						)}
					/>
				</div>

				{/* Estado */}
				<CustomSelectForms<CampaignManagementSchema>
					control={control}
					name='estado'
					label='Estado:'
					options={ESTADO_OPTIONS}
					width='100%'
					disabledDefaultValue={false}
				/>

				{/* Fecha de envío */}
				<CustomDatePicker<CampaignManagementSchema>
					control={control}
					name='fechaEnvio'
					label='Fecha de envío:'
					width='100%'
					maxDate={new Date()}
				/>

				{/* Acciones */}
				<div className='flex flex-col sm:flex-row items-center gap-4 w-full justify-end sm:col-span-1 md:col-span-2 xl:col-span-3'>
					<button
						className='w-full lg:w-[200px] h-12 btn-blue'
						type='submit'>
						<SearchIcon />
						<span className='block'>Buscar</span>
					</button>

					<button
						className='w-full lg:w-[200px] h-12 btn-white-blue'
						type='button'
						onClick={handleLimpiar}>
						Limpiar
					</button>

					<button
						className='w-full lg:w-[200px] h-12 btn-white-blue space-x-2 disabled:opacity-60'
						type='button'
						onClick={handleExport}
						disabled={isExporting}>
						<DownloadIcon fill='#1164E7' />
						<span className='block'>{isExporting ? 'Exportando...' : 'Exportar'}</span>
					</button>

					<button
						className='w-full lg:w-[200px] h-12 btn-white-blue space-x-2'
						type='button'
						onClick={createModal.openModal}>
						<AddSquareIcon fill='#1164E7' />
						<span className='block'>Nueva Campaña</span>
					</button>
				</div>
			</form>
		</>
	);
};
