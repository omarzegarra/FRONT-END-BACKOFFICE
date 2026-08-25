'use client';

import { createContext, useContext, useState } from 'react';

interface SelectStepAccountingType<T> {
	selectedStep: T;
	handleSelectStep: (item: T) => void;
	resetSelectStep: () => void;
	hasChangeAccountingPlan: string;
	handleSetHasChangeAccountingPlan: (value: string) => void;
}

const SelectStepAccountingContext =
	createContext<SelectStepAccountingType<any> | null>(null);

export const SelectStepAccountingProvider = <T,>({
	children,
}: {
	children: React.ReactNode;
}) => {
	const [selectedStep, setSelectedStep] = useState<T | null>(null);

	const [hasChangeAccountingPlan, setHasChangeAccountingPlan] = useState<string>('0');

	const handleSelectStep = (item: T) => {
		setSelectedStep(item);
	};

	const resetSelectStep = () => {
		setSelectedStep(null);
	};

	const handleSetHasChangeAccountingPlan = (value: string) => {
		setHasChangeAccountingPlan(value);
	}

	return (
		<SelectStepAccountingContext.Provider
			value={{
				selectedStep,
				handleSelectStep,
				resetSelectStep,
				hasChangeAccountingPlan,
				handleSetHasChangeAccountingPlan
			}}>
			{children}
		</SelectStepAccountingContext.Provider>
	);
};

export const useSelectStepAccounting = <T,>(): SelectStepAccountingType<T> => {
	const context = useContext(SelectStepAccountingContext);
	if (!context) {
		throw new Error(
			'useRowSelection must be used within a RowSelectionProvider',
		);
	}
	return context;
};
