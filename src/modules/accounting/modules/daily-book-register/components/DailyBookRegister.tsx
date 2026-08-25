import { RegisterForm } from 'modules/accounting/components/RegisterForm';
import { useDailyBook } from '../hooks/useDailyBook';

export const DailyBookRegister = () => {
	const {
		control,
		handleSubmit,
		fields,
		isDisabled,
		dataCompanyPermission,
	} = useDailyBook();

	return (
		<RegisterForm
			control={control}
			fieldNames={fields}
			isDisabled={isDisabled}
			onSubmit={handleSubmit}
			companyOptions={dataCompanyPermission}
			labelButtonExport='Exportar  Libro Diario'
		/>
	);
};
