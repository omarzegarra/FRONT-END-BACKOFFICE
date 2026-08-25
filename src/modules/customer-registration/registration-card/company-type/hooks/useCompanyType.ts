import { useForm } from "react-hook-form";
import {
  companyTypeSchema,
  CompanyTypeSchema,
} from "../schema/companyType.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useCompanyStore } from "../store/useCompanyStore";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  postShowSignatures,
} from "modules/customer-registration/services/customer-registration.service";
import { useRouter } from "next/navigation";
import { BASE_INTRANET, CompanyType } from "@global/constants/enums";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { useInitialFormReset } from "../../natural-person/hooks/useInitialFormReset";
import { useGetCompanies } from "modules/customer-registration/hooks/useGetCompanies";
import { useClientRegisterStore } from "modules/customer-registration/store/useClientRegisterStore";

export const useCompanyType = () => {
  const setCompany = useCompanyStore((state) => state.setValues);
  const setLoader = useLoaderStore((state) => state.setLoader);

  const company = useCompanyStore((state) => state.company);
  const isCompleted = useCompanyStore((state) => state.isCompleted);

  const {
    handleSubmit,
    control,
    formState: { isValid },
    reset,
  } = useForm<CompanyTypeSchema>({
    defaultValues: {
      company,
    },
    resolver: yupResolver(companyTypeSchema),
    mode: "onChange",
  });

  const router = useRouter();

  const { mutateAsync: onShowSignatureByCompany } = useMutation({
    mutationKey: ["showSignatureByCompany"],
    mutationFn: async (companyId: string) => {
      setLoader(true);
      return await postShowSignatures(companyId);
    },
    onSuccess: (_, company) => {
      setCompany({ company, isCompleted: true });

      if (CompanyType.SAF === company) {
        router.push(
          `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/tipo-producto`
        );
        return;
      } else {
        router.push(
          `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/tipo-persona`
        );
      }
    },
    onError: (error) => {
      toast.error(error.message || "Error al mostrar la firma de la empresa");
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const onSubmit = (data: CompanyTypeSchema) => {
    onShowSignatureByCompany(data.company);
  };

  const { dataCustomerCompanies, isFetchingCustomerCompanies } = useGetCompanies(["66"]);

  useInitialFormReset({
    initialValues: { company },
    reset,
    isCompleted,
  });

  return {
    handleSubmit,
    control,
    onSubmit,
    isValid,
    dataCustomerCompanies,
    isFetchingCustomerCompanies,
  };
};
