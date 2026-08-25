'use client';

import dynamic from 'next/dynamic';

const PaymentApplicationContainer = dynamic(
	() =>
		import('./PaymentApplicationContainer').then(
			(module) => module.PaymentApplicationContainer
		),
	{ ssr: false }
);

export const PaymentApplicationClient = () => {
	return <PaymentApplicationContainer />;
};