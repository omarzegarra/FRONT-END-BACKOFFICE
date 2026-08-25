'use client';

import { useSteps } from '@global/hooks/useSteps';
import { GenerateRutStep } from './components/GenerateRutStep';
import { HeaderStepsFormatSeven } from './components/HeaderStepsFormatSeven';
import { DowloadExcelStep } from './components/DowloadExcelStep';
import { GenerateSMVStep } from './components/GenerateSMVStep';

export const FormatSevenContainer = () => {
	const { resetStep, handleNextStep, step } = useSteps();

	const getSteps = () => {
		if (step === 0) {
			return <DowloadExcelStep nextStep={handleNextStep} />;
		}

		if (step === 1) {
			return <GenerateRutStep nextStep={handleNextStep} />;
		}

		if (step === 2) {
			return <GenerateSMVStep reset={resetStep} />;
		}
	};

	return (
		<main className='max-w-7xl mx-auto w-full my-8 bg-white text-black rounded-lg min-h-[calc(100vh-20rem)] flex flex-col'>
			<HeaderStepsFormatSeven step={step} />

			{getSteps()}
		</main>
	);
};
