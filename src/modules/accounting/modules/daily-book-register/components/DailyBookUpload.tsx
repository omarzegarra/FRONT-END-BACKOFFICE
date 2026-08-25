import { BoxDropzone } from '@ui/BoxDropzone/ui/BoxDropzone';
import { ButtonAccounting } from 'modules/accounting/components/ButtonAccounting';
import { useDailyBookUpload } from '../hooks/useDailyBookUpload';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { useDailyBook } from '../hooks/useDailyBook';
import { CONFIRMATION_CHOICES } from 'modules/customer-registration/consts/mocks';
import { useSelectStepAccounting } from 'modules/accounting/providers/SelectStepAccountingProvider';

export const DailyBookUpload = () => {
	const { control, isDisabled, onGenerateDailyBook } = useDailyBookUpload();

	return (
		<>
			<CustomSelectForms
				name='hasChangeAccountingPlan'
				label='¿Hubo cambios de Plan Contable?'
				options={CONFIRMATION_CHOICES}
				control={control}
				variant='secondary'
				width='100%'
				containerClassName='mb-4'
			/>
			<BoxDropzone
				variant='primary'
				maxFiles={1}
				typeFile='xlsx'>
				{({ files, isPending }) => (
					<ButtonAccounting
						disabled={isPending || isDisabled}
						className='mt-4'
						label='Generar Libro Diario'
						onClick={() => onGenerateDailyBook(files[0])}
					/>
				)}
			</BoxDropzone>
		</>
		
	);
};
