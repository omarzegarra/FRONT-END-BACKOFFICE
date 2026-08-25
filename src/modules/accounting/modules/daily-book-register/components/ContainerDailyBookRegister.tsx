'use client';

import { ContainerAccounting } from 'modules/accounting/components/ContainerAccounting';
import { DailyBookRegister } from './DailyBookRegister';
import { SelectStepAccountingProvider } from 'modules/accounting/providers/SelectStepAccountingProvider';
import { DailyBookUpload } from './DailyBookUpload';

export const ContainerDailyBookRegister = () => {
	return (
		<SelectStepAccountingProvider>
			<ContainerAccounting
				titleFirst='Libro Diario'
				titleSecond='Generar Libro Diario'>
				<DailyBookRegister />
				<DailyBookUpload />
			</ContainerAccounting>
		</SelectStepAccountingProvider>
	);
};
