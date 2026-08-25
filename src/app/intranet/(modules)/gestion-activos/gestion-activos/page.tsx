import { RowSelectProvider } from '@global/providers/RowSelectProvider';
import { AssetManagementContainer } from 'modules/asset-management/modules/asset-management/ui/AssetManagementContainer';
import { Suspense } from 'react';

const AssetManagementPage = () => {
	return (
		<RowSelectProvider>
			<Suspense>
				<AssetManagementContainer />
			</Suspense>
		</RowSelectProvider>
	);
};

export default AssetManagementPage;
