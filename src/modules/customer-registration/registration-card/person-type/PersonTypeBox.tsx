'use client';

import { useState } from 'react';
import { SelectPersonType } from './components/SelectPersonType';
import { SelectAccountType } from './components/SelectAccountType';
import { useTypePersonStore } from './store/useTypePersonStore';
import { SelectAccountTypePatrimony } from './components/SelectAccountTypePatrimony';

export const PersonTypeBox = () => {
	const [step, setStep] = useState(1);

	const personType = useTypePersonStore((state) => state.initialValues);

	const nextStep = () => setStep(step + 1);
	const prevStep = () => setStep(step - 1);

	const getStep = () => {
		if (personType.typePerson === '1' && step === 2)
			return <SelectAccountType prevStep={prevStep} />;
		if (personType.typePerson === '3' && step === 2)
			return <SelectAccountTypePatrimony prevStep={prevStep} />;

		return <SelectPersonType nextStep={nextStep} />;
	};

	return <>{getStep()}</>;
};
