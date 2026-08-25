'use client';

import { Skeleton } from '@mui/material';
import { EditLetterForm } from './EditLetterForm/EditLetterForm';
import { TableEditLetter } from './TableEditLetter/TableEditLetter';
import { useEditInstruction } from './useEditInstruction';
import { RowSelectionProvider } from '@global/providers/RowSelectionProvider';
import { RegisterLetterProvider } from '../../providers/RegisterLetterProvider';
import { PaginationTable } from '@ui/Atoms/PaginationTable/PaginationTable';
import { TotalElementSelect } from '@ui/Atoms/TotalElementSelect/TotalElementSelect';

export const EditLetterInstruction = () => {
	const {
		valuesData,
		letterData,
		isFetching,
		totalValueElement,
		totalValuePage,
		setUrlParams,
		size,
		page,
	} = useEditInstruction();

	return (
		<RowSelectionProvider>
			<RegisterLetterProvider>
				<EditLetterForm data={letterData} />
				{valuesData && !isFetching ? (
					<>
						<TableEditLetter data={valuesData} />
						<div className='mt-[25px] mb-3 flex justify-between'>
							<TotalElementSelect
								totalElement={totalValueElement}
								setUrlParams={setUrlParams}
								size={size}
								lastOpntion={totalValueElement}
							/>
							<PaginationTable
								totalPages={totalValuePage}
								setUrlParams={setUrlParams}
								pageParams={page}
							/>
						</div>
					</>
				) : (
					<Skeleton
						variant='rectangular'
						width='100%'
						height={200}
					/>
				)}
			</RegisterLetterProvider>
		</RowSelectionProvider>
	);
};
