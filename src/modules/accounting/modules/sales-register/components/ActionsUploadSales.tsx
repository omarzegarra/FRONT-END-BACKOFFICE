import { ButtonAccounting } from 'modules/accounting/components/ButtonAccounting';

interface SalesRegisterActionsProps {
	files: File[];
	isPending: boolean;
	onGenerateSalesLedger?: (file: File) => Promise<void>;
}

export const ActionsUploadSales = ({
	files,
	isPending,
	onGenerateSalesLedger,
}: SalesRegisterActionsProps) => {
	return (
		<div className='space-y-4 mt-4'>
			<ButtonAccounting
				disabled={isPending}
				onClick={() => onGenerateSalesLedger(files[0])}
				label='Generar LLEE ventas'
			/>
		</div>
	);
};
