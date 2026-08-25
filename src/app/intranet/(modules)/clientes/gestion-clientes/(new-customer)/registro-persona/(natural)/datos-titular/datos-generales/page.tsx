import { GeneralData } from 'modules/customer-registration/registration-card/natural-person/modules/holder-data/components/GeneralData';
import { Suspense } from 'react';

export default function DatosGeneralesPage() {
	return (
		<Suspense>
			<GeneralData/>
		</Suspense>
	);
}
