"use client";

import React from "react";
import { PosicionInversionista } from "../components/PosicionInversionista";
import { useInversionistasPosicionPage } from "modules/gestion-emisiones/hooks/features/useInversionistasPosicionPage";

interface Props {
  investorId?: string;
}

export const PosicionInversionistaContainer = ({ investorId }: Props) => {
  const {
    currency,
    setCurrency,
    searchTerm,
    setSearchTerm,
    esta01Filter,
    setEsta01Filter,
    selectedInvestor,
    filteredInvestors,
    handleSelectInvestor,
    handleClear,
    investments,
    isLoading,
    isSearchingInvestors,
    isInvestmentsLoading,
  } = useInversionistasPosicionPage(investorId);

  return (
    <PosicionInversionista
      currency={currency}
      setCurrency={setCurrency}
      searchTerm={searchTerm}
      setSearchTerm={setSearchTerm}
      esta01Filter={esta01Filter}
      setEsta01Filter={setEsta01Filter}
      selectedInvestor={selectedInvestor}
      filteredInvestors={filteredInvestors}
      handleSelectInvestor={handleSelectInvestor}
      handleClear={handleClear}
      investments={investments}
      isLoading={isLoading}
      isSearchingInvestors={isSearchingInvestors}
      isInvestmentsLoading={isInvestmentsLoading}
    />
  );
};
