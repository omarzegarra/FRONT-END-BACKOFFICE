import { useForm } from "react-hook-form";
import { AdvancedFiltersFormSchema } from "../../schema/advanced-filters-form.schema";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useEffect } from "react";
import { useConsultCardStore } from "modules/customer-registration/modules/consult-card/store/useConsultCardStore";


export const useAdvancedFilters = (onClose: VoidFunction) => {
  const code = useAuthStore((state) => state.code);

  const { control, handleSubmit, reset, watch } = useForm<AdvancedFiltersFormSchema>({
    defaultValues: {
      cavaliCode: "",
      officer: "",
    },
  });

  const setUrlParams = useConsultCardStore((state) => state.setUrlParams);
  const setBodyRequest = useConsultCardStore((state) => state.setBodyRequest);
  const bodyRequest = useConsultCardStore((state) => state.bodyRequest);

  const onSubmit = (data: AdvancedFiltersFormSchema) => {
    setUrlParams({ page: 1 });
    setBodyRequest({
      codigoCavali: data.cavaliCode ? data.cavaliCode : "",
      nombreFuncionario: data.officer ? data.officer : "",
      codUsuario: +code,
    });
    onClose();
  };

  const onReset = () => {
    reset({
      cavaliCode: "",
      officer: "",
    });
  };

  useEffect(() => {
    reset({
      cavaliCode: bodyRequest.codigoCavali || "",
      officer: bodyRequest.nombreFuncionario || "",
    });
  }, []);

  return {
    onSubmit,
    control,
    handleSubmit,
    onReset,
    bodyRequest,
    watch
  };
};
