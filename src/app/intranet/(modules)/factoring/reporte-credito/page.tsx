import { CreditReport } from 'modules/factoring/modules/credit-report/ui/CreditReport';
import { Suspense } from 'react';

export default function ReporteCreditoPage() {
	return (
		<Suspense>
			<CreditReport />
		</Suspense>
	);
}
