"use client";

import { Box, Checkbox, Skeleton } from "@mui/material";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { ObservarIcon } from "@global/icons";
import { CustomDatePickerClearable } from "@ui/Atoms/CustomDatePicker/CustomDatePickerClearable";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useImportantFactsContext } from "../../../provider/ImportantFactsProvider";
import { IFondoItem } from "../../../interfaces/important-facts.interface";
import { getAllFundsWithoutHdiListView, getFundsWithoutHdiListView, saveImportantFacts } from "../../../services/important-facts.service";
import { toast } from "react-toastify";

const EMPTY_FONDOS: IFondoItem[] = [];

const getResponseList = <T,>(response: any): T[] => {
  if (Array.isArray(response?.data)) return response.data as T[];
  if (Array.isArray(response?.lista)) return response.lista as T[];
  if (Array.isArray(response?.data?.content)) return response.data.content as T[];
  if (Array.isArray(response?.data?.data)) return response.data.data as T[];
  if (Array.isArray(response?.content)) return response.content as T[];
  return [];
};

const getResponsePaginationMeta = (response: any) => ({
  totalElements: Number(response?.data?.totalElements ?? response?.data?.data?.totalElements ?? response?.totalElements ?? 0),
  totalPages: Number(response?.data?.totalPages ?? response?.data?.data?.totalPages ?? response?.totalPages ?? 0),
});

const getFondoCode = (item: any) => String(item?.codigo ?? item?.code ?? item?.fundCode ?? item?.codigoFondo ?? "");
const getFondoCodeList = (response: any) =>
  getResponseList<any>(response)
    .map((item: any) => String(item?.codigoFondo ?? item?.fundCode ?? item?.code ?? item?.codigo ?? ""))
    .filter(Boolean);

interface VerHechoImportanciaProps {
  fondos: IFondoItem[];
  loadingFondos?: boolean;
  totalElements: number;
  totalPages: number;
  urlParams: { page: number; size: number };
  onUrlParamsChange: (data: Partial<{ page: number; size: number }>) => void;
  onSearchChange?: (search: string) => void;
  onBack: () => void;
  idRecord?: number;
  defaultDate?: string;
  defaultSummary?: string;
  defaultObservations?: string;
  recordEstado?: string;
  defaultWithoutHDI?: boolean;
  defaultWithoutHdiFondos?: IFondoItem[];
  editSessionKey?: number;
  title?: string;
  description?: string;
  submitLabel?: string;
  onSave?: (result: {
    id: number;
    status: string;
    date: string;
    summary: string;
    observations: string;
    fundsListing: string;
  }) => void;
}

export const VerHechoImportancia = ({
  fondos,
  loadingFondos = false,
  totalElements,
  totalPages,
  urlParams,
  onUrlParamsChange,
  onSearchChange,
  onBack,
  idRecord = 0,
  defaultDate = "",
  defaultSummary = "",
  defaultObservations = "",
  recordEstado = "",
  defaultWithoutHDI = false,
  defaultWithoutHdiFondos = EMPTY_FONDOS,
  editSessionKey = 0,
  title = "Nuevo hecho de importancia",
  description = "Completa los datos para registrar un nuevo hecho de importancia.",
  submitLabel,
  onSave,
}: VerHechoImportanciaProps) => {
  const { selectedYear, selectedMonth, selectedPeriod } = useImportantFactsContext();
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [isWithoutHDI, setIsWithoutHDI] = useState(defaultWithoutHDI);
  const [withoutHdiTouched, setWithoutHdiTouched] = useState(false);
  const [fecha, setFecha] = useState(defaultDate);
  const [detalle, setDetalle] = useState(defaultSummary);
  const [observaciones, setObservaciones] = useState(defaultObservations);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [withoutHdiFondos, setWithoutHdiFondos] = useState<IFondoItem[]>(defaultWithoutHdiFondos);
  const [withoutHdiLoading, setWithoutHdiLoading] = useState(false);
  const [withoutHdiUrlParams, setWithoutHdiUrlParams] = useState({ page: 1, size: 10 });
  const [withoutHdiTotalElements, setWithoutHdiTotalElements] = useState(0);
  const [withoutHdiTotalPages, setWithoutHdiTotalPages] = useState(0);
  const [allWithoutHdiCodes, setAllWithoutHdiCodes] = useState<string[]>([]);
  const [allWithoutHdiCodesPeriod, setAllWithoutHdiCodesPeriod] = useState("");
  const setLoader = useLoaderStore((state) => state.setLoader);
  const normalizedRecordEstado = String(recordEstado ?? "").toUpperCase();
  const showObservedBanner = normalizedRecordEstado === "O" || normalizedRecordEstado === "OBSERVADO";
  const isWithoutHdiMode = withoutHdiTouched ? isWithoutHDI : defaultWithoutHDI || isWithoutHDI;
  const activeUrlParams = isWithoutHdiMode ? withoutHdiUrlParams : urlParams;
  const isEditingWithoutHdi = isWithoutHdiMode && defaultWithoutHDI && idRecord > 0;
  const selectedWithoutHdiFondos = useMemo(() => {
    const uniqueFondos = new Map<string, IFondoItem>();

    defaultWithoutHdiFondos.forEach((item) => {
      const codigo = getFondoCode(item);
      if (!codigo) return;

      uniqueFondos.set(codigo, {
        ...item,
        codigo,
        selected: true,
        adicional: item.adicional ?? "-",
      });
    });

    return Array.from(uniqueFondos.values());
  }, [defaultWithoutHdiFondos]);
  const selectedWithoutHdiCodes = useMemo(
    () => new Set(selectedWithoutHdiFondos.map((item) => getFondoCode(item))),
    [selectedWithoutHdiFondos],
  );
  const currentWithoutHdiPeriod =
    selectedPeriod || (selectedYear && selectedMonth ? `${selectedYear}${String(selectedMonth).padStart(2, "0")}` : "");
  const hasCachedAllWithoutHdiCodes =
    allWithoutHdiCodes.length > 0 && allWithoutHdiCodesPeriod === currentWithoutHdiPeriod;
  const allWithoutHdiSelected = hasCachedAllWithoutHdiCodes
    ? allWithoutHdiCodes.every((code) => selectedRows.includes(code))
    : false;
  const someWithoutHdiSelected = hasCachedAllWithoutHdiCodes
    ? allWithoutHdiCodes.some((code) => selectedRows.includes(code)) && !allWithoutHdiSelected
    : false;
  const originallySelectedCodes = useMemo(() => {
    if (idRecord <= 0) return new Set<string>();
    if (isWithoutHdiMode) return selectedWithoutHdiCodes;

    return new Set(
      fondos
        .filter((item) => item.selected)
        .map(getFondoCode)
        .filter(Boolean),
    );
  }, [fondos, idRecord, isWithoutHdiMode, selectedWithoutHdiCodes]);
  const currentWithoutHdiFondos = useMemo(() => {
    if (!isEditingWithoutHdi) return withoutHdiFondos;

    const start = (withoutHdiUrlParams.page - 1) * withoutHdiUrlParams.size;
    const end = start + withoutHdiUrlParams.size;
    const selectedSlice = selectedWithoutHdiFondos.slice(start, end);
    const remainingRows = Math.max(0, withoutHdiUrlParams.size - selectedSlice.length);
    const pageFondos = withoutHdiFondos
      .filter((item) => !selectedWithoutHdiCodes.has(getFondoCode(item)))
      .slice(0, remainingRows);

    return [...selectedSlice, ...pageFondos];
  }, [
    isEditingWithoutHdi,
    selectedWithoutHdiCodes,
    selectedWithoutHdiFondos,
    withoutHdiFondos,
    withoutHdiUrlParams.page,
    withoutHdiUrlParams.size,
  ]);
  const ensureAllWithoutHdiCodes = async () => {
    if (allWithoutHdiCodes.length > 0 && allWithoutHdiCodesPeriod === currentWithoutHdiPeriod) {
      return allWithoutHdiCodes;
    }

    const response = await getAllFundsWithoutHdiListView({ period: currentWithoutHdiPeriod });
    const codes = getFondoCodeList(response);
    setAllWithoutHdiCodes(codes);
    setAllWithoutHdiCodesPeriod(currentWithoutHdiPeriod);
    return codes;
  };

  const effectiveFondos = isWithoutHdiMode ? currentWithoutHdiFondos : fondos;
  const showOfertaColumn = !isWithoutHdiMode;
  const fondosGridTemplateColumns = showOfertaColumn ? "54px 120px 1fr 180px" : "54px 120px 1fr";
  const filteredFondos = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();
    if (!normalizedSearch) return effectiveFondos;

    return effectiveFondos.filter((item) => {
      const codigo = String(item.codigo ?? "").toLowerCase();
      const descripcion = String(item.descripcion ?? "").toLowerCase();
      const adicional = String(item.adicional ?? "").toLowerCase();

      return (
        codigo.includes(normalizedSearch) ||
        descripcion.includes(normalizedSearch) ||
        adicional.includes(normalizedSearch)
      );
    });
  }, [effectiveFondos, searchTerm]);
  const orderedFondos = useMemo(() => {
    if (idRecord <= 0) return filteredFondos;

    return [...filteredFondos].sort((a, b) => {
      const aSelected = originallySelectedCodes.has(getFondoCode(a));
      const bSelected = originallySelectedCodes.has(getFondoCode(b));

      if (aSelected === bSelected) return 0;
      return aSelected ? -1 : 1;
    });
  }, [filteredFondos, idRecord, originallySelectedCodes]);
  const hasActiveSearch = searchTerm.trim().length > 0;
  const withoutHdiDisplayTotalElements = isEditingWithoutHdi
    ? Math.max(withoutHdiTotalElements, selectedWithoutHdiFondos.length)
    : withoutHdiTotalElements;
  const displayTotalElements = hasActiveSearch
    ? orderedFondos.length
    : isWithoutHdiMode
      ? withoutHdiDisplayTotalElements
      : totalElements;
  const displayTotalPages = Math.max(1, Math.ceil(displayTotalElements / activeUrlParams.size));
  const canCreate = selectedRows.length > 0 && Boolean(fecha.trim()) && (isWithoutHdiMode || Boolean(detalle.trim()));
  const useLocalPagination = !isWithoutHdiMode && fondos.length >= totalElements;

  const paginatedFondos = useMemo(() => {
    const start = (activeUrlParams.page - 1) * activeUrlParams.size;
    return orderedFondos.slice(start, start + activeUrlParams.size);
  }, [activeUrlParams.page, activeUrlParams.size, orderedFondos]);
  const visibleFondos = hasActiveSearch
    ? orderedFondos
    : useLocalPagination
      ? paginatedFondos
      : orderedFondos;
  const visibleCodes = useMemo(() => visibleFondos.map(getFondoCode).filter(Boolean), [visibleFondos]);
  const allSelected = visibleCodes.length > 0 && visibleCodes.every((code) => selectedRows.includes(code));
  const someSelected = visibleCodes.some((code) => selectedRows.includes(code)) && !allSelected;

  const { control, watch, setValue } = useForm<{ fecha: string | null }>({
    defaultValues: {
      fecha: defaultDate || "",
    },
  });

  const watchedFecha = watch("fecha");

  useEffect(() => {
    setFecha((watchedFecha as string) || "");
  }, [watchedFecha]);

  useEffect(() => {
    setValue("fecha", defaultDate || "");
    setFecha(defaultDate || "");
  }, [defaultDate, setValue]);

  useEffect(() => {
    setDetalle(defaultSummary || "");
  }, [defaultSummary]);

  useEffect(() => {
    setObservaciones(defaultObservations || "");
  }, [defaultObservations]);

  useEffect(() => {
    setIsWithoutHDI(defaultWithoutHDI);
  }, [defaultWithoutHDI]);

  useEffect(() => {
    setSelectedRows([]);
  }, [idRecord]);

  useEffect(() => {
    setSelectedRows([]);
    setSearchTerm("");
    setWithoutHdiTouched(false);
    setAllWithoutHdiCodes([]);
    setAllWithoutHdiCodesPeriod("");
  }, [editSessionKey]);

  useEffect(() => {
    if (defaultWithoutHDI) {
      const selectedCodes = defaultWithoutHdiFondos
        .map(getFondoCode)
        .filter(Boolean);

      setSelectedRows(selectedCodes);
      return;
    }

    setWithoutHdiFondos((current) => {
      const currentCodes = current.map((item) => `${item.codigo}-${item.selected}`).join("|");
      const nextCodes = defaultWithoutHdiFondos.map((item) => `${item.codigo}-${item.selected}`).join("|");

      return currentCodes === nextCodes ? current : defaultWithoutHdiFondos;
    });
  }, [defaultWithoutHDI, defaultWithoutHdiFondos]);

  useEffect(() => {
    const selectedFromFondos = effectiveFondos
      .filter((item) => item.selected)
      .map(getFondoCode)
      .filter(Boolean);

    setSelectedRows((current) => {
      if (current.length === 0) {
        return selectedFromFondos;
      }

      const nextSelected = new Set(current);
      selectedFromFondos.forEach((code) => nextSelected.add(code));

      return Array.from(nextSelected);
    });
  }, [effectiveFondos]);

  useEffect(() => {
    if (activeUrlParams.page > displayTotalPages) {
      if (isWithoutHdiMode) {
        setWithoutHdiUrlParams((current) => ({ ...current, page: 1 }));
        return;
      }

      onUrlParamsChange({ page: 1 });
    }
  }, [activeUrlParams.page, displayTotalPages, isWithoutHdiMode, onUrlParamsChange]);


const isValid = true;

  const getLocalDateParts = (dateValue: string) => {
    const [year, month, day] = dateValue.split("-").map(Number);
    const fallbackDate = new Date();

    return {
      year: Number.isFinite(year) ? year : fallbackDate.getFullYear(),
      month: Number.isFinite(month) ? month : fallbackDate.getMonth() + 1,
      day: Number.isFinite(day) ? day : fallbackDate.getDate(),
    };
  };

  const getBaseDateValue = () => fecha || defaultDate || new Date().toISOString().split("T")[0];

  const getSelectedPeriodBaseDate = () => {
    if (selectedYear && selectedMonth) {
      return `${selectedYear}-${String(selectedMonth).padStart(2, "0")}-01`;
    }
    return getBaseDateValue();
  };

  const getPeriodFromDate = (dateValue: string) => {
    const { year, month } = getLocalDateParts(dateValue);
    return `${year}${String(month).padStart(2, "0")}`;
  };

  const getMonthClosingDate = (dateValue: string) => {
    const { year, month } = getLocalDateParts(dateValue);
    const closingDate = new Date(year, month, 0);
    const closingYear = closingDate.getFullYear();
    const closingMonth = String(closingDate.getMonth() + 1).padStart(2, "0");
    const closingDay = String(closingDate.getDate()).padStart(2, "0");
    return `${closingYear}-${closingMonth}-${closingDay}`;
  };

  const loadWithoutHdiFondos = async (period: string, page: number, size: number) => {
    setWithoutHdiLoading(true);

    try {
      const response = await getFundsWithoutHdiListView({ period, page, size });
      const mappedFondos: IFondoItem[] = getResponseList<any>(response).map((item: any) => ({
        codigo: String(item.codigoFondo ?? item.fundCode ?? item.code ?? item.codigo ?? ""),
        descripcion: item.nombreFondo ?? item.fundName ?? item.name ?? item.descripcion ?? "",
        selected: item.selected ?? false,
        adicional: "-",
      }));
      const meta = getResponsePaginationMeta(response);

      setWithoutHdiFondos(mappedFondos);
      setWithoutHdiTotalElements(meta.totalElements || mappedFondos.length);
      setWithoutHdiTotalPages(meta.totalPages || 1);
      setSelectedRows((current) => {
        const nextSelected = new Set(current);
        mappedFondos.filter((item) => item.selected).forEach((item) => nextSelected.add(item.codigo));
        return Array.from(nextSelected);
      });

      if (allWithoutHdiCodesPeriod !== period) {
        try {
          const allResponse = await getAllFundsWithoutHdiListView({ period });
          setAllWithoutHdiCodes(getFondoCodeList(allResponse));
          setAllWithoutHdiCodesPeriod(period);
        } catch (error) {
          console.error("Error fetching all funds without HDI:", error);
        }
      }
    } catch (error) {
      console.error("Error fetching funds without HDI:", error);
      setWithoutHdiFondos([]);
      setWithoutHdiTotalElements(0);
      setWithoutHdiTotalPages(0);
      toast.error("No se pudieron obtener los fondos sin hecho de importancia");
    } finally {
      setWithoutHdiLoading(false);
    }
  };

  useEffect(() => {
    if (!defaultWithoutHDI || !isWithoutHdiMode || idRecord <= 0) return;

    const period = getPeriodFromDate(defaultDate || getSelectedPeriodBaseDate());
    const nextParams = { page: 1, size: withoutHdiUrlParams.size };

    setWithoutHdiUrlParams(nextParams);
    void loadWithoutHdiFondos(period, nextParams.page, nextParams.size);
  }, [defaultDate, defaultWithoutHDI, editSessionKey, idRecord, isWithoutHdiMode]);

  const updateUrlParams = (data: Partial<{ page: number; size: number }>) => {
    if (isWithoutHdiMode) {
      const nextSize = data.size ?? withoutHdiUrlParams.size;
      const nextPage = data.size && data.size !== withoutHdiUrlParams.size
        ? 1
        : data.page ?? withoutHdiUrlParams.page;
      const nextParams = { page: nextPage, size: nextSize };
      const selectedPages = isEditingWithoutHdi
        ? Math.ceil(selectedWithoutHdiFondos.length / nextSize)
        : 0;
      const requestPage = isEditingWithoutHdi
        ? Math.max(1, nextPage - selectedPages)
        : nextPage;
      const period = selectedPeriod || getPeriodFromDate(getSelectedPeriodBaseDate());

      setWithoutHdiUrlParams(nextParams);
      void loadWithoutHdiFondos(period, requestPage, nextSize);
      return;
    }

    if (data.size && data.size !== urlParams.size) {
      onUrlParamsChange({ ...data, page: 1 });
      return;
    }
    onUrlParamsChange(data);
  };

  const toggleAll = async () => {
    if (isWithoutHdiMode) {
      const codes = await ensureAllWithoutHdiCodes();
      const nextAllSelected = codes.length > 0 && codes.every((code) => selectedRows.includes(code));

      if (nextAllSelected) {
        setSelectedRows([]);
        return;
      }

      setSelectedRows((current) => Array.from(new Set([...current, ...codes])));
      return;
    }

    if (allSelected) {
      setSelectedRows((current) => current.filter((code) => !visibleCodes.includes(code)));
      return;
    }
    setSelectedRows((current) => Array.from(new Set([...current, ...visibleCodes])));
  };

  const toggleOne = (code: string) => {
    setSelectedRows((prev) =>
      prev.includes(code) ? prev.filter((item) => item !== code) : [...prev, code],
    );
  };

  const handleWithoutHdiToggle = async () => {
    const nextValue = !isWithoutHdiMode;
    setWithoutHdiTouched(true);
    setIsWithoutHDI(nextValue);
    setSearchTerm("");
    onUrlParamsChange({ page: 1 });

    if (!nextValue) {
      setWithoutHdiFondos([]);
      setWithoutHdiTotalElements(0);
      setWithoutHdiTotalPages(0);
      setSelectedRows([]);
      setDetalle("");
      return;
    }

    const baseDate = getSelectedPeriodBaseDate();
    const closingDate = getMonthClosingDate(baseDate);
    const period = selectedPeriod || getPeriodFromDate(baseDate);

    setValue("fecha", closingDate);
    setFecha(closingDate);
    setDetalle("");
    setWithoutHdiUrlParams({ page: 1, size: withoutHdiUrlParams.size });
    setSelectedRows([]);
    await loadWithoutHdiFondos(period, 1, withoutHdiUrlParams.size);
  };

  const handleCrear = async () => {
    if (!isValid) return;

    setLoading(true);
    setLoader(true);

    try {
      await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

      // Use current date if fecha is empty
      const dateValue = fecha || new Date().toISOString().split("T")[0];
      const fundsListing = selectedRows.join(",");

      if (!fundsListing) {
        toast.error("Debe seleccionar al menos un fondo");
        return;
      }
      
      // Use values from form text area and datepicker
      const summaryValue = isWithoutHdiMode ? "Sin hecho de importancia" : (detalle || "Sin hecho de importancia");
      const observationsValue = isWithoutHdiMode
        ? "No hubo hecho de importancia en el periodo"
        : (detalle || "Sin observaciones");
      
      // Determine operation: "I" for new records (idRecord=0), "U" for updates
      const optValue = idRecord > 0 ? "U" : "I";
      
      // Only include idRecord when it's greater than 0
      const payload: any = {
        date: dateValue,
        summary: summaryValue,
        observations: observationsValue,
        fundsListing,
        auditUser: "usuario.audit",
        opt: optValue,
      };
      
      if (idRecord > 0) {
        payload.idRecord = idRecord;
      }
      
      const result = await saveImportantFacts(payload);

      if (result && result.status === "SUCCESS" && result.data) {
        if (isWithoutHdiMode) {
          const selectedFondos = effectiveFondos
            .filter((item) => selectedRows.includes(getFondoCode(item)))
            .map((item) => ({
              codigo: getFondoCode(item),
              descripcion: item.descripcion,
              selected: true,
              adicional: item.adicional ?? "-",
            }));

          localStorage.setItem(
            `important-facts-without-hdi-funds-${result.data.id}`,
            JSON.stringify(selectedFondos),
          );
          localStorage.setItem(
            `important-facts-without-hdi-funds-${dateValue}-${summaryValue}`,
            JSON.stringify(selectedFondos),
          );
          localStorage.setItem(
            "important-facts-without-hdi-funds-last",
            JSON.stringify({
              id: result.data.id,
              date: dateValue,
              summary: summaryValue,
              fondos: selectedFondos,
            }),
          );
        }

        if (onSave) {
          await onSave({
            id: result.data.id,
            status: result.data.status,
            date: dateValue,
            summary: summaryValue,
            observations: observationsValue,
            fundsListing,
          });
        }

        await onBack();
      } else {
        alert(result?.message || "Error al guardar el hecho de importancia");
      }
    } catch (error) {
      console.error("Error saving important facts:", error);
      alert("Error al guardar el hecho de importancia");
    } finally {
      setLoading(false);
      setLoader(false);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: "24px",
        width: "100%",
      }}
    >
      <Box sx={{ width: "100%", display: "flex", flexDirection: "column" }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: "#FFFFFF",
            borderRadius: "8px",
            p: "8px 16px",
          }}
        >
        </Box>
      </Box>

      <Box
        sx={{
          width: "100%",
          background: "#FFFFFF",
          borderRadius: "16px",
          p: "24px",
          display: "flex",
          flexDirection: "column",
          gap: "24px",
        }}
      >
<Box sx={{ display: "flex", flexDirection: "column", gap: "8px", width: "100%" }}>
          <Box
            sx={{
              fontWeight: 500,
              fontSize: "18px",
              lineHeight: "24px",
              letterSpacing: "-0.6px",
              color: "#14205B",
            }}
          >
            {title}
          </Box>
          {!showObservedBanner && (
            <Box
              sx={{
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "24px",
                letterSpacing: "-0.2px",
                color: "#14205B",
              }}
            >
              {description}
            </Box>
          )}
        </Box>

        {showObservedBanner && (
          <Box
            sx={{
              width: "100%",
              border: "1px solid #FF9494",
              background: "#FEEBEC",
              borderRadius: "6px",
              px: "12px",
              py: "8px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              color: "#D71344",
            }}
          >
            <ObservarIcon sx={{ width: "18px", height: "18px" }} iconColor="#D71344" />
            <Box sx={{ fontSize: "14px", lineHeight: "20px", color: "#7A1F2C" }}>
              Observación: {defaultObservations || "-"}
            </Box>
          </Box>
        )}

        <Box sx={{ width: "100%", display: "flex", flexDirection: "column", gap: "24px" }}>
          <Box
            sx={{
              border: "1px solid #E9E9E9",
              borderRadius: "10px",
              p: "16px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <Box sx={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <Box
                sx={{
                  fontWeight: 500,
                  fontSize: "18px",
                  lineHeight: "24px",
                  letterSpacing: "-0.6px",
                  color: "#14205B",
                }}
              >
                Sin hecho de importancia
              </Box>
              <Box
                sx={{
                  fontWeight: 400,
                  fontSize: "14px",
                  lineHeight: "20px",
                  letterSpacing: "-0.2px",
                  color: "#14205B",
                }}
              >
                Activa esta opción para registrar automáticamente "No hubo hecho de importancia en el periodo"
              </Box>
            </Box>
            <button
              type="button"
              onClick={handleWithoutHdiToggle}
              disabled={withoutHdiLoading}
              style={{
                width: "42px",
                height: "24px",
                background: isWithoutHdiMode ? "#1164E7" : "#A6A6A6",
                borderRadius: "36px",
                padding: "3px 4.5px",
                display: "flex",
                alignItems: "center",
                justifyContent: isWithoutHdiMode ? "flex-end" : "flex-start",
                border: "none",
                cursor: withoutHdiLoading ? "not-allowed" : "pointer",
                opacity: withoutHdiLoading ? 0.7 : 1,
              }}
            >
              <span style={{ width: "18px", height: "18px", borderRadius: "24px", background: "#FFFFFF", display: "block" }} />
            </button>
          </Box>

          <Box sx={{ width: "282px" }}>
            <CustomDatePickerClearable
              name='fecha'
              label='Fecha'
              control={control}
              width='100%'
              disabled={isWithoutHdiMode}
            />
          </Box>

          <Box sx={{ width: "100%", display: "flex", flexDirection: "column", gap: "4px" }}>
            <Box
              sx={{
                fontWeight: 400,
                fontSize: "12px",
                lineHeight: "16px",
                color: "#14205B",
              }}
            >
              Hecho de importancia
            </Box>
            <textarea
              value={detalle}
              disabled={isWithoutHdiMode}
              onChange={(e) => setDetalle(e.target.value)}
              placeholder={isWithoutHdiMode ? "Sin hecho de importancia" : "Digite hecho de importancia"}
              style={{
                boxSizing: "border-box",
                width: "100%",
                minHeight: "90px",
                border: "1px solid #777EA0",
                borderRadius: "6px",
                padding: "10px",
                fontWeight: 400,
                fontSize: "14px",
                lineHeight: "16px",
                letterSpacing: "-0.2px",
                color: isWithoutHdiMode ? "#9FA4BC" : "#14205B",
                background: isWithoutHdiMode ? "#E8E9EF" : "#FFFFFF",
                resize: "vertical",
                outline: "none",
                cursor: isWithoutHdiMode ? "not-allowed" : "text",
              }}
            />
          </Box>


          <Box sx={{ display: "flex", flexDirection: "column", gap: "16px", width: "100%" }}>
            <Box sx={{ display: "flex", flexDirection: "row", alignItems: "center", gap: "40px", width: "100%", height: "45px" }}>
              <Box sx={{ display: "flex", flexDirection: "column", width: "100%", gap: "4px" }}>
                <input
                  type='text'
                  value={searchTerm}
                  onChange={(e) => {
                    const value = e.target.value;
                    setSearchTerm(value);
                    updateUrlParams({ page: 1 });
                  }}
                  placeholder='Buscar fondo'
                  style={{
                    boxSizing: "border-box",
                    display: "flex",
                    alignItems: "center",
                    width: "100%",
                    height: "45px",
                    background: "#FFFFFF",
                    border: "1px solid #777EA0",
                    borderRadius: "6px",
                    padding: "10px",
                    fontWeight: 400,
                    fontSize: "14px",
                    lineHeight: "16px",
                    letterSpacing: "-0.2px",
                    color: "#14205B",
                    outline: "none",
                  }}
                />
              </Box>
            </Box>

            <Box
              sx={{
                border: "1px solid #E0E7ED",
                borderRadius: "10px",
                overflow: "hidden",
              }}
            >
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: fondosGridTemplateColumns,
                background: "#EBF7FF",
                }}
              >
                <Box
                  sx={{
                    p: "10px 16px",
                    borderBottom: "1px solid #E7E8EB",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                }}
              >
                  <Checkbox
                    checked={isWithoutHdiMode && hasCachedAllWithoutHdiCodes ? allWithoutHdiSelected : allSelected}
                    indeterminate={isWithoutHdiMode && hasCachedAllWithoutHdiCodes ? someWithoutHdiSelected : someSelected}
                    onChange={toggleAll}
                    sx={{ p: 0 }}
                  />
                </Box>
                <Box sx={{ p: "10px 16px", borderBottom: "1px solid #E7E8EB", fontWeight: 500, color: "#0A3D8D" }}>
                  Código
                </Box>
                <Box sx={{ p: "10px 16px", borderBottom: "1px solid #E7E8EB", fontWeight: 500, color: "#0A3D8D" }}>
                  Descripción
                </Box>
                {showOfertaColumn && (
                  <Box sx={{ p: "10px 16px", borderBottom: "1px solid #E7E8EB", fontWeight: 500, color: "#0A3D8D" }}>
                    Oferta
                  </Box>
                )}
              </Box>

              {(loadingFondos || withoutHdiLoading) && (
                <Box sx={{ p: "16px" }}>
                  <Skeleton variant="rectangular" width="100%" height={280} />
                </Box>
              )}

              {!loadingFondos && !withoutHdiLoading && visibleFondos.map((item, index) => (
                <Box
                  key={`${item.codigo}-${index}`}
                  sx={{ display: "grid", gridTemplateColumns: fondosGridTemplateColumns }}
                >
                  <Box
                    sx={{
                      p: "10px 16px",
                      borderBottom: "1px solid #E7E8EB",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <Checkbox
                      checked={selectedRows.includes(getFondoCode(item))}
                      onChange={() => toggleOne(getFondoCode(item))}
                      sx={{ p: 0 }}
                    />
                  </Box>
                  <Box sx={{ p: "10px 16px", borderBottom: "1px solid #E7E8EB", color: "#14205B" }}>{item.codigo}</Box>
                  <Box sx={{ p: "10px 16px", borderBottom: "1px solid #E7E8EB", color: "#14205B" }}>{item.descripcion}</Box>
                  {showOfertaColumn && (
                    <Box sx={{ p: "10px 16px", borderBottom: "1px solid #E7E8EB", color: "#14205B" }}>
                      {item.adicional ?? "-"}
                    </Box>
                  )}
                </Box>
              ))}
            </Box>

            {displayTotalElements > 0 && (
              <Box sx={{ mt: "12px", display: "flex", justifyContent: "space-between" }}>
                <TotalElementSelect
                  totalElement={displayTotalElements}
                  setUrlParams={updateUrlParams}
                  size={activeUrlParams.size}
                  lastOpntion={displayTotalElements}
                />
                <PaginationTable
                  totalPages={displayTotalPages}
                  setUrlParams={updateUrlParams}
                  pageParams={activeUrlParams.page}
                />
              </Box>
            )}
          </Box>
        </Box>

        <Box sx={{ display: "flex", gap: "24px", justifyContent: "center", width: "100%" }}>
          <button
            type="button"
            onClick={onBack}
            disabled={loading}
            style={{
              width: "250px",
              height: "58px",
              border: "1px solid #1164E7",
              borderRadius: "10px",
              background: "#FFFFFF",
              color: "#1164E7",
              fontSize: "20px",
              fontWeight: 500,
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            Volver
          </button>
          <button
            type="button"
            onClick={handleCrear}
            disabled={loading || !canCreate}
            style={{
              width: "250px",
              height: "58px",
              borderRadius: "10px",
              border: "none",
              background: !loading && canCreate ? "#1164E7" : "#9FB1CE",
              color: !loading && canCreate ? "#FFFFFF" : "#D1DDF1",
              fontSize: "20px",
              fontWeight: 500,
              cursor: !loading && canCreate ? "pointer" : "not-allowed",
            }}
          >
            {loading ? "Guardando..." : submitLabel ?? (idRecord > 0 ? "Guardar cambios" : "Crear")}
          </button>
        </Box>
      </Box>
    </Box>
  );
};
