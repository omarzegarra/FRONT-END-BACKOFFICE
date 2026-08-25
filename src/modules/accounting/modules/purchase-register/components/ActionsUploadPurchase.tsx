import { ButtonAccounting } from 'modules/accounting/components/ButtonAccounting';

interface PurchaseRegisterActionsProps {
	files: File[];
	isPending: boolean;
	onGenerateNonResidentPurchases?: (file: File) => void;
	onGenerateIncomeSystemReport?: (file: File) => void;
}

export const ActionsUploadPurchase = ({
	files,
	isPending,
	onGenerateIncomeSystemReport,
	onGenerateNonResidentPurchases,
}: PurchaseRegisterActionsProps) => {
	return (
		<div className='space-y-4 mt-4'>
			<ButtonAccounting
				disabled={isPending}
				onClick={() => onGenerateIncomeSystemReport(files[0])}
				label='Generar LLEE compras'
			/>
			<ButtonAccounting
				onClick={() => onGenerateNonResidentPurchases(files[0])}
				label='Generar LLEE compras NO DOMICILIADO'
				disabled={isPending}
			/>
		</div>
	);
};
