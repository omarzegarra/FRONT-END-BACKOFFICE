"use client";

import { FilterConsultCard } from "modules/customer-registration/components/FilterConsultCard/FilterConsultCard";
import { TableConsultCartd } from "modules/customer-registration/components/TableConsultCartd/TableConsultCartd";
import {
  ConsultCardProvider,
  useConsultCard,
} from "modules/customer-registration/provider/ConsultCardProvider";
import { Observations } from "../observations/ui/Observations";

const CardManagementContainer = () => {
  const { observationPage } = useConsultCard();

  const renderPage = () => {
    if (observationPage) {
      return <Observations module="card-management" />;
    }
    return (
      <>
        <FilterConsultCard module="card-management"/>
        <TableConsultCartd module="card-management" />
      </>
    );
  };

  return <>{renderPage()}</>;
};

export const CardManagement = () => {
  return (
    <ConsultCardProvider>
      <CardManagementContainer />
    </ConsultCardProvider>
  );
};
