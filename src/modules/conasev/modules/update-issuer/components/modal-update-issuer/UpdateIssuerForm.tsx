import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { Fragment } from 'react';
import { useUpdateIssuerForm } from '../../hooks/useUpdateIssuerForm';

interface UpdateAddresUbigeoFormProps {
	nextStep: () => void;
	onClose: () => void;
}

export const UpdateIssuerForm = ({
	nextStep,
	onClose,
}: UpdateAddresUbigeoFormProps) => {
	const { control, handleSubmit, isPending, errors } =
		useUpdateIssuerForm(nextStep);

	return (
		<Fragment>
			<div className='flex flex-col gap-4 md:gap-6 mb-[21px] mt-[24px]'>
				<h3 className='font-medium text-2xl text-blue-400 md:text-3xl'>
					Editar Dirección
				</h3>

				<p className='text-blue-400 text-base md:text-lg font-medium'>
					Seleccione los campos para editar
				</p>
			</div>

			<form
				onSubmit={handleSubmit}
				className='w-full'>
				<div className='space-y-2 lg:space-y-4'>
					<div className='grid grid-cols-1 gap-y-3 lg:grid-cols-2 lg:gap-x-[30px] mb-3 lg:mb-0'>
						<CustomInput
							isUpperCase
							name='issuerCode'
							label='Cod. Emisor:'
							disabled
							placeholder='Digite el codigo'
							control={control}
							hasValidation={true}
							errorMessage={errors.issuerCode?.message}
							width='100%'
						/>

						<CustomInput
							name='address'
							label='Dirección:'
							isUpperCase
							placeholder='Digite la dirección'
							hasValidation={true}
							errorMessage={errors.address?.message}
							control={control}
							width='100%'
						/>
					</div>
					<div className='grid grid-cols-1 gap-y-2 lg:grid-cols-2 lg:gap-x-[30px]'>
						<CustomInput
							name='ubigeo'
							label='Ubigeo:'
							hasValidation={true}
							placeholder='Digite el ubigeo'
							errorMessage={errors.ubigeo?.message}
							control={control}
							width='100%'
						/>
					</div>
				</div>
				<div className='grid grid-cols-1 gap-y-2 mt-[30px] lg:gap-x-6 lg:grid-cols-2'>
					<CustomButton
						variant='outline'
						type='button'
						disabled={isPending}
						onClick={onClose}>
						Regresar
					</CustomButton>
					<CustomButton
						type='submit'
						disabled={isPending}>
						Guardar
					</CustomButton>
				</div>
			</form>
		</Fragment>
	);
};
