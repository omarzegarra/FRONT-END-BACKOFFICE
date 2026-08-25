import { useGetRequiredQuery } from "modules/values/hooks/useGetRequiredQuery";
import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useQueryParamsLetterStore } from "../../store/useQueryParamsLetter";
import { formatDateToYYYYMMDD } from "@global/utils/formatDate";
import { useCompanyPermission } from "modules/values/hooks/useCompanyPermission";
import { useCustomers } from "modules/values/hooks/useCustomers";
import { FiltersBoxProps } from "modules/values/interfaces/filter-box-interface";
import { useQueryParamsCustodyStore } from "modules/values/store/useQueryParamsCustodyStore";
import { formatAdapterBodyCustody } from "modules/values/modules/custody/adapter/format-body-custody.adapter";
import { on } from "events";

export const useMainFiltersLetterInstructions = () => {
  const [seachCustomer, setSeachCustomer] = useState("");
  const [searchRequired, setSearchRequired] = useState("");
  const codes = useQueryParamsLetterStore((state) => state.initialCodes);
  const resetCodes = useQueryParamsLetterStore((state) => state.resetCodes);
  const resetState = useQueryParamsCustodyStore((state) => state.resetState);
  const setUrlParams = useQueryParamsCustodyStore(
    (state) => state.setUrlParams
  );
  const setBodyRequest = useQueryParamsCustodyStore(
    (state) => state.setBodyRequest
  );

  const { control, handleSubmit, watch, reset: resetForm, getValues } = useForm<FiltersBoxProps>({
    defaultValues: {
      company: "",
      customer: "",
      dateStart: "",
      dateEnd: "",
      isin: "",
      letterNumber: "",
      required: "",
      valueNumber: "",
    },
  });



  useEffect(() => {
    return () => {
      resetState();
      resetCodes();
    };
  }, [resetCodes, resetState]);

  const company = watch("company");
  const dateStart = watch("dateStart");
  const watchAllFields = watch();

  const { dataCompanyPermission, isFetchingCompanyPermission } =
    useCompanyPermission();

  const { dataCustomers, isFetchingCustomers } = useCustomers(
    company,
    seachCustomer
  );

  const { dataRequired, isFetchingRequired } = useGetRequiredQuery({
    searchRequired,
    company
  });

  const onSubmit = useCallback((data: FiltersBoxProps) => {
    const newParams = formatAdapterBodyCustody(data);
    setBodyRequest(newParams);
    setUrlParams({ page: 1 });
  },[setBodyRequest, setUrlParams]);

    useEffect(() => {
    if (codes.companyCode !== 0 && codes.letterCode !== 0) {
      resetForm({
        company: codes.companyCode.toString(),
        letterNumber: codes.letterCode.toString(),
        dateStart: !codes.startDay ? new Date().toISOString().split("T")[0] : formatDateToYYYYMMDD(codes.startDay),
      });

      const formValues = getValues();
      onSubmit(formValues);
    }
  }, [codes.companyCode, codes.letterCode, codes.startDay, getValues, onSubmit, resetForm]);

  return {
    control,
    handleSubmit,
    onSubmit,
    seachCustomer,
    dataCompanyPermission,
    isFetchingCompanyPermission,
    dataCustomers,
    isFetchingCustomers,
    dataRequired,
    isFetchingRequired,
    setSeachCustomer,
    setSearchRequired,
    company,
    dateStart,
    watchAllFields
  };
};
