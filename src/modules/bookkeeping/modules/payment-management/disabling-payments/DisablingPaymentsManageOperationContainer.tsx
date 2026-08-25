'use client';

import { useDesaplicacionManageOperation } from "./hooks/useDesaplicacionManageOperation";
import { DesaplicacionWorkbench } from "./ui/AdministrationTable/DesaplicacionWorkbench";

export const DisablingPaymentsManageOperationContainer = () => {
  const {
    operation,
    rows,
    summaryRows,
    selectedReferences,
    totalSeleccionado,
    isLoading,
    isExecuting,
    confirmOpen,
    handleBack,
    closeConfirm,
    confirmExecute,
    toggleReference,
    toggleAllReferences,
    handleExecute,
  } = useDesaplicacionManageOperation();

  if (!operation && !isLoading) {
    return (
      <div className="rounded-[18px] border border-[#C9DCF6] bg-white px-6 py-8 text-center text-sm text-[#5F7190] shadow-[0_10px_30px_rgba(17,100,231,0.05)]">
        No se encontro una operación valida para desaplicar.
      </div>
    );
  }

  if (!operation) {
    return (
      <div className="rounded-[18px] border border-[#C9DCF6] bg-white px-6 py-8 text-center text-sm text-[#5F7190] shadow-[0_10px_30px_rgba(17,100,231,0.05)]">
        Cargando operación...
      </div>
    );
  }

  return (
    <DesaplicacionWorkbench
      operation={operation}
      rows={rows}
      summaryRows={summaryRows}
      selectedReferences={selectedReferences}
      totalSeleccionado={totalSeleccionado}
      isLoading={isLoading}
      isExecuting={isExecuting}
      confirmOpen={confirmOpen}
      onBack={handleBack}
      onCloseConfirm={closeConfirm}
      onConfirmExecute={confirmExecute}
      onToggle={toggleReference}
      onToggleAll={toggleAllReferences}
      onExecute={handleExecute}
    />
  );
};