'use client';
import { InfoForm } from 'modules/conasev/modules/operational-information/components/infoForm';
import { Suspense } from 'react';

export default function CustodiaPage() {
	return (
		<Suspense>
			<InfoForm />
		</Suspense>
	);
}
