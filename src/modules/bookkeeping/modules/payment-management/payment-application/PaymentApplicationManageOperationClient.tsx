'use client';

import dynamic from 'next/dynamic';

const PaymentApplicationManageOperationContainer = dynamic(
	() =>
		import('./PaymentApplicationManageOperationContainer').then(
			(module) => module.PaymentApplicationManageOperationContainer
		),
	{ ssr: false }
);

export const PaymentApplicationManageOperationClient = () => {
	return <PaymentApplicationManageOperationContainer />;
};