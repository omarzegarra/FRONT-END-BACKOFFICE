import { useState } from 'react';

export const useSteps = () => {
	const [step, setStep] = useState(0);

	const resetStep = () => {
		setStep(0);
	};

	const handleNextStep = () => {
		setStep(step + 1);
	};

	const handlePrevStep = () => {
		setStep(step - 1);
	};

	return {
		step,
		resetStep,
		handleNextStep,
		handlePrevStep,
	};
};
