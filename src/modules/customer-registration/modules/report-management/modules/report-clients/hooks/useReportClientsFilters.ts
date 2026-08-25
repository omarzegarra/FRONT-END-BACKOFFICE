"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useNavigationStore } from "modules/navigation/store/useNavigationStore";
import { useReportClientsStore } from "../store/useReportClientsStore";
import { ReportClientsFormSchema } from "../schema/report-clients-form.schema";
import {
  getCompaniesFilterCustomers,
  getCustomerStatus,
} from "modules/customer-registration/services/services-customer-card.service";
import { getListAuthorizedReport } from "../service/report-clients.service";
import { formatSelectCompanyAdapter2 } from "modules/values/modules/custody/adapter/format-select-custody.adapter";
import { formatSelectAdapter } from "@global/adapters/format-select.adapter";

export const useReportClientsFilters = () => {
  const code = useAuthStore((state) => state.code);
  const user = useAuthStore((state) => state.user);
  const moduleSelected = useNavigationStore((state) => state.moduleSelected);
  const optionSelected = useNavigationStore(
    (state) => state.optionsSelected[0]
  );
  const setUrlParams = useReportClientsStore((state) => state.setUrlParams);
  const setBodyRequest = useReportClientsStore(
    (state) => state.setBodyRequest
  );
  const setEmpresaNombre = useReportClientsStore(
    (state) => state.setEmpresaNombre
  );
  const setCanExport = useReportClientsStore((state) => state.setCanExport);
  const canExport = useReportClientsStore((state) => state.canExport);
  const reset = useReportClientsStore((state) => state.reset);

  const { control, handleSubmit, watch, reset: resetForm } =
    useForm<ReportClientsFormSchema>({
      defaultValues: {
        company: "",
        status: "",
        officer: "",
        customerCode: "",
        documentNumber: "",
        clientName: "",
        dateFrom: null,
        dateTo: null,
      },
    });

  const watchCompany = watch("company");
  const watchDateFrom = watch("dateFrom");
  const watchDateTo = watch("dateTo");

  useEffect(() => {
    const subscription = watch(() => {
      setCanExport(false);
    });
    return () => subscription.unsubscribe();
  }, [watch, setCanExport]);

  const { data: dataCompanies, isFetching: isFetchingCompanies } = useQuery({
    queryKey: ["report-clients-companies"],
    queryFn: async () => {
      const response = await getCompaniesFilterCustomers({
        codModulo: moduleSelected.code,
        codOpcion: optionSelected.code,
        codUsuario: +code,
      });
      return formatSelectCompanyAdapter2(response.data);
    },
  });

  const { data: dataCustomerStatus, isFetching: isFetchingCustomerStatus } =
    useQuery({
      queryKey: ["report-clients-status"],
      queryFn: async () => {
        const response = await getCustomerStatus();
        return formatSelectAdapter(response.data);
      },
    });

  const { data: dataOfficers, isFetching: isFetchingOfficers } = useQuery({
    queryKey: ["report-clients-officers", watchCompany],
    queryFn: async () => {
      const response = await getListAuthorizedReport(watchCompany);
      return response.data.map((item) => ({
        label: item.desFuncionario,
        value: item.codFuncionario,
      }));
    },
    enabled: !!watchCompany,
  });
  const formatDate = (date: Date | null): string | null => {
  if (!date) return null;

  const d = new Date(date);
  const day = String(d.getUTCDate()).padStart(2, "0");
  const month = String(d.getUTCMonth() + 1).padStart(2, "0");
  const year = d.getUTCFullYear();

  return `${day}/${month}/${year}`;
};

const onSubmit = (data: ReportClientsFormSchema) => {
  const companyName =
    dataCompanies?.find((c) => c.value === data.company)?.label ?? "";

  setEmpresaNombre(companyName);
  setUrlParams({ page: 1 });

  setBodyRequest({
    codigoEmpresa: data.company || null,
    estado: data.status || null,
    funcionario: data.officer || null,
    codigoCliente: data.customerCode || null,
    numeroDocumento: data.documentNumber || null,
    cliente: data.clientName || null,
    fechaDesde: formatDate(data.dateFrom),
    fechaHasta: formatDate(data.dateTo),
  });

  setCanExport(true);
};

  const getExportParams = () => {
    const values = watch();
    return {
      codigoEmpresa: values.company || null,
      estado: values.status || null,
      funcionario: values.officer || null,
      codigoCliente: values.customerCode || null,
      numeroDocumento: values.documentNumber || null,
      cliente: values.clientName || null,
      fechaDesde: formatDate(values.dateFrom),
      fechaHasta: formatDate(values.dateTo),
    };
  };

  const onResetValues = () => {
    resetForm({
      company: "",
      status: "",
      officer: "",
      customerCode: "",
      documentNumber: "",
      clientName: "",
      dateFrom: null,
      dateTo: null,
    });
    reset();
  };

  return {
    control,
    handleSubmit,
    onSubmit,
    onResetValues,
    watchCompany,
    dataCompanies,
    isFetchingCompanies,
    dataCustomerStatus,
    isFetchingCustomerStatus,
    dataOfficers,
    isFetchingOfficers,
    canExport,
    getExportParams,
    watchDateFrom,
    watchDateTo,
  };
};
