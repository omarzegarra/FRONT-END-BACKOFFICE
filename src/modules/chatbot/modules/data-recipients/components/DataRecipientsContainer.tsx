'use client';

import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { DataRecipientsTable } from './DataRecipientsTable/DataRecipientsTable';
import { FilterBoxDataRecipients } from './FilterBoxDataRecipients/FilterBoxDataRecipients';
import {
	RowSelectProvider,
	useRowSelect,
} from '@global/providers/RowSelectProvider';

interface Props {
	onContinue?: (selected: any[]) => void;
}

export const DataRecipientsContainer = ({ onContinue }: Props) => {
	const { selectRow } = useRowSelect();

	return (
		<div className='w-full flex flex-1 gap-4 items-center justify-between flex-col'>
			<div className='space-y-4 w-full'>
				<FilterBoxDataRecipients />
				<DataRecipientsTable />
			</div>

			<div className='flex items-center justify-center flex-col gap-4 w-full'>
				<CustomButton
					className='w-full max-w-[250px]'
					disabled={selectRow.length === 0}
					onClick={() => onContinue?.(selectRow)}>
					Continuar {selectRow.length > 0 ? `(${selectRow.length})` : ''}
				</CustomButton>
			</div>
		</div>
	);
};

export const DataRecipientsMainContainer = ({ onContinue }: Props) => {
	return (
		<RowSelectProvider>
			<DataRecipientsContainer onContinue={onContinue} />
		</RowSelectProvider>
	);
};
