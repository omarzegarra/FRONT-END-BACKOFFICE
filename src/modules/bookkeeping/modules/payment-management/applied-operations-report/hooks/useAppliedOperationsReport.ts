'use client';

import dayjs from "dayjs";
import { useState } from "react";
import { APPLIED_OPERATIONS_REPORT_FILTERS_DEFAULT, AppliedOperationsReportFiltersForm } from "../interfaces/applied-operations-report.interface";
import { useForm } from "react-hook-form";
import { ListAppliedOperationsReportRequest } from "../interfaces/request/list-applied-operations-report-request.interface";
import { useMutation, useQuery } from "@tanstack/react-query";
import { exportAppliedOperationsReport, listAppliedOperationsReport } from "../services/applied-operations-report.service";
import { toast } from "react-toastify";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { AppliedOperationsReportRow } from "../interfaces/response/applied-operations-report-row.interface";

const getFirstDayOfMonth = () => dayjs().startOf('month').format('YYYY-MM-DD');
const getLastDayOfMonth = () => dayjs().endOf('month').format('YYYY-MM-DD');

const parseDate = (value: string) => {
  if (!value?.trim()) return null;
  const parsed = dayjs(value);
  return parsed.isValid() ? parsed.format('YYYY-MM-DD') : null;
};

export const useAppliedOperationsReport = () => {
  const [filters, setFilters] = useState<AppliedOperationsReportFiltersForm>({
    ...APPLIED_OPERATIONS_REPORT_FILTERS_DEFAULT,
    fechaInicio: getFirstDayOfMonth(),
    fechaFin: getLastDayOfMonth(),
  });
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(20);

  const { control, handleSubmit, reset, getValues } = useForm<AppliedOperationsReportFiltersForm>({
    defaultValues: {
      ...APPLIED_OPERATIONS_REPORT_FILTERS_DEFAULT,
      fechaInicio: getFirstDayOfMonth(),
      fechaFin: getLastDayOfMonth(),
    },
  });

  const requestParams: ListAppliedOperationsReportRequest | null = (() => {
    const fi = parseDate(filters.fechaInicio);
    const ff = parseDate(filters.fechaFin);
    if (!fi || !ff) return null;
    return {
      fechaInicio: fi,
      fechaFin: ff,
      codigoBanco: filters.codigoBanco ? Number(filters.codigoBanco) : null,
      codigoMoneda: filters.codigoMoneda ? Number(filters.codigoMoneda) : null,
      estado: filters.estado || null,
      page: page - 1,
      size,
    };
  })();

  const { data, isFetching } = useQuery({
    queryKey: ['applied-operations-report', requestParams],
    queryFn: () => listAppliedOperationsReport(requestParams!),
    enabled: !!requestParams,
    staleTime: 1000 * 30,
    placeholderData: (prev) => prev,
  });

  const reportMutation = useMutation({
    mutationFn: exportAppliedOperationsReport,
  });

  const handleSubmitFilters = handleSubmit((values) => {
    setFilters(values);
    setPage(1);
  });

  const handleClean = () => {
    const cleaned = {
      ...APPLIED_OPERATIONS_REPORT_FILTERS_DEFAULT,
      fechaInicio: getFirstDayOfMonth(),
      fechaFin: getLastDayOfMonth(),
    };
    reset(cleaned);
    setFilters(cleaned);
    setPage(1);
  };

  const handleGenerateReport = handleSubmit(async (values) => {
    const fi = parseDate(values.fechaInicio);
    const ff = parseDate(values.fechaFin);
    if (!fi || !ff) {
      toast.error('Seleccione un rango de fechas válido');
      return;
    }
    try {
      const payload = {
        fechaInicio: fi,
        fechaFin: ff,
        codigoBanco: values.codigoBanco ? Number(values.codigoBanco) : null,
        codigoMoneda: values.codigoMoneda ? Number(values.codigoMoneda) : null,
        estado: values.estado || null,
      };
      const { blob, filename } = await reportMutation.mutateAsync(payload);
      await downloadFile(blob, filename);
    } catch {
      toast.error('No fue posible generar el reporte');
    }
  });

  const setUrlParams = (params: { page?: number; size?: number }) => {
    if (params.page !== undefined) setPage(params.page);
    if (params.size !== undefined) {
      setSize(params.size);
      setPage(1);
    }
  };

  const dataTable: AppliedOperationsReportRow[] = data?.content ?? [];
  const totalItems = data?.totalElements ?? 0;
  const totalPages = data?.totalPages ?? 0;

  return {
    control,
    dataTable,
    page,
    size,
    totalItems,
    totalPages,
    isFetchingDataTable: isFetching,
    isGeneratingReport: reportMutation.isPending,
    handleSubmitFilters,
    handleClean,
    handleGenerateReport,
    setUrlParams,
  };
};