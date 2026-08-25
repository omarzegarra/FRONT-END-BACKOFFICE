"use client";

import { useEffect, useState } from "react";
import { useBeneficiaryDataStore } from "../../beneficiary-data-juridical/store/useBeneficiaryDataStore";
import { MultiCompanySafBeneficiaryItem } from "./MultiCompanySafBeneficiaryItem";
import { CompanyOverrideProvider } from "../context/CompanyOverrideContext";
import { CompanyType } from "@global/constants/enums";
import { beneficiaryDataSchema } from "../../beneficiary-data-juridical/schemas/beneficiary-data.schema";

interface Props {
  onEditingChange?: (isBlocking: boolean) => void;
}

const isBeneficiaryComplete = (data: unknown) =>
  beneficiaryDataSchema.isValidSync({
    ...(data as object),
    company: CompanyType.SAF,
  });

export const MultiCompanySafBeneficiariesSection = ({
  onEditingChange,
}: Props) => {
  const initialValues = useBeneficiaryDataStore((state) => state.initialValues);
  const setInitialValues = useBeneficiaryDataStore(
    (state) => state.setInitialValues,
  );

  const [items, setItems] = useState(initialValues);

  useEffect(() => {
    setItems(initialValues);
  }, [initialValues]);

  const hasEditingItem = items.some((i) => i.status === "editing");
  const hasIncompleteItem = items.some((i) => !isBeneficiaryComplete(i.data));
  const isBlocking = hasEditingItem || hasIncompleteItem;

  useEffect(() => {
    onEditingChange?.(isBlocking);
  }, [isBlocking, onEditingChange]);

  const handleSave = (id, data) => {
    setItems((prev) => {
      const next = prev.map((i) =>
        i.id === id ? { ...i, status: "saved", data } : i,
      );
      setInitialValues(next);
      return next;
    });
  };

  const handleStartEdit = (id) => {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, status: "editing" } : i)),
    );
  };

  const handleCancelEdit = (id) => {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, status: "saved" } : i)),
    );
  };

  if (!items.length) return null;

  return (
    <CompanyOverrideProvider value={CompanyType.SAF}>
      <section className="w-full space-y-4">
        <header className="rounded-lg p-4 bg-white">
          <h2 className="text-xl font-medium">Beneficiarios registrados</h2>
          <p className="text-sm">
            Puedes editar los beneficiarios registrados. No se permite agregar ni
            eliminar en multiempresa SAF.
          </p>
        </header>

        <div className="flex flex-col gap-4 items-center w-full">
          {items.map((item, index) => {
            const incomplete = !isBeneficiaryComplete(item.data);
            return (
              <div key={item.id} className="w-full">
                {incomplete && (
                  <p className="text-xs text-red-500 mb-1 px-1">
                    Faltan datos para SAF. Edita y completa este beneficiario.
                  </p>
                )}
                <MultiCompanySafBeneficiaryItem
                  items={items}
                  item={item}
                  index={index}
                  onSave={handleSave}
                  onStartEdit={handleStartEdit}
                  onCancelEdit={handleCancelEdit}
                />
              </div>
            );
          })}
        </div>
      </section>
    </CompanyOverrideProvider>
  );
};
