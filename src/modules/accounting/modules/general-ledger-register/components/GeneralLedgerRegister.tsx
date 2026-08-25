import { RegisterForm } from 'modules/accounting/components/RegisterForm';
import { useGeneralLedger } from '../hooks/useGeneralLedger';

export const GeneralLedgerRegister = () => {
	const {
		control,
		handleSubmit,
		fields,
		isDisabled,
		dataCompanyPermission,
	} = useGeneralLedger();

	return (
		<RegisterForm
			control={control}
			fieldNames={fields}
			isDisabled={isDisabled}
			onSubmit={handleSubmit}
			companyOptions={dataCompanyPermission}
			labelButtonExport='Exportar Libro Mayor'
		/>
	);
};
