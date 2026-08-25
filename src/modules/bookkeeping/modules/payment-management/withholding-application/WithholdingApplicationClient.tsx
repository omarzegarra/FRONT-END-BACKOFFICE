'use client';

import dynamic from 'next/dynamic';

const WithholdingApplicationContainer = dynamic(
	() =>
		import('./WithholdingApplicationContainer').then(
			(module) => module.WithholdingApplicationContainer
		),
	{ ssr: false }
);

export const WithholdingApplicationClient = () => {
	return <WithholdingApplicationContainer />;
};