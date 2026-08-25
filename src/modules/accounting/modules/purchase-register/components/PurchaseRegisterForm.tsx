import { useEffect } from 'react';
import { RegisterForm } from 'modules/accounting/components/RegisterForm';
import { usePurchaseRegister } from '../hooks/usePurchaseRegister';
import { ActionTypeEnum } from 'modules/accounting/const/enums';
import { ExportReportSirePurchase } from 'modules/accounting/interfaces/request/purcharse.request.interface';

interface Props {
	onOpenFacturasSire: (params: ExportReportSirePurchase) => Promise<void>;
	onCompanyChange: (companies: string[]) => void;
	onFilterChange?: () => void;
}

export const PurchaseRegisterForm = ({ onOpenFacturasSire, onCompanyChange, onFilterChange }: Props) => {
	const {
		control,
		handleSubmit,
		fields,
		isDisabled,
		periocityData,
		onSubmit,
		dataCompanyPermission,
		periodicity,
		selectedCompanies,
		handleOpenFacturasSire,
		isRcePropuestaBlocked,
		handleGenerateReportSireComplement,
		yearMaxDate,
		monthMinDate,
		monthMaxDate,
	} = usePurchaseRegister({ onOpenFacturasSire, onFilterChange });

	useEffect(() => {
		onCompanyChange(selectedCompanies);
	}, [selectedCompanies, onCompanyChange]);

	return (
		<RegisterForm
			control={control}
			fieldNames={fields}
			isDisabled={isDisabled}
			onSubmit={handleSubmit((data) => onSubmit(data, ActionTypeEnum.EXPORT))}
			onReportSIRE={handleSubmit((data) =>
				onSubmit(data, ActionTypeEnum.GENERATE_REPORT_SIRE),
			)}
			periodicity={periodicity}
			selectOptions={periocityData}
			hasReportSIRE={true}
			companyOptions={dataCompanyPermission}
			labelButtonExport='Exportar compras a Excel'
			hasPurchaseResgister={true}
			handleCompareSIRE={handleOpenFacturasSire}
				isCompareSIREBlocked={isRcePropuestaBlocked}
			labelButtonGenerateReport='Reporte reemplazo de propuesta RCE'
			handleComplementSIRE={handleGenerateReportSireComplement}
			yearMaxDate={yearMaxDate}
			monthMinDate={monthMinDate}
			monthMaxDate={monthMaxDate}
		/>
	);
};
