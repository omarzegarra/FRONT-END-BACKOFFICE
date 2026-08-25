"use client";

import {
  ConsultCardProvider,
  useConsultCard,
} from "modules/customer-registration/provider/ConsultCardProvider";
import { RequirementsPlaftNew } from "./compliance-plaft/ui/RequirementsPlaft.new";
import { FilterConsultCard } from "modules/customer-registration/components/FilterConsultCard/FilterConsultCard";
import { TableConsultCartd } from "modules/customer-registration/components/TableConsultCartd/TableConsultCartd";
import { Observations } from "../observations/ui/Observations";
import { RequirementsPlaftJuridical } from "./compliance-plaft/ui/RequirementsPlaftJuridical";

const ComplianceManagementContainer = () => {
  const { showRequeriments, observationPage,customer } = useConsultCard();

  console.log(customer?.customerType)

  const renderPage = () => {
    if (observationPage) {
      return <Observations module="complince-management" />;
    }
    if (showRequeriments) {
      if(customer?.customerType === 1) {
        return <RequirementsPlaftNew/>;
      }
      return <RequirementsPlaftJuridical />;
    }
    return (
      <>
        <FilterConsultCard module="complince-management" />
        <TableConsultCartd module="complince-management" />
      </>
    );
  };

  return <>{renderPage()}</>;
};

export const ComplianceManagement = () => {
  return (
    <ConsultCardProvider>
      <ComplianceManagementContainer />
    </ConsultCardProvider>
  );
};
