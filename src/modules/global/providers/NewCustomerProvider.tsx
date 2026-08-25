'use client';

import { useSteps } from 'modules/customer-registration/hooks/useSteps';
import { useEffect } from 'react';

export const NewCustomerProvider = ({
	children,
}: {
	children: React.ReactNode;
}) => {
	const { resetAllInitialStores } = useSteps();

	useEffect(() => {
		return () => {
			resetAllInitialStores();
		};
	}, []);

	return children;
};
