import { AssetManagementDashboard } from 'modules/asset-management/modules/asset-management-dashboard/ui/AssetManagementDashboard';
import { Welcome } from 'modules/navigation/components/Welcome/Welcome';
import { Suspense } from 'react';

export default function AssetManagement() {
	return (
		<Suspense>
			<Welcome />
			<AssetManagementDashboard />
		</Suspense>
	);
}
