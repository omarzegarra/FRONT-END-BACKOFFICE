import { useMutation } from "@tanstack/react-query";
import { IRegisterMultiCompanyBody } from "../interfaces/multi-company.interface";
import { registerMultiCompany } from "../services/muti-company.service";

export const useRegisterMultiCompany = () => {
  const {
    mutateAsync: onRegisterMultiCompany,
    isPending: isPendingRegisterMultiCompany,
    data: registerMultiCompanyResponse,
  } = useMutation({
    mutationKey: ["register-multi-company"],
    mutationFn: (body: IRegisterMultiCompanyBody) => registerMultiCompany(body),
  });

  return {
    onRegisterMultiCompany,
    isPendingRegisterMultiCompany,
    registerMultiCompanyResponse,
  };
};
