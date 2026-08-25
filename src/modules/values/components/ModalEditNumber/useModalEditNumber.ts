import { useState } from "react";


export const useModalEditNumber = () => {
  const [step, setStep] = useState(0);

  const handleNextStep = () => {
    setStep(step + 1);
  };

  const handlePrevStep = () => {
    setStep(step - 1);
  };

  const resetStep = () => {
    setStep(0);
  };

  return {
    step,
    handleNextStep,
    handlePrevStep,
    resetStep,
  };

};