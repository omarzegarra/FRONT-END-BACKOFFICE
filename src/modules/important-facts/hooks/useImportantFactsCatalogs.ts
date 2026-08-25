import { useCallback, useEffect, useState } from "react";
import {
  getFundsByOffer,
  getMonths,
  getOffers,
  getStatuses,
  getYears,
} from "../services/important-facts.service";
import { DEFAULT_VALUES_FILTER, IImportantFactsFilter, IOption } from "../interfaces/important-facts.interface";
import { getResponseList, mapCatalogItem, mapMonthCatalogItem } from "./important-facts.helpers";

export const useImportantFactsCatalogs = () => {
  const [optionsAnio, setOptionsAnio] = useState<IOption[]>([]);
  const [optionsMes, setOptionsMes] = useState<IOption[]>([]);
  const [optionsEstados, setOptionsEstados] = useState<IOption[]>([]);
  const [optionsOferta, setOptionsOferta] = useState<IOption[]>([]);
  const [optionsFondos, setOptionsFondos] = useState<IOption[]>([]);
  const [loadingFondos, setLoadingFondos] = useState(false);
  const [form, setForm] = useState<IImportantFactsFilter>({
    ...DEFAULT_VALUES_FILTER,
    anio: String(new Date().getFullYear()),
    mes: String(new Date().getMonth() + 1),
  });
  const [hdiOferta, setHdiOferta] = useState("");

  const fetchDataAnio = useCallback(async () => {
    const response = await getYears();
    const list = getResponseList<any>(response);
    setOptionsAnio(list.map(mapCatalogItem));
  }, []);

  const fetchDataMes = useCallback(async () => {
    const response = await getMonths();
    const list = getResponseList<any>(response);
    setOptionsMes(list.map(mapMonthCatalogItem));
  }, []);

  const fetchDataEstados = useCallback(async () => {
    const response = await getStatuses();
    const list = getResponseList<any>(response);
    setOptionsEstados(list.map(mapCatalogItem));
  }, []);

  const fetchDataOferta = useCallback(async () => {
    const response = await getOffers();
    const list = getResponseList<any>(response);
    setOptionsOferta(list.map(mapCatalogItem));
  }, []);

  const fetchDataFondos = useCallback(async (vOferta: string) => {
    if (!vOferta) {
      setOptionsFondos([]);
      setLoadingFondos(false);
      return;
    }
    setLoadingFondos(true);
    try {
      const response = await getFundsByOffer(vOferta);
      const list = getResponseList<any>(response);
      setOptionsFondos(list.map(mapCatalogItem));
    } finally {
      setLoadingFondos(false);
    }
  }, []);

  const handleOfertaChange = useCallback(async (value: string) => {
    setHdiOferta(value);
    setForm((prev) => ({
      ...prev,
      oferta: value,
      codFondo: "",
      tipo: value,
    }));

    if (value) {
      await fetchDataFondos(value);
    } else {
      setOptionsFondos([]);
    }
  }, [fetchDataFondos]);

  useEffect(() => {
    void Promise.all([
      fetchDataAnio(),
      fetchDataMes(),
      fetchDataEstados(),
      fetchDataOferta(),
    ]);
  }, [fetchDataAnio, fetchDataMes, fetchDataEstados, fetchDataOferta]);

  return {
    optionsAnio,
    optionsMes,
    optionsEstados,
    optionsOferta,
    optionsFondos,
    loadingFondos,
    form,
    setForm,
    hdiOferta,
    fetchDataFondos,
    handleOfertaChange,
  };
};
