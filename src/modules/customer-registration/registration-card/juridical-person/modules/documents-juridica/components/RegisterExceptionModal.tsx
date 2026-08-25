"use client";

import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { DocumentTextIcon } from "@global/icons";

interface RegisterExceptionModalProps {
  skipException: () => void;
  nextStep: () => void;
  onChangeException: (hasException: boolean) => void;
}

export const RegisterExceptionModal = ({
  skipException,
  nextStep,
  onChangeException,
}: RegisterExceptionModalProps) => {

  const omitException = () => {
    skipException();
    onChangeException(false);
  };

  const nextStepException = () => {
    nextStep();
    onChangeException(true);
  };

  return (
    <div className="flex flex-col items-center w-full  mx-auto">
      <div className="w-full mt-6 space-y-2">
        <div className="text-center space-y-4 py-8">
          <div className="flex justify-center">
            <DocumentTextIcon sx={{ color: "#14205B", fontSize: "50px" }} />
          </div>
          <div className="space-y-2">
            <h3 className="font-medium text-lg sm:text-xl text-[#14205B]">
              Registrar excepción
            </h3>
            <p className="text-sm sm:text-base text-gray-700">
              ¿Desea agregar una excepción al proceso?
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          <CustomButton variant="outline" onClick={omitException}>
            Omitir
          </CustomButton>
          <CustomButton onClick={nextStepException}>Registrar excepción</CustomButton>
        </div>
      </div>
    </div>
  );
};
