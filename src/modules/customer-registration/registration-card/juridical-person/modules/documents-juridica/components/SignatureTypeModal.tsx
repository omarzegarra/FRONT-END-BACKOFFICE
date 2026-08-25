"use client";

import { useState } from "react";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { SIGNATURE_TYPES } from "../const";
import { useSteps } from "modules/customer-registration/hooks/useSteps";
import { RegisterExceptionData } from "../schema";
import { useMutation } from "@tanstack/react-query";
import { registerFichaMultiCompany } from "modules/customer-registration/services/jurical-person.service";
import { saveExceptionFile } from "modules/customer-registration/services/natural-person.service";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { IRegisterFichaJuridicalMulticompany } from "modules/customer-registration/interface/register-ficha-juridical-multicompany";
import { toast } from "react-toastify";
import { useClientRegisterStore } from "modules/customer-registration/store/useClientRegisterStore";
import { useCompanyStore } from "modules/customer-registration/registration-card/company-type/store/useCompanyStore";
import { useMultiCompanyStore } from "../../investment-data-juridical/store/useMultiCompanyStore";
import { CompanyType } from "@global/constants/enums";
import { useInvestmentDataStore } from "../../investment-data-juridical/store/useInvestmentDataStore";
import { useSignatureStore } from "../store/useSignatureStore";

interface SignatureTypeModalProps {
  onClose: () => void;
  exceptionData: RegisterExceptionData;
  hasException: boolean;
}

export const SignatureTypeStep = ({
  onClose,
  exceptionData,
  hasException,
}: SignatureTypeModalProps) => {
  const setLoader = useLoaderStore((state) => state.setLoader);
  const clientCode = useClientRegisterStore((state) => state.clientCode);
  const companyCode = useCompanyStore((state) => state.company);
  const isMultipleCompany = useMultiCompanyStore(
    (state) => state.hasMultiCompany,
  );
  const setSignature = useSignatureStore((state) => state.setValues);

  const confirmationRut = useInvestmentDataStore(
    (state) => state.initialValues.confirmationRut,
  );

  const OTHER_COMPANY =
    isMultipleCompany === "1"
      ? companyCode === CompanyType.SAF
        ? CompanyType.SAB
        : CompanyType.SAF
      : "";

  const [selectedSignature, setSelectedSignature] = useState<string | null>(
    null,
  );

  const { nextStep } = useSteps();

  const { mutateAsync } = useMutation({
    mutationFn: async (body: IRegisterFichaJuridicalMulticompany) => {
      setLoader(true);
      return registerFichaMultiCompany(body);
    },
    onSuccess: (data) => {
      nextStep();
    },
    onError: (err) => {
      toast.error(err.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const handleClose = () => {
    setSelectedSignature(null);
    onClose();
  };

  const handleContinue = async () => {
    const COMPANY_CODES = isMultipleCompany === "1" ? [companyCode, OTHER_COMPANY] : [companyCode];
    setSignature({ selectedSignature: selectedSignature ?? "" });

    await mutateAsync({
      codigoCliente: clientCode,
      codigosEmpresas: COMPANY_CODES,
      requiereRUT: confirmationRut === "1",
      tieneExcepcion: hasException,
      motivoExcepcion: exceptionData.exceptionType ?? "",
      descMotivoExcepcion: exceptionData.reason ?? "",
      tiposDocumentoPj: exceptionData.documents ?? [],
      tipoEnvioFirma: selectedSignature,
    });

    if (hasException && exceptionData.exceptionFiles?.length) {
      for (const empresaFile of exceptionData.exceptionFiles) {
        if (!empresaFile.file) continue;
        const formdata = new FormData();
        formdata.append("evidenciaFile", empresaFile.file);
        formdata.append("codEmpresa", empresaFile.codigoEmpresa);
        formdata.append("codCliente", clientCode);
        await saveExceptionFile(formdata);
      }
    }
  };

  return (
    <div className="flex flex-col items-center w-full max-w-[490px]">
      <h3 className="font-bold text-xl text-[#14205B] mt-6 mb-2 text-center">
        Tipo de Firma
      </h3>

      <p className="text-center text-base text-gray-600 mb-8">
        Seleccione tipo de firma
      </p>

      <div className="grid grid-cols-2 gap-6 w-full mb-8">
        {SIGNATURE_TYPES.map((signatureType) => (
          <div
            key={signatureType.value}
            onClick={() => setSelectedSignature(signatureType.value)}
            className="group cursor-pointer"
          >
            <div
              className={`border-2 rounded-lg p-6 text-center transition-all group-hover:shadow-md ${
                selectedSignature === signatureType.value
                  ? "border-blue-500"
                  : "border-gray-300 hover:border-zinc-400"
              }`}
            >
              <div className="p-4 bg-blue-50 rounded-lg w-max mx-auto mb-4">
                {signatureType.Icon}
              </div>
              <p className="font-semibold text-[#14205B]">
                {signatureType.label}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 w-full">
        <CustomButton variant="outline" onClick={handleClose}>
          Cancelar
        </CustomButton>
        <CustomButton onClick={handleContinue} disabled={!selectedSignature}>
          Continuar
        </CustomButton>
      </div>
    </div>
  );
};
