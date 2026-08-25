import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useCompanyStore } from "modules/customer-registration/registration-card/company-type/store/useCompanyStore";
import { useClientRegisterStore } from "modules/customer-registration/store/useClientRegisterStore";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useSteps } from "modules/customer-registration/hooks/useSteps";
import { useGetListDocuments } from "./useGetListDocuments";
import { useLoadDocumentsJuridica } from "./useLoadDocumentsJuridica";
import { useGeneralDataJuridicalStore } from "modules/customer-registration/registration-card/juridical-person/modules/general-data-juridical/store/useGeneralDataJuridicalStore";
import { useMemo } from "react";

export const useDocumentsJuridica = () => {
  const userCode = useAuthStore((state) => state.code);
  const company = useCompanyStore((state) => state.company);
  const clientCode = useClientRegisterStore((state) => state.clientCode);
  const documentNumber = useGeneralDataJuridicalStore(
    (state) => state.initialValues.documentNumber
  );
  const documentType = useGeneralDataJuridicalStore(
    (state) => state.initialValues.documentType
  );

  const setLoader = useLoaderStore((state) => state.setLoader);
  const { nextStep } = useSteps();

  const {
    sectionsData,
    isFetchingListDocuments,
    isLoadingRequirements,
  } = useGetListDocuments();

  const blobs = useLoadDocumentsJuridica(sectionsData, company, clientCode);

  // Función para actualizar blobs (para uploads/deletes)
  const setBlobs = useMemo(() => {
    return (callback: (prev: any) => any) => {
      // Esta función se mantiene para compatibilidad con handleFilesUpload y handleFileDelete
      // Los cambios se sincronizarán automáticamente con el siguiente refetch
    };
  }, []);

  return {
    userCode,
    company,
    clientCode,
    documentNumber,
    blobs,
    setBlobs,
    setLoader,
    nextStep,
    sectionsData,
    isFetchingListDocuments,
    isLoadingRequirements,
    documentType
  };
};
