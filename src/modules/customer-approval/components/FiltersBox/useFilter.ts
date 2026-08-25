import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";

import { formatDateForm } from "@global/utils/formatDateForm";
import { useGetRequiredQuery } from "modules/values/hooks/useGetRequiredQuery";
import { useMutation } from "@tanstack/react-query";

import { toast } from "react-toastify";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useCompanyPermission } from "modules/values/hooks/useCompanyPermission";
import { useCustomers } from "modules/values/hooks/useCustomers";
import { FiltersBoxProps } from "modules/values/interfaces/filter-box-interface";
import { useQueryParamsCustodyStore } from "modules/values/store/useQueryParamsCustodyStore";
import { exportExcel } from "modules/values/services/custody.service";
import { INITIAL_VALUES_BODY_REQUEST } from "modules/values/consts";
import { formatAdapterBodyCustody } from "modules/values/modules/custody/adapter/format-body-custody.adapter";
import { useRowSelection } from "@global/providers/RowSelectionProvider";
import { useQueryParamsLetterStore } from "modules/values/modules/register-letters/store/useQueryParamsLetter";

export const useFilter = () => {
  const [modalReports, setModalReports] = useState(false);
  const [seachCustomer, setSeachCustomer] = useState("");
  const [searchRequired, setSearchRequired] = useState("");

  const setLoader = useLoaderStore((state) => state.setLoader);

  const bodyRequest = useQueryParamsCustodyStore((state) => state.bodyRequest);
  const urlParams = useQueryParamsCustodyStore((state) => state.urlParams);
  const setUrlParams = useQueryParamsCustodyStore(
    (state) => state.setUrlParams
  );
  const setBodyRequest = useQueryParamsCustodyStore(
    (state) => state.setBodyRequest
  );
  const resetCodes = useQueryParamsLetterStore((state) => state.resetCodes);

  const { selectRow, resetSelectRow } = useRowSelection();

  const {
    codEmpresa,
    fechaInicio,
    fechaFin,
    isin,
    codCliente,
    codObligado,
    numCarta,
    numValor,
  } = bodyRequest;


  const { control, handleSubmit, watch, reset } = useForm<FiltersBoxProps>({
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

  const { mutateAsync: onExportExcel, isPending: isPendingExcel } = useMutation({
    mutationKey: ["exportExcel"],
    mutationFn: () => {
      if (!bodyRequest.codEmpresa && selectRow.length === 0) return;
      setLoader(true);

      const lettersCode = selectRow.map((item) => item.letterCode.toString());

      return exportExcel({codEmpresa: bodyRequest.codEmpresa, codCartas: lettersCode});
    },
    onSuccess: (data) => {
      resetSelectRow();
      const url = window.URL.createObjectURL(data);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'archivo.xlsx';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      
    },
    onError: (error) => {
      toast.error(error.message);

    },
    onSettled: () => {
      setLoader(false);
    }
  });


  const onSubmit = (data: FiltersBoxProps) => {
    const newParams = formatAdapterBodyCustody(data);
    setBodyRequest(newParams);
    setUrlParams({ page: 1 });
  };

  const handleOpenModalReports = () => {
    setModalReports(true);
  };

  const handleCloseModalReports = () => {
    setModalReports(false);
  };

  const handleResetForm = () => {
    reset(INITIAL_VALUES_BODY_REQUEST);
    resetCodes();
  };

  useEffect(() => {
    reset({
      company: codEmpresa ? codEmpresa.toString() : "",
      dateStart: fechaInicio ? formatDateForm(fechaInicio) : "",
      dateEnd: fechaFin ? formatDateForm(fechaFin) : "",
      isin: isin ? isin.toString() : "",
      customer: codCliente ? codCliente.toString() : "",
      required: codObligado ? codObligado.toString() : "",
      letterNumber: numCarta ? numCarta : "",
      valueNumber: numValor ? numValor : "",
    });
  }, [
    codEmpresa,
    fechaInicio,
    fechaFin,
    isin,
    codCliente,
    codObligado,
    numCarta,
    numValor,
  ]);

  return {
    control,
    handleSubmit,
    onSubmit,
    modalReports,
    handleOpenModalReports,
    handleCloseModalReports,
    dataCompanyPermission,
    isFetchingCompanyPermission,
    dataCustomers,
    isFetchingCustomers,
    setSeachCustomer,
    seachCustomer,
    dataRequired,
    isFetchingRequired,
    setSearchRequired,
    company,
    dateStart,
    handleResetForm,
    watchAllFields,
    onExportExcel,
    isPendingExcel,
    selectRow,
  };
};
