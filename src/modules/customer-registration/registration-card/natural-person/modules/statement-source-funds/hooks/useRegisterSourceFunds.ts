import { useMutation } from "@tanstack/react-query";
import { useCompanyStore } from "modules/customer-registration/registration-card/company-type/store/useCompanyStore";
import { useClientRegisterStore } from "modules/customer-registration/store/useClientRegisterStore";
import { useGeneralDataPersonStore } from "../../holder-data/store/useGeneralDataPersonStore";
import { usePercentageParticipationStore } from "modules/customer-registration/registration-card/percentege-participation/store/usePercentageParticipation";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { registerSourceOfFunds, saveExceptionFile } from "modules/customer-registration/services/natural-person.service";
import { useStatementSourceFundsStore } from "../store/useStatementSourceFundsStore";
import { StatementSourceFundsSchema } from "../schema/statement-source-funds.schema";
import { formatStatementFundsAdapter } from "../adapter/format-statement-source-funds.adapter";
import { useSteps } from "modules/customer-registration/hooks/useSteps";
import { toast } from "react-toastify";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useActionCardStore } from "modules/customer-registration/store/useActionCardStore";


interface RegisterStatementSourceFunds {
  data: StatementSourceFundsSchema;
}

export const useRegisterSourceFunds = () => {
  const company = useCompanyStore((state) => state.company);
  const customerCode = useClientRegisterStore((state) => state.clientCode);
  const generlData = useGeneralDataPersonStore((state) => state.initialValues);
  const pooledCustomers = usePercentageParticipationStore(
    (state) => state.initialValues
  );

  
  const setLoader = useLoaderStore((state) => state.setLoader);
  const setIsCompleted = useStatementSourceFundsStore(
    (state) => state.setIsCompleted
  );
  const setInitialvalues = useStatementSourceFundsStore(
    (state) => state.setInitialValues
  );
  const user = useAuthStore((state) => state.user);
  const actionCard = useActionCardStore((state) => state.actionCard);
  const { nextStep } = useSteps();

  const { mutateAsync: onRegisterSourceOfFunds } = useMutation({
    mutationKey: ["registerSourceFunds"],
    mutationFn: async ({ data }: RegisterStatementSourceFunds) => {
      setLoader(true);
      if (data.registerOtherCompany === "1") return;

      const fundsDataFormat = formatStatementFundsAdapter({
        data,
        clientCode: customerCode,
        docNumber:
          +pooledCustomers.quantity > 1
            ? pooledCustomers.customerParticipants[0].documentNumber
            : generlData.docNumber,
        docType:
          +pooledCustomers.quantity > 1
            ? pooledCustomers.customerParticipants[0].documentType
            : generlData.docType,
        company,
        user,
        actionCard,
      });
      await registerSourceOfFunds(fundsDataFormat);
      if (data.exception === "1") {
        const formdata = new FormData();
        formdata.append("evidenciaFile", data.fileException);
        formdata.append("codEmpresa", company);
        formdata.append("codCliente", customerCode);
        await saveExceptionFile(formdata);
      }
      setIsCompleted(true);
      return;
    },
    onSuccess: (response, data) => {
      setInitialvalues(data.data);
      nextStep();
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  return {
    onRegisterSourceOfFunds,
  };
};
