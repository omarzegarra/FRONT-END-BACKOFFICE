import { useEffect, useMemo, useState } from "react";
import { usePatrimoniosQuery } from "modules/gestion-emisiones/hooks/queries/usePatrimoniosQuery";
import { useEmisionesPatrimonioQuery } from "modules/gestion-emisiones/hooks/queries/useEmisionesPatrimonioQuery";
import { PatrimonioOption } from "modules/gestion-emisiones/types/patrimonioPosicion.types";

export const usePatrimoniosPosicionPage = (
  codigoPatrimonio?: string,
  onPatrimonioSelect?: (patrimonio: PatrimonioOption) => void,
) => {
  const [searchTerm, setSearchTerm] = useState(codigoPatrimonio ?? "");
  const [selectedPatrimonio, setSelectedPatrimonio] =
    useState<PatrimonioOption | null>(null);
  const [currency, setCurrency] = useState<"PEN" | "USD">("PEN");
  const [esta01Filter, setEsta01Filter] = useState<"" | "1" | "0">("");
  const { data: patrimonios = [], isFetching: isSearching } =
    usePatrimoniosQuery(searchTerm);
  const { data: emisiones = [], isLoading: isEmisionesLoading } =
    useEmisionesPatrimonioQuery(selectedPatrimonio?.codsubg ?? null);

  const emisionesFiltradas = useMemo(() => {
    return emisiones.filter((e) => {
      const matchMoneda = e.moneda === currency;
      const matchEstado =
        esta01Filter === ""
          ? true
          : esta01Filter === "1"
            ? e.fest24 === 1
            : e.fest24 === 0 || e.fest24 == null;
      return matchMoneda && matchEstado;
    });
  }, [emisiones, currency, esta01Filter]);

  const options = useMemo(
    () => patrimonios as PatrimonioOption[],
    [patrimonios],
  );

  useEffect(() => {
    if (!codigoPatrimonio) {
      setSelectedPatrimonio(null);
      return;
    }

    const patrimonio = options.find(
      (option) => option.codsubg === codigoPatrimonio,
    );

    if (patrimonio) {
      setSelectedPatrimonio(patrimonio);
    }
  }, [codigoPatrimonio, options]);

  const handleSelect = (value: string) => {
    const patrimonio = options.find((option) => option.value === value) ?? null;
    setSelectedPatrimonio(patrimonio);
    if (patrimonio) {
      onPatrimonioSelect?.(patrimonio);
    }
  };

  return {
    searchTerm,
    setSearchTerm,
    selectedPatrimonio,
    options,
    emisiones: emisionesFiltradas,
    currency,
    setCurrency,
    esta01Filter,
    setEsta01Filter,
    isSearching,
    isEmisionesLoading,
    handleSelect,
  };
};
