"use client";
import React from "react";
import { InvestorAssignmentSection } from "../components/InvestorAssignmentSection";
import { AddInvestorModal } from "../components/AddInvestorModal";
import { SuccessRegistrationModal } from "../../SuccessRegistrationModal";
import { useInvestorAssignment } from "modules/gestion-emisiones/hooks/features/useInvestorAssignment";
interface InvestorAssignmentContainerProps {
  onCancel: () => void;
  onFinish: (data?: any) => void;
  emissionData: any;
  codsubg: string;
  mode?: "create" | "edit";
  nemonico?: string;
  usuario: string;
  patrimonioName?: string;
}
export const InvestorAssignmentContainer = ({
  onCancel,
  onFinish,
  emissionData,
  codsubg,
  mode = "create",
  nemonico,
  usuario,
  patrimonioName,
}: InvestorAssignmentContainerProps) => {
  const monedaEmision =
    emissionData?.tipoMoneda === "1"
      ? "PEN"
      : emissionData?.tipoMoneda === "2"
        ? "USD"
        : null;
  const {
    isModalOpen,
    setIsModalOpen,
    isSuccessModalOpen,
    nemonicoCreado,
    assignedInvestors,
    error,
    isPending,
    handleAddInvestors,
    handleRemoveInvestor,
    handleUpdateQuantity,
    handleRegister,
    handleFinish,
  } = useInvestorAssignment(emissionData, codsubg, { mode, nemonico, usuario });
  return (
    <>
      <InvestorAssignmentSection
        onAddInvestor={() => setIsModalOpen(true)}
        onCancel={onCancel}
        onRegister={handleRegister}
        investors={assignedInvestors}
        emissionData={emissionData}
        onRemoveInvestor={handleRemoveInvestor}
        onUpdateQuantity={handleUpdateQuantity}
        isLoading={isPending}
        mode={mode}
        error={error}
      />
      <AddInvestorModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddInvestors}
        moneda={monedaEmision}
      />
      <SuccessRegistrationModal
        open={isSuccessModalOpen}
        onClose={() => handleFinish(onFinish)}
        patrimonioName={patrimonioName ?? ""}
        investorCount={assignedInvestors.length}
        nemonico={nemonicoCreado ?? undefined}
        mode={mode}
      />
    </>
  );
};
