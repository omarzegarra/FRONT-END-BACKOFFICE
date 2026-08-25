import React, { createContext, useCallback, useContext, useMemo, useState } from "react";

interface ImportantFactsProviderContextType {
  selectedYear: string;
  selectedMonth: string;
  selectedPeriod: string;
  setSelectedPeriod: (year: string, month: string) => void;
  clearSelectedPeriod: () => void;
}

const ImportantFactsContext = createContext<ImportantFactsProviderContextType | null>(null);

export const ImportantFactsProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");

  const selectedPeriod = useMemo(() => {
    if (!selectedYear || !selectedMonth) return "";
    return `${selectedYear}${String(selectedMonth).padStart(2, "0")}`;
  }, [selectedYear, selectedMonth]);

  const setSelectedPeriod = useCallback((year: string, month: string) => {
    setSelectedYear(year);
    setSelectedMonth(month);
  }, []);

  const clearSelectedPeriod = useCallback(() => {
    setSelectedYear("");
    setSelectedMonth("");
  }, []);

  const contextValue = useMemo(
    () => ({
      selectedYear,
      selectedMonth,
      selectedPeriod,
      setSelectedPeriod,
      clearSelectedPeriod,
    }),
    [selectedYear, selectedMonth, selectedPeriod, setSelectedPeriod, clearSelectedPeriod],
  );

  return (
    <ImportantFactsContext.Provider value={contextValue}>
      {children}
    </ImportantFactsContext.Provider>
  );
};

export const useImportantFactsContext = (): ImportantFactsProviderContextType => {
  const context = useContext(ImportantFactsContext);
  if (!context) {
    throw new Error(
      "useImportantFactsContext must be used within ImportantFactsProvider",
    );
  }
  return context;
};
