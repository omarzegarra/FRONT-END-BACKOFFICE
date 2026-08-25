'use client';

import { RowSelectProvider } from '@global/providers/RowSelectProvider';
import { FilterBoxAssetManagement } from './FilterBoxAssetManagement/FilterBoxAssetManagement';
import { TemplateSearchByCompany } from './TemplateSearchByCompany/TemplateSearchByCompany';
import { useQueryParamsAssetStore } from '../store/useQueryParamsAssetStore';
import { AssetManagementTable } from './AssetManagementTable/AssetManagementTable';

export const AssetManagementContainer = () => {
	const bodyRequest = useQueryParamsAssetStore((state) => state.bodyRequest);

	return (
		<RowSelectProvider>
			<div className='w-full space-y-4'>
				<FilterBoxAssetManagement />
				{bodyRequest.company ? (
					<AssetManagementTable />
				) : (
					<TemplateSearchByCompany />
				)}
			</div>
		</RowSelectProvider>
	);
};
