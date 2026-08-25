"use client";

import { useQuery } from "@tanstack/react-query";
import { useReportClientsStore } from "../store/useReportClientsStore";
import { formatReportClientsAdapter } from "../adapter/format-report-clients.adapter";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useState } from "react";
import { getReportClients } from "../service/report-clients.service";

export const useReportClients = () => {
  const urlParams = useReportClientsStore((state) => state.urlParams);
  const bodyRequest = useReportClientsStore((state) => state.bodyRequest);
  const setUrlParams = useReportClientsStore((state) => state.setUrlParams);
  const setLoader = useLoaderStore((state) => state.setLoader);

  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [hasSearched, setHasSearched] = useState(false);

  const { data, isFetching } = useQuery({
    queryKey: ["report-clients", { urlParams, bodyRequest }],
    queryFn: async () => {
      setLoader(true);
      try {
        const response = await getReportClients(
          urlParams.page,
          urlParams.size,
          bodyRequest
        );
        setTotalPages(response.data.totalPages);
        setTotalElements(response.data.totalElements);
        setHasSearched(true);
        return formatReportClientsAdapter(response.data.content);
      } finally {
        setLoader(false);
      }
    },
    enabled: bodyRequest.codigoEmpresa !== null,
  });

  return {
    data: data ?? [],
    isFetching,
    totalPages,
    totalElements,
    urlParams,
    setUrlParams,
    hasSearched,
  };
};
