import { useState } from "react";
import { RegisterExceptionModal } from "./RegisterExceptionModal";
import { RegisterExceptionStep } from "./ExceptionSecondStep";
import { SignatureTypeStep } from "./SignatureTypeModal";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { RegisterExceptionData } from "../schema";

interface MainRegisterExceptionProps {
  open: boolean;
  onClose: () => void;
}

export const MainRegisterException = ({
  open,
  onClose,
}: MainRegisterExceptionProps) => {
  const [steps, setSteps] = useState(0);
  const [hasException, setHasException] = useState(false);
  const [exceptionData, setExceptionData] = useState<RegisterExceptionData>({});


  const skipException = () => {
    setSteps((prev) => prev + 2);
  };

  const nextStep = () => {
    setSteps((prev) => prev + 1);
  };

  const resetSteps = () => {
    setSteps(0);
    onClose();
    setHasException(false);
  };

  if (!open) return null;

  const renderStep = () => {
    switch (steps) {
      case 0:
        return (
          <RegisterExceptionModal
            skipException={skipException}
            nextStep={nextStep}
            onChangeException={setHasException}
          />
        );
      case 1:
        return (
          <RegisterExceptionStep nextStep={nextStep} onClose={resetSteps} 
          setExceptionData={setExceptionData}/>
        );
      case 2:
        return <SignatureTypeStep onClose={resetSteps} 
          exceptionData={exceptionData}
          hasException={hasException}
        />;
      default:
        return null;
    }
  };

  return <CustomModal width="500px" open={open} onClose={resetSteps}>{renderStep()}</CustomModal>; 
};
