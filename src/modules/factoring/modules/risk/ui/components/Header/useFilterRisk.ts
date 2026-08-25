import { yupResolver } from "@hookform/resolvers/yup";
import {
  filterRiskSchema,
  FilterRiskSchema,
} from "modules/factoring/modules/risk/schema/filter-risk.schema";
import { useForm } from "react-hook-form";

const defaultValuesFilter: FilterRiskSchema = {
  ruc: "",
  companyName: "",
  registrationDate: "",
  typeCustomer: "",
  company: "",
};

export const useFilterRisk = () => {
  const {
    control,
    formState: { isValid },
    handleSubmit,
    reset,
  } = useForm<FilterRiskSchema>({
    defaultValues: defaultValuesFilter,
    mode: "onChange",
    resolver: yupResolver(filterRiskSchema),
  });

  const onSubmit = (data: FilterRiskSchema) => {
    console.log({ data });
  };

  const handleResetForm = () => {
    reset(defaultValuesFilter);
  };

  return {
    control,
    isValid,
    handleSubmit,
    onSubmit,
    handleResetForm,
  };
};
