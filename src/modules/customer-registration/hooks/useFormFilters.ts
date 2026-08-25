import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useNavigationStore } from "modules/navigation/store/useNavigationStore";
import { useForm } from "react-hook-form";
import { RegistrationCardFormSchema } from "../schema/registration-card-form.schema";
import { useQuery } from "@tanstack/react-query";
import { getCompaniesFilterCustomers, getCustomerStatus } from "../services/services-customer-card.service";
import { formatSelectCompanyAdapter2 } from "modules/values/modules/custody/adapter/format-select-custody.adapter";
import { formatSelectAdapter } from "@global/adapters/format-select.adapter";
import { useConsultCardStore } from "../modules/consult-card/store/useConsultCardStore";

export const useFormFilters = () => {
  const code = useAuthStore((state) => state.code);
  const user = useAuthStore((state) => state.user);
  const auth = useAuthStore((state) => state.auth);
  const moduleSelected = useNavigationStore((state) => state.moduleSelected) ?? { code: 18 };
const optionSelected = useNavigationStore((state) => state.optionsSelected[0]) ?? { code: 307 };
  const setBodyRequest = useConsultCardStore((state) => state.setBodyRequest);

  console.log("moduleSelected:", moduleSelected);
  console.log("optionSelected:", optionSelected);
  console.log("code:", code);

  const { data: dataCompanies, isFetching: isFetchingCompanies } = useQuery({
    queryKey: ["companies-card-management", moduleSelected?.code, optionSelected?.code, code],
    queryFn: async () => {
      const response = await getCompaniesFilterCustomers({
        codModulo: moduleSelected.code?? 18,
        codOpcion: optionSelected.code?? 307,
        codUsuario: +code,
      });

      const data = formatSelectCompanyAdapter2(response.data);
      return data;
    },
    enabled: !!moduleSelected?.code && !!optionSelected?.code && !!code,
  });

  const { data:dataCustomerStatus, isFetching:isFetchingCustomerStatus } = useQuery({
    queryKey: ["customer-status"],
    queryFn: async() => {
      const response = await getCustomerStatus();
      const data = formatSelectAdapter(response.data)
      return data;
    }
  })

  const { control, handleSubmit, watch, reset } = useForm<RegistrationCardFormSchema>({
    defaultValues: {
      company: "",
      status: "",
      customerCode: "",
      lastNames: "",
      documentNumber: "",
    },
  });

  const watchCompany = watch("company");

  const onResetValues = () => {
    reset({
      company: "",
      status: "",
      customerCode: "",
      lastNames: "",
      documentNumber: "",
    });
    setBodyRequest({
      codigoCavali: "",
      nombreFuncionario: "",
    })
  }

  return {
    code,
    user,
    moduleSelected,
    optionSelected,
    control,
    handleSubmit,
    dataCompanies,
    isFetchingCompanies,
    dataCustomerStatus,
    isFetchingCustomerStatus,
    watchCompany,
    onResetValues,
    auth
  };
};
