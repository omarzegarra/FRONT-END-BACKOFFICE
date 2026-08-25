"use client";

import { PlusIcon } from "@heroicons/react/24/solid";
import { ButtonActions } from "modules/customer-registration/shared/ButtonActions";
import { useState } from "react";
import { useSteps } from "modules/customer-registration/hooks/useSteps";
import { CustomAlertMessage } from "@ui/Atoms/CustomAlertMessage/CustomAlertMessage";
import { BeneficiaryPopover } from "./components/BeneficiaryPopover";
import { BeneficiaryAccordeonItem } from "./components/BeneficiaryAccordeonItem";
import { useBeneficiaryDataStore } from "./store/useBeneficiaryDataStore";
import { toast } from "react-toastify";

export const BeneficiaryDataJuridicalContainer = () => {
  const initialValues = useBeneficiaryDataStore((state) => state.initialValues);
  const setInitialValues = useBeneficiaryDataStore(
    (state) => state.setInitialValues,
  );
  const setIsCompleted = useBeneficiaryDataStore((state) => state.setIsCompleted);

  const [items, setItems] = useState(initialValues);

  const hasOpenItem = items.some(
    (i) => i.status === "new" || i.status === "editing",
  );

  const handleAgregar = () => {
    const newId = `beneficiario-${Date.now()}`;
    setItems((prev) => [...prev, { id: newId, status: "new", data: null }]);
  };

  const handleSave = (id, data) =>
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, status: "saved", data } : i)),
    );
  const handleDelete = (id) =>
    setItems((prev) => prev.filter((i) => i.id !== id));
  const handleCancelNew = (id) =>
    setItems((prev) => prev.filter((i) => i.id !== id));
  const handleStartEdit = (id) =>
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, status: "editing" } : i)),
    );
  const handleCancelEdit = (id) =>
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, status: "saved" } : i)),
    );

  const { nextStep } = useSteps();

  const handleNextStep = () => {
    // Evitar avanzar con un beneficiario a medio completar (sin guardar).
    if (hasOpenItem) {
      toast.error(
        "Complete y guarde o cancele el beneficiario pendiente antes de continuar",
      );
      return;
    }

    if (items.filter((i) => i.status === "saved").length === 0) {
      toast.error("Debe agregar al menos un beneficiario antes de continuar");
      return;
    }

    setInitialValues(items);
    setIsCompleted(true);
    nextStep();
  };

  return (
    <main className="w-full space-y-8">
      <CustomAlertMessage
        classNameContainer="w-full max-w-auto"
        message="La solicitud de esta información se sustenta en el Decreto Legislativo N.° 1372 y su Reglamento, los cuales establecen la obligación de identificar y reportar al Beneficiario Final."
      />

      <header className="rounded-lg p-4 flex flex-col md:flex-row  items-center justify-between gap-4 bg-white">
        <div className="space-y-2 flex-1">
          <h2 className="text-xl font-medium inline-flex items-center">
            Beneficiarios Finales <BeneficiaryPopover />
          </h2>
          <p className="text-sm">Registra a uno o más beneficiarios finales.</p>
        </div>

        <button
          onClick={handleAgregar}
          disabled={hasOpenItem}
          title={
            hasOpenItem ? "Completa o cancela el apoderado activo primero" : ""
          }
          className={`inline-flex text-blue-200 gap-3 items-center border border-blue-200 p-3 rounded-lg self-end text-sm sm:text-base ${hasOpenItem ? "opacity-50 cursor-not-allowed" : "hover:bg-blue-200 hover:text-white"}`}
        >
          <PlusIcon className="size-5" />
          Agregar beneficiario
        </button>
      </header>

      <div className="flex flex-col gap-4 items-center w-full">
        {items.map((item, index) => (
          <BeneficiaryAccordeonItem
            key={item.id}
            item={item}
            index={index}
            onSave={handleSave}
            onDelete={handleDelete}
            onCancelNew={handleCancelNew}
            onStartEdit={handleStartEdit}
            onCancelEdit={handleCancelEdit}
            items={items}
          />
        ))}
      </div>

      <ButtonActions
        type="button"
        onClick={handleNextStep}
        disabled={items.filter((i) => i.status === "saved").length === 0}
      />
    </main>
  );
};
