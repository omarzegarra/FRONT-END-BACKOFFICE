"use client";

import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { formatDateForm } from "@global/utils/formatDateForm";
import { useQueryParamsCustodyStore } from "modules/values/store/useQueryParamsCustodyStore";
import { IAdvancedFilter } from "modules/values/interfaces/filter-advanced-interface";
import { formatAdapterBodyAdvancedFiltersCustody } from "../adapter/format-body-advanced-filters-custody.adapter";

interface Props {
  handleClose: VoidFunction;
}

export const useModalFilter = ({ handleClose }: Props) => {
  const bodyRequest = useQueryParamsCustodyStore((state) => state.bodyRequest);

  const setBodyRequest = useQueryParamsCustodyStore(
    (state) => state.setBodyRequest
  );

  const setUrlParams = useQueryParamsCustodyStore(
    (state) => state.setUrlParams
  );

  const { seriFactura, fechaVencimiento } = bodyRequest;

  const { control, handleSubmit, reset, watch } = useForm<IAdvancedFilter>();

  const onSubmit = (data: IAdvancedFilter) => {
    const newParams = formatAdapterBodyAdvancedFiltersCustody(data);

    setBodyRequest(newParams);

    setUrlParams({ page: 1 });

    handleClose();
  };

  const handleReset = () => {
    reset({
      expirationDate: "",
      invoiceSeries: "",
    });
  };

  useEffect(() => {
    reset({
      invoiceSeries: seriFactura ? seriFactura : "",
      expirationDate: fechaVencimiento ? formatDateForm(fechaVencimiento) : "",
    });
  }, [seriFactura, fechaVencimiento]);

  return {
    control,
    handleSubmit,
    onSubmit,
    handleReset,
  };
};
