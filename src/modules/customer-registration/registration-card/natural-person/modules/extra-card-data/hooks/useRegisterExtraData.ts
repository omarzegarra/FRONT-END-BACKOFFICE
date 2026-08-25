import { useMutation } from "@tanstack/react-query";
import { registerOtherCard } from "../service/extra-card-data.service";
import { formatExtraCardAdapter } from "../adapter/format-extra-card.adapter";
import { useStatementSourceFundsStore } from "../../statement-source-funds/store/useStatementSourceFundsStore";
import { useClientRegisterStore } from "modules/customer-registration/store/useClientRegisterStore";
import { useCompanyStore } from "modules/customer-registration/registration-card/company-type/store/useCompanyStore";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useGeneralDataPersonStore } from "../../holder-data/store/useGeneralDataPersonStore";
import { usePercentageParticipationStore } from "../../../../percentege-participation/store/usePercentageParticipation";
import { ExtraCardDataSchema } from "../schema/extraCardData.schema";
import { useSteps } from "modules/customer-registration/hooks/useSteps";
import { toast } from "react-toastify";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useExtraCardStore } from "../store/useExtraCardStore";
import { useCoriliLinkageAccountStore } from "modules/customer-registration/registration-card/person-type/store/useCoriliLinkageAccount";
import { useNaturalInvestorProfileStore } from "../../investor-profile/store/useNaturalInvestorProfileStore";
import { useTypeProductStore } from "modules/customer-registration/registration-card/product-type/store/useTypeProductStore";
import { CompanyType } from "@global/constants/enums";
import { saveExceptionFile } from "modules/customer-registration/services/natural-person.service";
import { useExtraCardBodyStore } from "../store/useBodyExtraCardStore";

const companyFile = {
  [CompanyType.SAF]: "fileExceptionSAF",
  [CompanyType.SAB]: "fileExceptionSAB",
  [CompanyType.ST]: "fileExceptionST",
};

export const useRegisterExtraData = () => {
  const sourceFunds = useStatementSourceFundsStore(
    (state) => state.initialValues
  );
  const setCompletedSourceFunds = useStatementSourceFundsStore(
    (state) => state.setIsCompleted
  );
  const customerCode = useClientRegisterStore((state) => state.clientCode);
  const company = useCompanyStore((state) => state.company);
  const user = useAuthStore((state) => state.user);
  const generalData = useGeneralDataPersonStore((state) => state.initialValues);
  const pooledCustomers = usePercentageParticipationStore(
    (state) => state.initialValues
  );
  const setLoader = useLoaderStore((state) => state.setLoader);
  const setInititalValues = useExtraCardStore(
    (state) => state.setInitialValues
  );
  const corilLinkage = useCoriliLinkageAccountStore(
    (state) => state.initialValues
  );
  const investorProfile = useNaturalInvestorProfileStore(
    (state) => state.initialValues
  );
  const bodyExtraCard = useExtraCardBodyStore(state => state.setExtraCardBody)
  
  const productType = useTypeProductStore((state) => state.initialValues);

  const { nextStep } = useSteps();

  const { mutateAsync: onRegisterOtherCard } = useMutation({
    mutationKey: ["registerExtraData"],
    mutationFn: async (data: ExtraCardDataSchema) => {
      setLoader(true);
      const format = formatExtraCardAdapter({
        data,
        corilLinkage,
        sourceFunds,
        customerCode,
        company,
        user,
        docNumber: pooledCustomers.customer
          ? pooledCustomers.customerParticipants[0].documentNumber
          : generalData.docNumber,
        docType: pooledCustomers.customer
          ? pooledCustomers.customerParticipants[0].documentType
          : generalData.docType,
        investorProfile,
        productType,
      });
      setInititalValues({
        companies: data.company,
      });

      bodyExtraCard(format);
      await registerOtherCard(format);
      if(data.exception == "1"){
        for (const com of [...data.company, company]) {
          const formdata = new FormData();
          formdata.append("evidenciaFile", data[companyFile[com]]);
          formdata.append("codEmpresa", com);
          formdata.append("codCliente", customerCode);
          await saveExceptionFile(formdata);
        }
      }
    },
    onSuccess: (response) => {
      setCompletedSourceFunds(true);
      nextStep();
    },
    onError: (error) => {
      toast.error(error.message || "Error al registrar los datos adicionales");
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  return {
    onRegisterOtherCard,
  };
};
