import { useState } from "react";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { IMultiCompanyOption } from "modules/customer-registration/services/jurical-person.service";

interface Props {
  open: boolean;
  onClose?: () => void;
  onContinue?: () => void;
  onConfirm?: (selectedCompany: number) => void;
  companies: IMultiCompanyOption[];
}

export const MultiCompanyModal = ({
  onConfirm,
  onClose,
  open,
  onContinue,
  companies,
}: Props) => {
  const [selectedCompany, setSelectedCompany] = useState<number | null>(null);

  const handleConfirm = () => {
    if (selectedCompany !== null) {
      onConfirm?.(selectedCompany);
    }
  };

  return (
    <CustomModal open={open} onClose={onClose}>
      <div className="space-y-4 pt-8 text-blue-400">
        <div className="flex flex-col gap-2 items-center justify-center mx-auto max-w-md w-full">
          <h2 className="text-lg sm:text-2xl font-medium">Registrar otra empresa</h2>
          <p className="text-center text-medium text-sm sm:text-base">
            Puedes registrar más de una empresa si lo necesitas. ¿Quieres
            agregar otra ahora?
          </p>
        </div>

        <div className="flex flex-col gap-2 w-full">
          {companies.map((company) => {
            const isSelected = selectedCompany === company.codigoEmpresa;
            return (
              <button
                key={company.codigoEmpresa}
                type="button"
                onClick={() => setSelectedCompany(company.codigoEmpresa)}
                className={`border inline-flex items-center gap-2 w-full p-4 rounded-lg transition-colors ${
                  isSelected
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 bg-white hover:border-blue-300"
                }`}
              >
                <span
                  className={`block border relative rounded-full size-5 flex-shrink-0 ${
                    isSelected
                      ? "border-blue-500 before:bg-blue-500 before:content-[''] before:absolute before:w-[80%] before:h-[80%] before:rounded-full before:-translate-x-1/2 before:-translate-y-1/2 before:top-1/2 before:left-1/2"
                      : "border-gray-400"
                  }`}
                />
                <p className={`text-sm sm:text-base ${isSelected ? "text-blue-500" : "text-gray-600"}`}>
                  {company.nombreEmpresa}
                </p>
              </button>
            );
          })}
        </div>

        <div className="grid-cols-1 grid sm:grid-cols-2 gap-4 w-full">
          <CustomButton variant="outline" onClick={onContinue} type="button">
            No, Continuar
          </CustomButton>
          <CustomButton
            onClick={handleConfirm}
            type="button"
            disabled={selectedCompany === null}
          >
            Agregar otra empresa
          </CustomButton>
        </div>
      </div>
    </CustomModal>
  );
};
