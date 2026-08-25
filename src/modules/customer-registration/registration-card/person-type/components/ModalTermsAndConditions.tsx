import { FormTerms } from '@ui/Atoms/FormTerms';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import Image from 'next/image';
import { useModalTermsAndConditions } from '../hooks/useModalTermsAndConditions';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';

interface ModalTermsAndConditionsProps {
	open: boolean;
	onClose: () => void;
	typeAccount?: string;
	typePerson?: string;
}

export const ModalTermsAndConditions = ({
	open,
	onClose,
	typeAccount,
	typePerson
}: ModalTermsAndConditionsProps) => {
	const { control, handleSubmit, isValid } = useModalTermsAndConditions({
		onClose,
		typeAccount,
		typePerson
	});

	return (
		<CustomModal
			open={open}
			onClose={onClose}>
			<form
				className='flex flex-col items-center justify-center gap-4 pb-5'
				onSubmit={handleSubmit}>
				<Image
					src='/imgs/secure-terms.svg'
					alt='terms-and-conditions'
					width={100}
					height={100}
					className='size-60'
				/>

				<FormTerms
					control={control}
					name='policy'
					rounded={false}
					label='Acepto las políticas de protección de datos personales.*'
					className='max-w-[420px] w-full'
				/>

				<FormTerms
					control={control}
					name='addons'
					rounded={false}
					label='Doy mi consentimiento de tratamiento de datos para finalidades adicionales.'
					className='max-w-[420px] w-full'
				/>

				<CustomButton
					type='submit'
					variant='edit'
					disabled={!isValid}
					className='w-[300px] mt-10'>
					Continuar
				</CustomButton>
			</form>
		</CustomModal>
	);
};
