import { OperationManagementContainer } from 'modules/customer-registration/modules/operations-management/OperationManagementContainer';
import { Suspense } from 'react';

export default function GestionOperacionesPage() {
	return (
		<Suspense>
			<OperationManagementContainer />
		</Suspense>
	);
}
