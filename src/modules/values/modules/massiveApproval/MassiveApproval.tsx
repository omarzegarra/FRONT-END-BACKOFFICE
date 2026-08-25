'use client';
import { HeadMassiveApproval } from './components/HeadMassiveApproval/HeadMassiveApproval';
import { IValuesCustodyLetter } from '../../interfaces/response/custody-letter.interface';
import { TableValuesMassive } from './components/TableValuesMassive/TableValuesMassive';
import { RowSelectProvider } from '@global/providers/RowSelectProvider';

interface MassiveApprovalProps {
	companyCode: string;
	letterCode: string;
}

export const MassiveApproval = ({
	companyCode,
	letterCode,
}: MassiveApprovalProps) => {
	return (
		<RowSelectProvider<IValuesCustodyLetter>>
			<HeadMassiveApproval
				companyCode={companyCode}
				letterCode={letterCode}
			/>
			<TableValuesMassive
				companyCode={companyCode}
				letterCode={letterCode}
			/>
		</RowSelectProvider>
	);
};
