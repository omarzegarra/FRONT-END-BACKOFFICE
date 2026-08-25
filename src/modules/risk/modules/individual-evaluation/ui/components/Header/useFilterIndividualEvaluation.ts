import { useForm } from "react-hook-form";

import { yupResolver } from "@hookform/resolvers/yup";
import { FilterIndividualEvaluationSchema, filterIndividualEvaluationSchema } from "../../../schema/filter-individual-evaluation.schema";

const defaultValuesFilter: FilterIndividualEvaluationSchema = {
  ruc: "",
  date: "",
  requiredCoril: "1",
};

export const useFilterIndividualEvaluation = () => {
  const {
    control,
    formState: { isValid },
    handleSubmit,
    reset,
  } = useForm<FilterIndividualEvaluationSchema>({
    defaultValues: defaultValuesFilter,
    resolver: yupResolver(filterIndividualEvaluationSchema),
    mode: "all",
  });

  const handleResetForm = () => {
    reset(defaultValuesFilter);
  };

  return {
    control,
    isValid,
    handleSubmit,
    handleResetForm,
  };
};
