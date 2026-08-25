import { useState } from "react";

export const useOurCompaniesSelection = () => {
  const [selectedCompanyId, setSelectedCompanyId] = useState("sab");

  return {
    selectedCompanyId,
    setSelectedCompanyId,
  };
};
