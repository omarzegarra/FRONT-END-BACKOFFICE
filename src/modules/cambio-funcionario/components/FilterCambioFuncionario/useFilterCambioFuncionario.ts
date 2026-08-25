import { useForm } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useNavigationStore } from "modules/navigation/store/useNavigationStore";
import { getCompaniesFilterCustomers } from "modules/customer-registration/services/services-customer-card.service";
import { formatSelectCompanyAdapter2 } from "modules/values/modules/custody/adapter/format-select-custody.adapter";
import { useCambioFuncionarioStore } from "../../store/useCambioFuncionarioStore";

interface FilterFormValues {
  company: string;
  codigoCliente: string;
  nombres: string;
  nroDocumento: string;
}

export const useFilterCambioFuncionario = () => {
  const code = useAuthStore((state) => state.code);
  const moduleSelected = useNavigationStore((state) => state.moduleSelected);
  const optionSelected = useNavigationStore((state) => state.optionsSelected[0]);
  const setBodyRequest = useCambioFuncionarioStore((state) => state.setBodyRequest);
  const setUrlParams = useCambioFuncionarioStore((state) => state.setUrlParams);

  const { data: dataCompanies = [], isFetching: isFetchingCompanies } = useQuery({
    queryKey: ["companies-cambio-funcionario"],
    queryFn: async () => {
      const response = await getCompaniesFilterCustomers({
        codModulo: moduleSelected.code,
        codOpcion: optionSelected.code,
        codUsuario: +code,
      });
      return formatSelectCompanyAdapter2(response.data);
    },
  });

  const { control, handleSubmit, watch, reset } = useForm<FilterFormValues>({
    defaultValues: {
      company: "",
      codigoCliente: "",
      nombres: "",
      nroDocumento: "",
    },
  });

  const watchCompany = watch("company");

  const onSubmit = (data: FilterFormValues) => {
    setUrlParams({ page: 1 });
    setBodyRequest({
      codemp: +data.company,
      codigoCliente: data.codigoCliente ? +data.codigoCliente : null,
      nombres: data.nombres || null,
      nroDocumento: data.nroDocumento || null,
    });
  };

  const onResetValues = () => {
    reset({
      company: "",
      codigoCliente: "",
      nombres: "",
      nroDocumento: "",
    });
    setBodyRequest({
      codemp: null,
      codigoCliente: null,
      nombres: null,
      nroDocumento: null,
    });
  };

  return {
    control,
    handleSubmit,
    onSubmit,
    dataCompanies,
    isFetchingCompanies,
    watchCompany,
    onResetValues,
  };
};
