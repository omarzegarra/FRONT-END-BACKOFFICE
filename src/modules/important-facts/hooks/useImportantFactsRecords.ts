import { useCallback, useEffect, useState } from "react";
import { getImportantFacts } from "../services/important-facts.service";
import {
  IImportantFactsData,
  IImportantFactsFilter,
  IImportantFactsRowDisplay,
} from "../interfaces/important-facts.interface";
import { getResponseList, mapImportantFactRow } from "./important-facts.helpers";
import { useImportantFactsRefreshStore } from "../store/useImportantFactsRefreshStore";

export const useImportantFactsRecords = (form: IImportantFactsFilter) => {
  const DEFAULT_ROWS_PER_PAGE = 5;
  const [data, setData] = useState<IImportantFactsRowDisplay[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(DEFAULT_ROWS_PER_PAGE);
  const refreshToken = useImportantFactsRefreshStore((state) => state.refreshToken);

  const resetPagination = useCallback(() => {
    setPage(0);
    setRowsPerPage(DEFAULT_ROWS_PER_PAGE);
  }, []);

  const handleSubmit = useCallback(async (overrideForm?: IImportantFactsFilter) => {
    const activeForm = overrideForm ?? form;
    if (overrideForm) {
      setPage(0);
      setRowsPerPage(DEFAULT_ROWS_PER_PAGE);
    }
    setLoading(true);
    try {
      const hasOptionalFilters = Boolean(activeForm.estado || activeForm.oferta || activeForm.codFondo);
      const statusesToSearch = activeForm.estado
        ? activeForm.estado === "F"
          ? ["F", "A"]
          : activeForm.estado === "O"
            ? ["O"]
            : [activeForm.estado]
        : [undefined];

      const responses = await Promise.all(
        statusesToSearch.map(async (status) => {
          const body = {
            year: activeForm.anio || null,
            month: activeForm.mes || null,
            ...(status ? { status } : {}),
            ...(activeForm.oferta ? { type: activeForm.oferta } : {}),
            ...(hasOptionalFilters ? { codFund: activeForm.codFondo ? parseInt(activeForm.codFondo, 10) : 0 } : {}),
          };

          return getImportantFacts(body);
        }),
      );

      const responseItems = responses.flatMap((response: any) => {
        const list = getResponseList<IImportantFactsData>(response);

        if (list.length > 0) return list;
        if (Array.isArray(response?.data?.data)) return response.data.data as IImportantFactsData[];
        if (Array.isArray(response?.data?.lista)) return response.data.lista as IImportantFactsData[];
        return [];
      });

      const uniqueItems = Array.from(new Map(responseItems.map((item: any) => [item.id, item])).values());
      const mappedData: IImportantFactsRowDisplay[] = uniqueItems.map(mapImportantFactRow);
      setData([...mappedData].sort((a, b) => Number(b.id) - Number(a.id)));
    } catch (error) {
      console.error("Error in handleSubmit:", error);
    } finally {
      setLoading(false);
      setHasSearched(true);
    }
  }, [form]);

  useEffect(() => {
    void handleSubmit();
  }, [refreshToken]);

  return {
    data,
    setData,
    loading,
    setLoading,
    hasSearched,
    page,
    setPage,
    rowsPerPage,
    setRowsPerPage,
    resetPagination,
    handleSubmit,
  };
};
