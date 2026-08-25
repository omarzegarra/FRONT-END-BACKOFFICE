import { RegisterForm } from 'modules/accounting/components/RegisterForm';
import { useSalesRegister } from '../hooks/useSalesRegister';
import { ActionTypeEnum } from 'modules/accounting/const/enums';

export const SalesRegisterForm = () => {
	const {
		control,
		handleSubmit,
		fields,
		isDisabled,
		salesTypeData,
		onSubmit,
		dataCompanyPermission,
		salesTypeWatch,
		handleCompareSalesSIRE
	} = useSalesRegister();

	return (
		<RegisterForm
			control={control}
			fieldNames={fields}
			salesType={salesTypeWatch}
			onSubmit={handleSubmit((data) => onSubmit(data, ActionTypeEnum.EXPORT))}
			onReportSIRE={handleSubmit((data) =>
				onSubmit(data, ActionTypeEnum.GENERATE_REPORT_SIRE),
			)}
			isDisabled={isDisabled}
			selectOptions={salesTypeData}
			hasReportSIRE={true}
			companyOptions={dataCompanyPermission}
			labelButtonExport='Exportar ventas a Excel'
			labelButtonGenerateReport='Reporte reemplazo de propuesta RVIE'
			hasSalesRegister={true}
			handleCompareSIRE={handleCompareSalesSIRE}
		/>
	);
};
