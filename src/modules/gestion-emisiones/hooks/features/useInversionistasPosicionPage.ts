import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { InversionistasPosicion } from "modules/gestion-emisiones/types/inversionistasPosicion.types";
import { useInversionistasPosicionQuery } from "modules/gestion-emisiones/hooks/queries/useInversionistasPosicionQuery";
import { useInversionesInversionistaQuery } from "modules/gestion-emisiones/hooks/queries/useInversionesInversionistaQuery";

type Esta01Filter = "" | "1" | "0";

export const useInversionistasPosicionPage = (routeInvestorId?: string) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [currency, setCurrency] = useState<"PEN" | "USD">("PEN");
  const [searchTerm, setSearchTerm] = useState("");
  const [esta01Filter, setEsta01Filter] = useState<Esta01Filter>("");
  const [selectedInvestorId, setSelectedInvestorId] = useState<string | null>(
    routeInvestorId || null,
  );
  const [selectedInvestor, setSelectedInvestor] =
    useState<InversionistasPosicion | null>(null);

  useEffect(() => {
    setSelectedInvestorId(routeInvestorId || null);
    setSelectedInvestor(null);
  }, [routeInvestorId]);
  const {
    data: investors = [],
    isLoading,
    isFetching: isSearchingInvestors,
    error,
  } = useInversionistasPosicionQuery(searchTerm, esta01Filter, currency);
  const { data: investments = [], isLoading: isInvestmentsLoading } =
    useInversionesInversionistaQuery(
      selectedInvestorId,
      esta01Filter,
      currency,
    );
  useEffect(() => {
    const inversionistaActualizado = investors.find(
      (investor) => investor.id === selectedInvestorId,
    );
    if (inversionistaActualizado) {
      setSelectedInvestor(inversionistaActualizado);
    }
  }, [investors, selectedInvestorId]);

  const handleSelectInvestor = (investor: InversionistasPosicion) => {
    setSelectedInvestorId(investor.id);
    setSelectedInvestor(investor);
  };
  const handleCurrencyChange = (value: "PEN" | "USD") => {
    if (value !== currency) {
      setCurrency(value);
    }
  };
  const handleEstadoChange = (value: Esta01Filter) => {
    if (value !== esta01Filter) {
      setEsta01Filter(value);
    }
  };
  const handleClear = () => {
    setSearchTerm("");
    setSelectedInvestorId(null);
    setSelectedInvestor(null);
    router.push("/intranet/gestion-emisiones/inversionista");
  };
  const handleBack = () => {
    router.push("/intranet/gestion-emisiones");
  };
  return {
    investors,
    filteredInvestors: investors,
    isLoading,
    isSearchingInvestors,
    isInvestmentsLoading,
    error,
    currency,
    setCurrency: handleCurrencyChange,
    searchTerm,
    setSearchTerm,
    esta01Filter,
    setEsta01Filter: handleEstadoChange,
    selectedInvestor,
    investments,
    handleSelectInvestor,
    handleClear,
    handleBack,
    isSuccess: searchParams.get("success") === "true",
  };
};
