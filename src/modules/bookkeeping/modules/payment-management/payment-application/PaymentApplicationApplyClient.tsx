'use client';

import dynamic from 'next/dynamic';

const PaymentApplicationApplyContainer = dynamic(
	() => import('./PaymentApplicationApplyContainer').then((module) => module.PaymentApplicationApplyContainer),
	{ ssr: false }
);

export const PaymentApplicationApplyClient = () => {
	return <PaymentApplicationApplyContainer />;
};