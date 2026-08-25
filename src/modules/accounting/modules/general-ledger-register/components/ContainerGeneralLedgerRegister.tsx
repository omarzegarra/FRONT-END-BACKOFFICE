'use client';

import { ContainerAccounting } from 'modules/accounting/components/ContainerAccounting';
import React from 'react';
import { GeneralLedgerRegister } from './GeneralLedgerRegister';
import { SelectStepAccountingProvider } from 'modules/accounting/providers/SelectStepAccountingProvider';
import { GeneralLedgerUpload } from './GeneralLedgerUpload';

export const ContainerGeneralLedgerRegister = () => {
	return (
		<SelectStepAccountingProvider>
			<ContainerAccounting
				titleFirst='Libro Mayor'
				titleSecond='Generar Libro Mayor'>
				<GeneralLedgerRegister />
				<GeneralLedgerUpload />
			</ContainerAccounting>
		</SelectStepAccountingProvider>
	);
};
