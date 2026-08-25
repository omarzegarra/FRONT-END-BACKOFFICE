"use client";

import { useCompanyStore } from "modules/customer-registration/registration-card/company-type/store/useCompanyStore";
import { CompanySABContainer } from "./components/CompanySABContainer";
import { CompanySAFContainer } from "./components/CompanySAFContainer";
import { CompanyType } from "@global/constants/enums";

export const MultiCompanyContainer = () => {
  const company = useCompanyStore((state) => state.company);

  return (
    <main className="w-full">
      {company === CompanyType.SAF ? (
        <CompanySABContainer />
      ) : (
        <CompanySAFContainer />
      )}
    </main>
  );
};
