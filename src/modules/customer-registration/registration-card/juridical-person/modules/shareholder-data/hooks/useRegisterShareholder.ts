import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import { registerShareholderData } from "modules/customer-registration/services/jurical-person.service";
import { toast } from "react-toastify";
import { buildShareholderPayload } from "../adapter/shareholder-data.adapter";
import { ShareholderDataNaturalSchema } from "../schema/shareholder-data-natural.schema";
import { ShareholderDataJuridicalSchema } from "../schema/shareholder-data-juridical.schema";
import { useClientRegisterStore } from "modules/customer-registration/store/useClientRegisterStore";
import { useCompanyStore } from "modules/customer-registration/registration-card/company-type/store/useCompanyStore";
import { useAuthStore } from "@global/store/auth/useAuthStore";

export const useRegisterShareholder = ({ setValue, typePerson }) => {
  const setLoader = useLoaderStore((state) => state.setLoader);
  const customerCode = useClientRegisterStore((state) => state.clientCode);
  const companyCode = useCompanyStore((state) => state.company);
  const userName = useAuthStore((state) => state.user);

  const { mutateAsync } = useMutation({
    mutationFn: (body: ShareholderDataNaturalSchema | ShareholderDataJuridicalSchema) => {
      setLoader(true);
      const formatData = buildShareholderPayload({
      data: body,
      tipoPersona: typePerson,
      codigoCliente: customerCode,
      codigoEmpresa: companyCode,
      userName,
    });

      return registerShareholderData(formatData);
    },
    onSuccess: (data) => {
      console.log(data)
      if (data.data?.codigoSecuencial !== 0) {
        setValue("secuentialCode", data.data.codigoSecuencial, {
          shouldValidate: true,
        });
      }

      toast.success(data.message);
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  return {
    mutateAsync,
  };
};
