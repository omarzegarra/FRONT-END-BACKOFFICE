'use client';

import { RowSelectionProvider } from '@global/providers/RowSelectionProvider';
import { FiltersBox } from 'modules/values/components/FiltersBox/FiltersBox';
import { Skeleton } from '@mui/material';
import { TotalElementSelect } from '@ui/Atoms/TotalElementSelect/TotalElementSelect';
import { PaginationTable } from '@ui/Atoms/PaginationTable/PaginationTable';
import { useOperationCustody } from 'modules/values/hooks/useOperationCustody';
import { TableMainCustodyValues } from './TableOperationalValues';


export const MainCustodyContainer = () => {
	const {
		totalElement,
		size,
		page,
		totalPages,
		setUrlParams,
		isFetchingCustody,
		dataTableCustody,
		resetSelectRow,
	} = useOperationCustody();

	return (
		<>
			<FiltersBox
				dataLength={dataTableCustody.length}
				isPending={isFetchingCustody}
			/>
			{isFetchingCustody ? (
				<Skeleton
					variant='rectangular'
					width='100%'
					height='400px'
				/>
			) : (
				<TableMainCustodyValues dataTableCustody={dataTableCustody} />
			)}
			<div className='mt-[25px] mb-3 flex justify-between'>
				{isFetchingCustody ? (
					<Skeleton
						variant='rectangular'
						width={200}
						height={48}
					/>
				) : (
					<TotalElementSelect
						totalElement={totalElement}
						setUrlParams={setUrlParams}
						size={size}
						clearRowSelect={resetSelectRow}
						lastOpntion={totalElement}
					/>
				)}
				{isFetchingCustody ? (
					<Skeleton
						variant='rectangular'
						width={200}
						height={48}
					/>
				) : (
					<PaginationTable
						totalPages={totalPages}
						setUrlParams={setUrlParams}
						pageParams={page}
						clearRowSelect={resetSelectRow}
					/>
				)}
			</div>
		</>
	);
};

export const MainCustodyValues = () => {
	return (
		<RowSelectionProvider>
			<MainCustodyContainer />
		</RowSelectionProvider>
	);
};
