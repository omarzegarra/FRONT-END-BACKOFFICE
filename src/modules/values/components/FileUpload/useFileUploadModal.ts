import { useRegisterLetterProvider } from "modules/values/modules/register-letters/providers/RegisterLetterProvider";
import { useEffect, useState } from "react";

interface Props {
	uploadFile: (file: File) => void;
}

export const useFileUploadModal = () => {
	const [step, setStep] = useState(0);
	const { file, onUploadFile } = useRegisterLetterProvider();

	const nextStep = (file?: File[]) => {
		if (step === 0) {
			onUploadFile(file[0]);
		}

		setStep(step + 1);
	};


	const restStep = () => {
		setStep(0);
	};

	return {
		step,
		nextStep,
		restStep,
	};
};
