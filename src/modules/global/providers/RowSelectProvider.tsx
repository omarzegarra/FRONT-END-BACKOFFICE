"use client";
import { createContext, useContext, useState } from "react";

interface RowSelectContextType<T> {
  selectRow: T[];
  handleSelectRow: (item: T) => void;
  toggleSelectAllRows: (items: T[]) => void;
  resetSelectRow: () => void;
}

const RowSelectContext = createContext<RowSelectContextType<any> | null>(null);

export const RowSelectProvider = <T,>({ children }: { children: React.ReactNode }) => {
  const [selectRow, setSelectRow] = useState<T[]>([]);

  const handleSelectRow = (item: T) => {

    setSelectRow((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const resetSelectRow = () => {
    setSelectRow([]);
  };

  const toggleSelectAllRows = (items: T[]) => {
    setSelectRow(selectRow.length === items.length ? [] : items);
  };

  return (
    <RowSelectContext.Provider value={{ selectRow, handleSelectRow, toggleSelectAllRows, resetSelectRow }}>
      {children}
    </RowSelectContext.Provider>
  );
};

export const useRowSelect = <T,>(): RowSelectContextType<T> => {
  const context = useContext(RowSelectContext);
  if (!context) {
    throw new Error("useRowSelection must be used within a RowSelectionProvider");
  }
  return context;
};
