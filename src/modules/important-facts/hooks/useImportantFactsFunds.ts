import { useCallback, useState } from "react";
import {
  getFondos,
  getAllFondosView,
  getAllFundsWithoutHdiListView,
  getFundsWithoutHdiListView,
} from "../services/important-facts.service";
import {
  IFondoItem,
  IFondoSinHDIItem,
  IImportantFactsFilter,
  IImportantFactsRowDisplay,
} from "../interfaces/important-facts.interface";
import {
  getPaginationMeta,
  getResponseList,
  mapFondoItem,
  mapFondoListItem,
  mapWithoutHdiItem,
} from "./important-facts.helpers";

const getCachedWithoutHdiFondos = (
  idRegistro: number | string,
  record?: IImportantFactsRowDisplay,
): IFondoItem[] => {
  if (typeof window === "undefined") return [];

  const cacheKeys = [
    `important-facts-without-hdi-funds-${idRegistro}`,
    `important-facts-without-hdi-funds-${record?.fechaHecho ?? ""}-${record?.primerResumen ?? ""}`,
  ];

  for (const cacheKey of cacheKeys) {
    const cachedFondos = localStorage.getItem(cacheKey);

    if (!cachedFondos) continue;

    try {
      const parsedFondos = JSON.parse(cachedFondos);
      if (Array.isArray(parsedFondos) && parsedFondos.length > 0) {
        return parsedFondos;
      }
    } catch {
      // Ignore invalid cache entries.
    }
  }

  const lastCachedFondos = localStorage.getItem("important-facts-without-hdi-funds-last");

  if (lastCachedFondos) {
    try {
      const parsedLastCache = JSON.parse(lastCachedFondos);
      const isSameRecord =
        String(parsedLastCache?.id ?? "") === String(idRegistro) ||
        (String(parsedLastCache?.date ?? "") === String(record?.fechaHecho ?? "") &&
          String(parsedLastCache?.summary ?? "") === String(record?.primerResumen ?? ""));

      if (isSameRecord && Array.isArray(parsedLastCache?.fondos)) {
        return parsedLastCache.fondos;
      }
    } catch {
      return [];
    }
  }

  return [];
};

const isWithoutHdiRecord = (record?: IImportantFactsRowDisplay) =>
  String(record?.primerResumen ?? "").toLowerCase().includes("sin hecho de importancia") ||
  String(record?.observaciones ?? "").toLowerCase().includes("no hubo hecho de importancia");

export const useImportantFactsFunds = (
  form: IImportantFactsFilter,
  handleSubmit: () => Promise<void>,
) => {
  const [optionsFondosEdit, setOptionsFondosEdit] = useState<IFondoItem[]>([]);
  const [optionsFondosSinHDIEdit, setOptionsFondosSinHDIEdit] = useState<IFondoSinHDIItem[]>([]);
  const [loadingFondosEdit, setLoadingFondosEdit] = useState(false);
  const [pageFsinHDI, setPageFsinHDI] = useState(0);
  const [rowsPerPageFsinHDI, setRowsPerPageFsinHDI] = useState(5);
  const [fundsUrlParams, setFundsUrlParams] = useState({ page: 1, size: 10 });
  const [fundsTotalElements, setFundsTotalElements] = useState(0);
  const [fundsTotalPages, setFundsTotalPages] = useState(0);

  const loadPaginatedFunds = useCallback(async (page: number, size: number) => {
    setLoadingFondosEdit(true);
    try {
      const response = await getFondos({ page, size });
      const list = getResponseList<any>(response).map(mapFondoListItem);
      const meta = getPaginationMeta(response);
      setOptionsFondosEdit(list);
      setFundsTotalElements(meta.totalElements);
      setFundsTotalPages(meta.totalPages);
    } finally {
      setLoadingFondosEdit(false);
    }
  }, []);

  const updateFundsUrlParams = useCallback((data: Partial<{ page: number; size: number }>) => {
    setFundsUrlParams((prev) => ({ ...prev, ...data }));
  }, []);

  const resetFundsUrlParams = useCallback(() => {
    setFundsUrlParams({ page: 1, size: 10 });
  }, []);

  const getRecordFondosForView = useCallback(async (
    idRegistro: number | string,
    record?: IImportantFactsRowDisplay,
  ): Promise<IFondoItem[]> => {
    const idRecordNum = typeof idRegistro === "string" ? parseInt(idRegistro, 10) : idRegistro;
    const withoutHdiRecord = isWithoutHdiRecord(record);
    const recordFundList = Array.isArray(record?.fundList) ? record.fundList : [];
    const selectedCount = recordFundList.length;

    const response = await getAllFondosView({ idRecord: idRecordNum, type: "" });

    let mappedData: IFondoItem[] = getResponseList<any>(response).map(mapFondoItem);

    if (selectedCount > 0) {
      const selectedCodes = new Set(
        recordFundList.map((item) => String(item?.code ?? item?.codigo ?? item?.fundCode ?? item?.codigoFondo ?? "")),
      );

      mappedData = mappedData.map((item) => ({
        ...item,
        selected: selectedCodes.has(String(item.codigo)) || item.selected === true,
      }));
    }

    if (withoutHdiRecord && mappedData.length === 0) {
      mappedData = getCachedWithoutHdiFondos(idRegistro, record);
    }

    return mappedData;
  }, []);

  const getAllFondosForEdit = useCallback(async (selectedFondos: IFondoItem[], pageSize = 10): Promise<IFondoItem[]> => {
    setLoadingFondosEdit(true);
    try {
      const firstPage = await getFondos({ page: 1, size: pageSize });
      const firstPageList = getResponseList<any>(firstPage).map(mapFondoListItem);
      const firstMeta = getPaginationMeta(firstPage);
      const loadedFondos = firstPageList.length;
      const totalFondos = firstMeta.totalElements;
      const allFondosResponse = totalFondos > loadedFondos
        ? await getFondos({ page: 1, size: totalFondos })
        : firstPage;
      const hasExplicitSelected = selectedFondos.some((item) => item.selected);
      const selectedCodes = new Set(
        selectedFondos
          .filter((item) => (hasExplicitSelected ? item.selected : true))
          .map((item) => String(item.codigo ?? (item as any).code ?? (item as any).fundCode ?? (item as any).codigoFondo ?? "")),
      );
      const allFondos = getResponseList<any>(allFondosResponse).map(mapFondoListItem);

      const mergedFondos = allFondos.map((item) => ({
        ...item,
        selected: selectedCodes.has(String(item.codigo)),
      }));

      selectedFondos.forEach((item) => {
        if (!mergedFondos.some((fondo) => String(fondo.codigo) === String(item.codigo))) {
          mergedFondos.push({ ...item, selected: true });
        }
      });

      setFundsUrlParams({ page: 1, size: pageSize });
      setFundsTotalElements(getPaginationMeta(allFondosResponse).totalElements || mergedFondos.length);
      setFundsTotalPages(1);

      return mergedFondos;
    } finally {
      setLoadingFondosEdit(false);
    }
  }, []);

  const getAllFondosWithoutHdiForEdit = useCallback(async (
    selectedFondos: IFondoItem[],
    period: string,
  ): Promise<IFondoItem[]> => {
    setLoadingFondosEdit(true);
    try {
      const response = await getAllFundsWithoutHdiListView({ period });
      const allFondos = getResponseList<any>(response).map(mapWithoutHdiItem).map((item) => ({
        codigo: item.codigoFondo,
        descripcion: item.nombreFondo,
        selected: item.selected,
        adicional: "-",
      }));
      const selectedCodes = new Set(
        selectedFondos.map((item) => String(item.codigo ?? (item as any).code ?? (item as any).fundCode ?? (item as any).codigoFondo ?? "")),
      );

      const mergedFondos = allFondos.map((item) => ({
        ...item,
        selected: selectedCodes.has(String(item.codigo)) || item.selected === true,
      }));

      selectedFondos.forEach((item) => {
        if (!mergedFondos.some((fondo) => String(fondo.codigo) === String(item.codigo))) {
          mergedFondos.push({
            ...item,
            selected: true,
            adicional: item.adicional ?? "-",
          });
        }
      });

      setFundsUrlParams({ page: 1, size: 10 });
      setFundsTotalElements(mergedFondos.length);
      setFundsTotalPages(1);

      return mergedFondos;
    } finally {
      setLoadingFondosEdit(false);
    }
  }, []);

  const getRecordFundsListing = useCallback(async (id: number, record?: IImportantFactsRowDisplay): Promise<string> => {
    const recordFundList = Array.isArray(record?.fundList) ? record.fundList : [];
    if (recordFundList.length > 0) {
      return recordFundList
        .map((item) => String(item?.code ?? item?.codigo ?? item?.fundCode ?? item?.codigoFondo ?? ""))
        .filter(Boolean)
        .join(",");
    }

    const response = await getAllFondosView({ idRecord: id, type: "" });
    const fondos = getResponseList<any>(response).map(mapFondoItem);
    const hasExplicitSelected = fondos.some((item) => item.selected);
    const selectedFondos = hasExplicitSelected ? fondos.filter((item) => item.selected) : fondos;

    return selectedFondos.map((item) => item.codigo).filter(Boolean).join(",");
  }, []);

  const handleFsinHDI = useCallback(async () => {
    if (!form.anio) {
      alert("Debe seleccionar el filtro aÃ±o");
      return false;
    }
    if (!form.mes) {
      alert("Debe seleccionar el filtro mes");
      return false;
    }
    await handleSubmit();
    const periodo = `${form.anio}${String(form.mes).padStart(2, "0")}`;
    const response = await getAllFundsWithoutHdiListView({ period: periodo });
    const responseData = getResponseList<any>(response);
    const mappedData: IFondoSinHDIItem[] = responseData.map(mapWithoutHdiItem);
    setOptionsFondosSinHDIEdit(mappedData);
    setPageFsinHDI(0);
    return true;
  }, [form.anio, form.mes, handleSubmit]);

  const changeFondoSinHDISelection = useCallback((index: number) => {
    setOptionsFondosSinHDIEdit((current) =>
      current.map((item, i) =>
        i === index ? { ...item, selected: !item.selected } : item,
      ),
    );
  }, []);

  const changeFondoSinHDISelectionAll = useCallback(() => {
    const status = optionsFondosSinHDIEdit.every((item) => item.selected);
    setOptionsFondosSinHDIEdit((current) =>
      current.map((item) => ({ ...item, selected: !status })),
    );
  }, [optionsFondosSinHDIEdit]);

  return {
    optionsFondosEdit,
    setOptionsFondosEdit,
    optionsFondosSinHDIEdit,
    setOptionsFondosSinHDIEdit,
    pageFsinHDI,
    setPageFsinHDI,
    rowsPerPageFsinHDI,
    setRowsPerPageFsinHDI,
    fundsUrlParams,
    setFundsUrlParams,
    fundsTotalElements,
    setFundsTotalElements,
    fundsTotalPages,
    setFundsTotalPages,
    isWithoutHdiRecord,
    getCachedWithoutHdiFondos,
    getRecordFondosForView,
    loadPaginatedFunds,
    loadingFondosEdit,
    updateFundsUrlParams,
    resetFundsUrlParams,
    getAllFondosForEdit,
    getAllFondosWithoutHdiForEdit,
    getRecordFundsListing,
    handleFsinHDI,
    changeFondoSinHDISelection,
    changeFondoSinHDISelectionAll,
  };
};
