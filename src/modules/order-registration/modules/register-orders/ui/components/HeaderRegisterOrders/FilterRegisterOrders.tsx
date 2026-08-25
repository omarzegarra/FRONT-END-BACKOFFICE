import { CustomMultiSelect } from '@ui/Atoms/CustomMultiSelect/CustomMultiSelect';
import { useFilterRegisterOrders } from './useFilterRegisterOrders';
import { ClearableSelectFilter } from './ClearableSelectFilter';
import { CustomDatePickerClearable } from '@ui/Atoms/CustomDatePicker/CustomDatePickerClearable';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { Switch } from '@mui/material';
import {
	AddSquareIcon,
	MaximizeIcon,
} from '@global/icons';
import { CustomSearchInput } from '@ui/Atoms/CustomSearchInput/CustomSearchInput';
import { COUNTRY_FLAG } from '../../../adapter/format-order-list-v1';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { WarningIcon } from '@global/icons';

export const FilterRegisterOrders = () => {
	const {
		control,
		setValue,
		handleSubmit,
		handleResetForm,
		modalMassRegistration,
		clientsList,
		setSearch,
		isFetchingClients,
		brokersList,
		priceTypeList,
		isFetchingPriceType,
		orderStatusList,
		instrumentsList,
		isFetchingInstruments,
		setSearchValue,
		isTransmissionActive,
		handleToggleTransmission,
		modalConfirmDeactivateTransmission,
		handleConfirmDeactivateTransmission,
	} = useFilterRegisterOrders();

	return (
		<div className='rof-gray-placeholders bg-white rounded-[10px] w-full'>
			{/* Placeholder gris #777EA0 (Figma) en vez del negro/azul por default de cada componente
			   custom (CustomSearchInput/CustomDatePickerClearable/CustomMultiSelect/CustomSelectForms
			   son 4 átomos distintos, cada uno con su propio manejo de color) — implementado acá, sin
			   tocar ningún átomo compartido. Dos mecanismos distintos en juego, confirmados midiendo
			   con getComputedStyle: (1) inputs con placeholder real (Cliente/Fechas/Valor/Broker/
			   Estado) — se sobreescribe ::placeholder directo. (2) CustomSelectForms (Tipo de precio)
			   no usa un placeholder real — "Seleccione..." es texto normal dentro de
			   .MuiSelect-select — se usa :has() para pintarlo gris SOLO cuando el input nativo oculto
			   de MUI todavía tiene value="" (sin seleccionar), sin afectar el color de un valor ya
			   elegido. El "!important" es necesario: los estilos propios de MUI (inyectados por
			   emotion) tienen la misma o mayor prioridad que una clase de Tailwind (mismo patrón ya
			   confirmado antes en este módulo, ver ClearableSelectFilter.tsx). */}
			<style>{`
				.rof-gray-placeholders input::placeholder {
					color: #777EA0 !important;
					opacity: 1 !important;
				}
				.rof-gray-placeholders .MuiSelect-select:has(+ input[value=""]) {
					color: #777EA0 !important;
				}
			`}</style>
			<form
				onSubmit={handleSubmit}
				className='px-[15px] py-4 lg:px-[26px]'>
				<div className='grid grid-cols-2 gap-x-[10px] gap-y-4 lg:gap-x-5 lg:gap-y-5 lg:grid-cols-4'>
					<CustomSearchInput
						name='customer'
						label='Cliente'
						options={clientsList}
						control={control}
						width='100%'
						placeholder='Digite nombre o código de cliente'
						loading={isFetchingClients}
						onSearch={setSearch}
					/>
					<CustomDatePickerClearable
						name='issueDate'
						label='Fecha de emisión'
						control={control}
						width='100%'
						clearable
					/>
					<CustomDatePickerClearable
						name='expirationDate'
						label='Fecha de vencimiento'
						control={control}
						width='100%'
						clearable
					/>
					<CustomMultiSelect
						name='broker'
						label='Broker'
						options={brokersList}
						control={control}
						width='100%'
						showAllOption={false}
						placeholder='Seleccione'
					/>
					<CustomSearchInput
						name='value'
						label='Valor'
						options={instrumentsList}
						control={control}
						width='100%'
						placeholder='Digite nemónico o nombre de Emisor'
						loading={isFetchingInstruments}
						onSearch={setSearchValue}
						renderOption={(props, option) => (
							<li {...props} key={option.value}>
								<img
									src={COUNTRY_FLAG[option.data?.codigoPais] ?? ''}
									alt={option.data?.codigoPais}
									style={{ height: '1em', width: 'auto', marginRight: 8, borderRadius: 2, flexShrink: 0 }}
								/>
								{option.label}
							</li>
						)}
					/>
					<ClearableSelectFilter
						name='priceType'
						label='Tipo de precio'
						options={priceTypeList}
						control={control}
						width='100%'
						isLoading={isFetchingPriceType}
						placeholder='Seleccione tipo de precio'
						onClear={() => setValue('priceType', '')}
					/>
					<CustomMultiSelect
						name='status'
						label='Estado'
						options={orderStatusList}
						control={control}
						width='100%'
						showAllOption={false}
						placeholder='Seleccione'
					/>
					<CustomButton
						variant='primary'
						sizes='sm'
						type='submit'
						className='h-full w-full max-w-[220px] whitespace-nowrap justify-self-start'>
						
						Buscar
					</CustomButton>
				</div>
				<div className='mt-8 flex flex-wrap items-center gap-4 lg:justify-between'>
					<div className='mr-auto flex items-center gap-2'>
						<Switch
							checked={isTransmissionActive}
							onChange={handleToggleTransmission}
							sx={{
								'& .MuiSwitch-switchBase.Mui-checked': { color: '#D32F2F' },
								'& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { backgroundColor: '#D32F2F' },
							}}
						/>
						<span className={`text-sm font-medium ${isTransmissionActive ? 'text-red-600' : 'text-gray-400'}`}>
							{isTransmissionActive ? 'TRANSMISIÓN ACTIVADA' : 'TRANSMISIÓN DESACTIVADA'}
						</span>
					</div>
					<div className='flex flex-wrap items-center justify-end gap-x-6 gap-y-4 xl:max-w-[100%]'>
						{/* <CustomButton
							variant='outline'
							sizes='sm'
							type='button'
								className='h-full flex-1'
							onClick={handleResetForm}>
							Limpiar
						</CustomButton> */}
						<CustomButton
							variant='outline'
							sizes='sm'
							type='button'
							onClick={modalMassRegistration.openModal}
								className='h-full min-w-[180px] gap-x-2.5'>
							<MaximizeIcon className='text-base text-blue-200' />
							Registro masivo
						</CustomButton>
					</div>
				</div>
			</form>

			{/* Alerta al desactivar transmisión (Figma "Transmisión desactivada", 2026-07-30) — solo
			   se pide confirmación al apagar el toggle, no al prenderlo. Markup propio (no
			   CustomModalConfirmation) para poder ajustar tamaños al Figma sin tocar ese componente
			   compartido, usado por otros 11 módulos con su propio tamaño ya afinado. Márgenes
			   guiados por ModalManageOrder.tsx/ModalConfirmOrder.tsx (mismo módulo). */}
			<CustomModal
				open={modalConfirmDeactivateTransmission.open}
				onClose={modalConfirmDeactivateTransmission.closeModal}
				width='480px'>
				<div className='px-5 pt-3 pb-6 flex flex-col items-center text-center gap-3'>
					{/* WarningIcon se basa en SvgIcon de MUI, que fija su tamaño vía font-size (técnica
					   1em). La clase `.MuiSvgIcon-root` que MUI inyecta en runtime le gana en la
					   cascada a cualquier clase de Tailwind (probado: ni size-* ni text-* cambiaban
					   el tamaño real, confirmado con getComputedStyle — quedaba fijo en 24px). La
					   prop `sx` de MUI sí tiene prioridad garantizada sobre eso. */}
					<WarningIcon sx={{ fontSize: 64 }} className='mt-4' />
					<h3 className='text-xl font-bold text-[#14205B]'>
						¿Estás seguro de que deseas desactivar la transmisión?
					</h3>
					<p className='text-sm text-gray-500'>
						Al desactivarla, las órdenes ya no serán transmitidas hasta que vuelvas a activar la conexión.
					</p>
					<div className='grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mt-3'>
						<CustomButton
							variant='outline'
							sizes='sm'
							className='h-14'
							onClick={modalConfirmDeactivateTransmission.closeModal}>
							Cancelar
						</CustomButton>
						<CustomButton
							sizes='sm'
							className='h-14'
							onClick={handleConfirmDeactivateTransmission}>
							Sí, desactivar
						</CustomButton>
					</div>
				</div>
			</CustomModal>
		</div>
	);
};
