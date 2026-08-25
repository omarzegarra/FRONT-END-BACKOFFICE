'use client';

import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { OptionsScheduling } from './OptionsScheduling';
import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import { CustomTimeDatePicker } from '@ui/Atoms/CustomTimeDatePicker/CustomTimeDatePicker';
import { useShipmentScheduling } from './useShipmentScheduling';
import { ModalConfirmationScheduling } from './ModalConfirmationScheduling/ModalConfirmationScheduling';

export const ShipmentSchedulingContainer = () => {
	const {
		control,
		handleSubmit,
		scheduleOptionWatch,
		isValid,
		modalConfirmMethods,
	} = useShipmentScheduling();

	return (
		<form
			className='w-full flex flex-1 gap-4 items-center justify-between flex-col max-w-xl mx-auto'
			onSubmit={handleSubmit}>
			<ModalConfirmationScheduling
				onClose={modalConfirmMethods.closeModal}
				open={modalConfirmMethods.open}
				onConfirm={handleSubmit}
			/>

			<div className='flex flex-col gap-4 w-full'>
				<div className='flex flex-col gap-2'>
					<span className='text-blue-600 text-base'>
						¿Cuándo desea enviar la campaña?
					</span>

					<OptionsScheduling control={control} />
				</div>

				{scheduleOptionWatch === 'later' && (
					<div className='grid grid-cols-1 sm:grid-cols-2 gap-2'>
						<CustomDatePicker
							name='scheduledDate'
							control={control}
							label='Fecha:'
							width='100%'
							floatingLabelText={false}
						/>

						<CustomTimeDatePicker
							floatingLabelText={false}
							name='scheduledTime'
							control={control}
							label='Hora:'
						/>
					</div>
				)}
			</div>

			<div className={'flex items-center justify-center flex-col gap-4 w-full'}>
				<CustomButton
					className='w-full max-w-[250px]'
					disabled={!isValid}
					type='button'
					onClick={modalConfirmMethods.openModal}>
					Programar envío
				</CustomButton>
			</div>
		</form>
	);
};
