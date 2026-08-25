import { BoxDropzone } from '@ui/BoxDropzone/ui/BoxDropzone';
import { ActionsUploadPurchase } from './ActionsUploadPurchase';
import { usePurchaseUpload } from '../hooks/usePurchaseUpload';

export const PurchaseUpload = () => {
	const { isDisabled, onGenerateLLEEPurchase, onGenerateLLEENoDomiciliary } =
		usePurchaseUpload();

	return (
		<BoxDropzone
			variant='primary'
			maxFiles={1}
			typeFile='xlsx'
		>
			{({ files, isPending }) => (
				<ActionsUploadPurchase
					files={files}
					isPending={isPending || isDisabled}
					onGenerateIncomeSystemReport={onGenerateLLEEPurchase}
					onGenerateNonResidentPurchases={onGenerateLLEENoDomiciliary}
				/>
			)}
		</BoxDropzone>
	);
};
