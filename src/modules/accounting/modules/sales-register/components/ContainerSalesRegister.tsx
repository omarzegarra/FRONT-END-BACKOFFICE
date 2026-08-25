'use client';

import { ContainerAccounting } from 'modules/accounting/components/ContainerAccounting';
import { SalesRegisterForm } from './SalesRegisterForm';
import { SelectStepAccountingProvider } from 'modules/accounting/providers/SelectStepAccountingProvider';
import { SalesUpload } from './SalesUpload';

export const ContainerSalesRegister = () => {
	return (
		<SelectStepAccountingProvider>
			<ContainerAccounting
				titleFirst='Registro de Ventas'
				titleSecond='Generar LLEE ventas'>
				<SalesRegisterForm />
				<SalesUpload />
			</ContainerAccounting>
		</SelectStepAccountingProvider>
	);
};
