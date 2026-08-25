"use client";

import { PlusIcon } from "@heroicons/react/24/solid";
import { ButtonActions } from "modules/customer-registration/shared/ButtonActions";
import { useState } from "react";
import { AccordeonItem } from "./components/AccordeonItem";
import { useSteps } from "modules/customer-registration/hooks/useSteps";
import { ProxyDataJuridical, useProxyDataJuridicalStore } from "./store/useProxyDataJuridicalStore";
import { toast } from "react-toastify";

export const ProxyDataJuridicalContainer = () => {
  const setInitialValues = useProxyDataJuridicalStore((s) => s.setInitialValues);
  const setIsCompleted = useProxyDataJuridicalStore((s) => s.setIsCompleted);
  const initialValues = useProxyDataJuridicalStore((s) => s.initialValues);

  const [items, setItems] = useState<ProxyDataJuridical[]>(initialValues);

  const hasOpenItem = items.some(
    (i) => i.status === "new" || i.status === "editing",
  );

  const handleAgregar = () => {
    const newId = `apoderado-${Date.now()}`;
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

  const { nextStep } = useSteps();

  const handleNextStep = () => {
    // Evitar avanzar con un apoderado a medio completar (sin guardar).
    if (hasOpenItem) {
      toast.error(
        "Complete y guarde o cancele el apoderado pendiente antes de continuar",
      );
      return;
    }

    if (items.filter((i) => i.status === "saved").length === 0) {
      toast.error("Debe agregar al menos un apoderado antes de continuar");
      return;
    }

    setInitialValues(items);
    setIsCompleted(true);
    nextStep();
  };

  return (
    <main className="w-full space-y-8">
      <header className="rounded-lg p-4 flex flex-col md:flex-row  items-center justify-between gap-4 bg-white">
        <div className="space-y-2 flex-1">
          <h2 className="text-xl font-medium">Apoderados</h2>
          <p className="text-sm">
            Agrega los datos del apoderado autorizado para actuar en nombre de
            la empresa. Puedes registrar uno o más apoderados.
          </p>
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
          Agregar apoderado
        </button>
      </header>

      <div className="flex flex-col gap-4 items-center w-full">
        {items.map((item: ProxyDataJuridical, index) => (
          <AccordeonItem
            key={item.id}
            item={item}
            index={index}
            onSave={handleSave}
            onDelete={handleDelete}
            onCancelNew={handleCancelNew}
            onStartEdit={handleStartEdit}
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
