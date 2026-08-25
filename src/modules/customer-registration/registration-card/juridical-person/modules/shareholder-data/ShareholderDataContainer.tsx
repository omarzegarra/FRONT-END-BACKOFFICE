"use client";

import { useModal } from "@global/hooks/useModal";
import { PlusIcon } from "@heroicons/react/24/solid";
import { ButtonActions } from "modules/customer-registration/shared/ButtonActions";
import { useState } from "react";
import { ModalShareholderType } from "./components/ModalShareholderType";
import { AccordeonItemNatural } from "./components/AccordeonItemNarutal";
import { AccordeonItemJuridical } from "./components/AccordeonItemJuridica";
import { useSteps } from "modules/customer-registration/hooks/useSteps";
import { toast } from "react-toastify";
import { useShareholderData } from "./store/useShareholderData";
import { useCompanyStore } from "modules/customer-registration/registration-card/company-type/store/useCompanyStore";
import { useGeneralDataJuridicalStore } from "../general-data-juridical/store/useGeneralDataJuridicalStore";
import { getShareholderModuleLabels } from "modules/customer-registration/utils/getShareholderLabels";

export const ShareholderDataContainer = () => {
  const company = useCompanyStore((state) => state.company);
  const accountType = useGeneralDataJuridicalStore(
    (state) => state.initialValues.accountType,
  );
  const initialValuesJuridical = useShareholderData(
    (state) => state.initialValuesJuridical,
  );
  const initialValuesNatural = useShareholderData(
    (state) => state.initialValuesNatural,
  );
  const setIsCompleted = useShareholderData((state) => state.setIsCompleted);
  const setInitialValuesJuridical = useShareholderData(
    (state) => state.setInitialValuesJuridical,
  );
  const setInitialValuesNatural = useShareholderData(
    (state) => state.setInitialValuesNatural,
  );

  const [itemsNatural, setItemsNatural] = useState(initialValuesNatural);
  const [itemsJuridical, setItemsJuridical] = useState(initialValuesJuridical);
  const [newItemType, setNewItemType] = useState(null);
  const modalType = useModal();
  const shareholderLabels = getShareholderModuleLabels(company, accountType);

  const hasOpenItem = (items) =>
    items.some((i) => i.status === "new" || i.status === "editing");

  const getTotalParticipation = () => {
    const totalNatural = itemsNatural.reduce(
      (acc, i) => acc + Number(i.data?.percentageCapital || 0),
      0,
    );
    const totalJuridical = itemsJuridical.reduce(
      (acc, i) => acc + Number(i.data?.percentageCapital || 0),
      0,
    );
    return totalNatural + totalJuridical;
  };

  const onOpenModal = () => {
    if (getTotalParticipation() === 100) {
      toast.error(shareholderLabels.maxParticipationError);
      return;
    }

    modalType.openModal();
  };

  const hasEditingItem =
    itemsNatural.some((i) => i.status === "editing") ||
    itemsJuridical.some((i) => i.status === "editing");

  const handleAgregar = (type) => {
    setNewItemType(type);
    if (type) {
      const newId = `${type}-${Date.now()}`;
      if (type === "natural") {
        setItemsNatural((prev) => [
          ...prev,
          { id: newId, status: "new", data: null, type },
        ]);
      } else {
        setItemsJuridical((prev) => [
          ...prev,
          { id: newId, status: "new", data: null, type },
        ]);
      }
    }
  };

  const handleSave = (id, data, type) => {
    if (type === "natural") {
      setItemsNatural((prev) =>
        prev.map((i) => (i.id === id ? { ...i, status: "saved", data } : i)),
      );
    } else {
      setItemsJuridical((prev) =>
        prev.map((i) => (i.id === id ? { ...i, status: "saved", data } : i)),
      );
    }
  };

  const handleDelete = (id, type) => {
    if (type === "natural") {
      setItemsNatural((prev) => prev.filter((i) => i.id !== id));
    } else {
      setItemsJuridical((prev) => prev.filter((i) => i.id !== id));
    }
  };

  const handleCancelNew = (id, type) => {
    if (type === "natural") {
      setItemsNatural((prev) => prev.filter((i) => i.id !== id));
    } else {
      setItemsJuridical((prev) => prev.filter((i) => i.id !== id));
    }
  };

  const handleStartEdit = (id, type) => {
    if (type === "natural") {
      setItemsNatural((prev) =>
        prev.map((i) => (i.id === id ? { ...i, status: "editing" } : i)),
      );
    } else {
      setItemsJuridical((prev) =>
        prev.map((i) => (i.id === id ? { ...i, status: "editing" } : i)),
      );
    }
  };

  const handleCancelEdit = (id, type) => {
    if (type === "natural") {
      setItemsNatural((prev) =>
        prev.map((i) => (i.id === id ? { ...i, status: "saved" } : i)),
      );
    } else {
      setItemsJuridical((prev) =>
        prev.map((i) => (i.id === id ? { ...i, status: "saved" } : i)),
      );
    }
  };

  const { nextStep } = useSteps();

  const hasInvalidParticipation = (items: typeof itemsNatural) =>
    items.some((i) => i.status === "saved" && Number(i.data?.percentageCapital || 0) < 25);

  const handleNextStep = () => {
    if (hasOpenItem(itemsNatural) || hasOpenItem(itemsJuridical)) {
      toast.error(
        "Complete y guarde o cancele el registro pendiente antes de continuar",
      );
      return;
    }

    if (hasInvalidParticipation(itemsNatural) || hasInvalidParticipation(itemsJuridical)) {
      toast.error("Todos los accionistas deben tener una participación mayor o igual a 25%");
      return;
    }

    setInitialValuesNatural(itemsNatural);
    setInitialValuesJuridical(itemsJuridical);
    setIsCompleted(true);
    nextStep();
  };

  return (
    <main className="w-full space-y-8">
      <ModalShareholderType
        onClose={modalType.closeModal}
        open={modalType.open}
        onConfirm={handleAgregar}
      />

      <header className="rounded-lg p-4 flex flex-col md:flex-row items-center justify-between gap-4 bg-white">
        <div className="space-y-2 flex-1">
          <h2 className="text-xl font-medium">{shareholderLabels.title}</h2>
          <p className="text-sm">{shareholderLabels.description}</p>
        </div>

        <button
          onClick={onOpenModal}
          disabled={hasOpenItem(itemsNatural) || hasOpenItem(itemsJuridical)}
          className={`inline-flex text-blue-200 gap-3 items-center border border-blue-200 p-3 rounded-lg self-end text-sm sm:text-base ${hasOpenItem(itemsNatural) || hasOpenItem(itemsJuridical) ? "opacity-50 cursor-not-allowed" : "hover:bg-blue-200 hover:text-white"}`}
        >
          <PlusIcon className="size-5" />
          {shareholderLabels.addButton}
        </button>
      </header>

      <div className="flex flex-col gap-4 items-center w-full">
        {itemsNatural.length > 0 && (
          <div className="w-full space-y-4">
            <h3 className="text-lg font-semibold text-blue-400">
              {shareholderLabels.naturalTitle} ({itemsNatural.length})
            </h3>
            {itemsNatural.map((item, index) => (
              <AccordeonItemNatural
                key={item.id}
                item={item}
                index={index}
                onSave={handleSave}
                onDelete={handleDelete}
                onCancelNew={handleCancelNew}
                onStartEdit={handleStartEdit}
                onCancelEdit={handleCancelEdit}
                percentageParticipation={getTotalParticipation()}
                hasEditingItem={hasEditingItem}
              />
            ))}
          </div>
        )}

        {itemsJuridical.length > 0 && (
          <div className="w-full space-y-4">
            <h3 className="text-lg font-semibold text-blue-400">
              {shareholderLabels.juridicalTitle} ({itemsJuridical.length})
            </h3>
            {itemsJuridical.map((item, index) => (
              <AccordeonItemJuridical
                key={item.id}
                item={item}
                index={index}
                onSave={handleSave}
                onDelete={handleDelete}
                onCancelNew={handleCancelNew}
                onStartEdit={handleStartEdit}
                onCancelEdit={handleCancelEdit}
                percentageParticipation={getTotalParticipation()}
                hasEditingItem={hasEditingItem}
              />
            ))}
          </div>
        )}
      </div>

      <ButtonActions
        type="button"
        onClick={handleNextStep}
        disabled={hasOpenItem(itemsNatural) || hasOpenItem(itemsJuridical)}
      />
    </main>
  );
};
