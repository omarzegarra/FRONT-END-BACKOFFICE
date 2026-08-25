"use client";

import { createContext, useContext, ReactNode } from "react";

const CompanyOverrideContext = createContext<string | undefined>(undefined);

interface Props {
  value: string;
  children: ReactNode;
}

export const CompanyOverrideProvider = ({ value, children }: Props) => {
  return (
    <CompanyOverrideContext.Provider value={value}>
      {children}
    </CompanyOverrideContext.Provider>
  );
};

export const useCompanyOverride = () => useContext(CompanyOverrideContext);
