import { MainDataPatrimony } from 'modules/conciliations/components/data-patrimony/MainDataPatrimony';
import { Suspense } from 'react';

export default function MovimientosBancariosPage() {
	return (
		<Suspense>
			<MainDataPatrimony />
		</Suspense>
	);
}
