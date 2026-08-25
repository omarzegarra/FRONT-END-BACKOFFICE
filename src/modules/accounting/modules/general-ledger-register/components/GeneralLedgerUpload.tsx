import { BoxDropzone } from '@ui/BoxDropzone/ui/BoxDropzone';
import { ButtonAccounting } from 'modules/accounting/components/ButtonAccounting';
import { useGeneralLedgerUpload } from '../hooks/useGeneralLedgerUpload';

export const GeneralLedgerUpload = () => {
	const { onGenerateGeneralLedger, isDisabled } = useGeneralLedgerUpload();

	return (
		<BoxDropzone
			variant='primary'
			maxFiles={1}
			typeFile='xlsx'>
			{({ files, isPending }) => (
				<ButtonAccounting
					disabled={isPending || isDisabled}
					className='mt-4'
					onClick={() => onGenerateGeneralLedger(files[0])}
					label='Generar Libro Mayor'
				/>
			)}
		</BoxDropzone>
	);
};
