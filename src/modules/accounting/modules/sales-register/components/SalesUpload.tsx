import { BoxDropzone } from '@ui/BoxDropzone/ui/BoxDropzone';
import { ActionsUploadSales } from './ActionsUploadSales';
import { useSalesUpload } from '../hooks/useSalesUpload';

export const SalesUpload = () => {
	const { onGenerateLLEESales, isDisabled } = useSalesUpload();

	return (
		<BoxDropzone
			variant='primary'
			maxFiles={1}
			typeFile='xlsx'
		>
			{({ files, isPending }) => (
				<ActionsUploadSales
					files={files}
					onGenerateSalesLedger={onGenerateLLEESales}
					isPending={isPending || isDisabled}
				/>
			)}
		</BoxDropzone>
	);
};
