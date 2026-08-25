import { useForm } from "react-hook-form"
import { AddvancedFiltersOperationsSchema } from "../../schema/advancedFiltersOperations.schema";
import { useEffect, useState } from "react";
import { formatDateForm } from "@global/utils/formatDateForm";
import { formatAdapterBodyAdvancedFiltersOperations } from "../../adapter/body-advanced-filters.adapter";
import { useQuery } from "@tanstack/react-query";
import { useQueryParamsCustodyStore } from "modules/values/store/useQueryParamsCustodyStore";
import { getInvestments } from "modules/values/services/values.service";
import { formatSelectInvestmentAdapter } from "modules/values/modules/register-letters/adapter/format-select-register-value.adapter";


export const useAdvancedFiltersOperations = (handleClose: VoidFunction) => {

  const [searchInvestment, setSearchInvestment] = useState("");

  const { control, handleSubmit, reset, watch } = useForm<AddvancedFiltersOperationsSchema>({});

  const bodyRequest = useQueryParamsCustodyStore((state) => state.bodyRequest);

  const setBodyRequest = useQueryParamsCustodyStore(
    (state) => state.setBodyRequest
  );

  const setUrlParams = useQueryParamsCustodyStore(
    (state) => state.setUrlParams
  );

  const { data: dataInvestment = [], isFetching: isFetchingInvestment } = useQuery({
    queryKey: ["get-investments-filters", searchInvestment],
    queryFn: async() => {
      if (!searchInvestment) return [];
      const response = await getInvestments(searchInvestment);
      const data = formatSelectInvestmentAdapter(response.data);
      return data;
    }
  })


  const { seriFactura, fechaVencimiento, fechaEmision, nemonicoVa  } = bodyRequest;
  
  const onSubmit = (data: AddvancedFiltersOperationsSchema) => {

    const newParam = formatAdapterBodyAdvancedFiltersOperations(data);

    setBodyRequest(newParam);
    setUrlParams({ page: 1 });

    handleClose();
  };

  const handleReset = () => {
    reset({
      documentNumber: "",
      investment: "",
      issueDate: "",
      expirationDate:""
    })
  }

  useEffect(() => {
    reset({
      documentNumber: seriFactura ? seriFactura : "",
      investment: nemonicoVa ? nemonicoVa : "",
      issueDate: fechaEmision ? formatDateForm(fechaEmision) : "",
      expirationDate: fechaVencimiento ? formatDateForm(fechaVencimiento) : ""
    })
  }, [seriFactura, fechaVencimiento, fechaEmision, nemonicoVa])

  useEffect(() => {
    if (nemonicoVa) {
      setSearchInvestment(nemonicoVa);
    }
  }, [])
  

  return {
    control,
    handleSubmit,
    onSubmit,
    handleReset,
    dataInvestment,
    isFetchingInvestment,
    setSearchInvestment
  }
}
