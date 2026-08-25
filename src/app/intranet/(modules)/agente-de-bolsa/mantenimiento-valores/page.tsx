import { MainCustodyValues } from 'modules/values/modules/custody/components/TableMainCustodyValues/MainCustodyValues';
import { Suspense } from 'react';

export default function MantenimientoValoresPage() {
	return (
		<Suspense>
			<MainCustodyValues />
		</Suspense>
	);
}
