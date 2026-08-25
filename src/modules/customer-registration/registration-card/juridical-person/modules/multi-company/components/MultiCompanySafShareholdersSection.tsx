"use client";

import { useEffect, useState } from "react";
import { useShareholderData } from "../../shareholder-data/store/useShareholderData";
import { MultiCompanySafShareholderItemNatural } from "./MultiCompanySafShareholderItemNatural";
import { MultiCompanySafShareholderItemJuridical } from "./MultiCompanySafShareholderItemJuridical";
import { CompanyOverrideProvider } from "../context/CompanyOverrideContext";
import { CompanyType } from "@global/constants/enums";
import { shareholderDataNaturalSchema } from "../../shareholder-data/schema/shareholder-data-natural.schema";
import { shareholderDataJuridicalSchema } from "../../shareholder-data/schema/shareholder-data-juridical.schema";

interface Props {
  onEditingChange?: (isBlocking: boolean) => void;
}

const isNaturalComplete = (data: unknown) =>
  shareholderDataNaturalSchema.isValidSync({
    ...(data as object),
    company: CompanyType.SAF,
  });

const isJuridicalComplete = (data: unknown) =>
  shareholderDataJuridicalSchema.isValidSync({
    ...(data as object),
    company: CompanyType.SAF,
  });

export const MultiCompanySafShareholdersSection = ({
  onEditingChange,
}: Props) => {
  const initialValuesJuridical = useShareholderData(
    (state) => state.initialValuesJuridical,
  );
  const initialValuesNatural = useShareholderData(
    (state) => state.initialValuesNatural,
  );
  const setInitialValuesJuridical = useShareholderData(
    (state) => state.setInitialValuesJuridical,
  );
  const setInitialValuesNatural = useShareholderData(
    (state) => state.setInitialValuesNatural,
  );

  const [itemsNatural, setItemsNatural] = useState(initialValuesNatural);
  const [itemsJuridical, setItemsJuridical] = useState(initialValuesJuridical);

  useEffect(() => {
    setItemsNatural(initialValuesNatural);
  }, [initialValuesNatural]);

  useEffect(() => {
    setItemsJuridical(initialValuesJuridical);
  }, [initialValuesJuridical]);

  const hasEditingItem =
    itemsNatural.some((i) => i.status === "editing") ||
    itemsJuridical.some((i) => i.status === "editing");

  const hasIncompleteItem =
    itemsNatural.some((i) => !isNaturalComplete(i.data)) ||
    itemsJuridical.some((i) => !isJuridicalComplete(i.data));

  const isBlocking = hasEditingItem || hasIncompleteItem;

  useEffect(() => {
    onEditingChange?.(isBlocking);
  }, [isBlocking, onEditingChange]);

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

  const handleSave = (id, data, type) => {
    if (type === "natural") {
      setItemsNatural((prev) => {
        const next = prev.map((i) =>
          i.id === id ? { ...i, status: "saved", data } : i,
        );
        setInitialValuesNatural(next);
        return next;
      });
      return;
    }

    setItemsJuridical((prev) => {
      const next = prev.map((i) =>
        i.id === id ? { ...i, status: "saved", data } : i,
      );
      setInitialValuesJuridical(next);
      return next;
    });
  };

  const handleStartEdit = (id, type) => {
    if (type === "natural") {
      setItemsNatural((prev) =>
        prev.map((i) => (i.id === id ? { ...i, status: "editing" } : i)),
      );
      return;
    }

    setItemsJuridical((prev) =>
      prev.map((i) => (i.id === id ? { ...i, status: "editing" } : i)),
    );
  };

  const handleCancelEdit = (id, type) => {
    if (type === "natural") {
      setItemsNatural((prev) =>
        prev.map((i) => (i.id === id ? { ...i, status: "saved" } : i)),
      );
      return;
    }

    setItemsJuridical((prev) =>
      prev.map((i) => (i.id === id ? { ...i, status: "saved" } : i)),
    );
  };

  if (!itemsNatural.length && !itemsJuridical.length) return null;

  return (
    <CompanyOverrideProvider value={CompanyType.SAF}>
      <section className="w-full space-y-4">
        <header className="rounded-lg p-4 bg-white">
          <h2 className="text-xl font-medium">Accionistas registrados</h2>
          <p className="text-sm">
            Puedes editar los accionistas registrados. No se permite agregar ni
            eliminar en multiempresa SAF.
          </p>
        </header>

        {itemsNatural.length > 0 && (
          <div className="w-full space-y-4">
            <h3 className="text-lg font-semibold text-blue-400">
              Accionistas naturales ({itemsNatural.length})
            </h3>
            {itemsNatural.map((item, index) => {
              const incomplete = !isNaturalComplete(item.data);
              return (
                <div key={item.id} className="w-full">
                  {incomplete && (
                    <p className="text-xs text-red-500 mb-1 px-1">
                      Faltan datos para SAF. Edita y completa este accionista.
                    </p>
                  )}
                  <MultiCompanySafShareholderItemNatural
                    item={item}
                    index={index}
                    onSave={handleSave}
                    onStartEdit={handleStartEdit}
                    onCancelEdit={handleCancelEdit}
                    percentageParticipation={getTotalParticipation()}
                    hasEditingItem={hasEditingItem}
                  />
                </div>
              );
            })}
          </div>
        )}

        {itemsJuridical.length > 0 && (
          <div className="w-full space-y-4">
            <h3 className="text-lg font-semibold text-blue-400">
              Accionistas juridicos ({itemsJuridical.length})
            </h3>
            {itemsJuridical.map((item, index) => {
              const incomplete = !isJuridicalComplete(item.data);
              return (
                <div key={item.id} className="w-full">
                  {incomplete && (
                    <p className="text-xs text-red-500 mb-1 px-1">
                      Faltan datos para SAF. Edita y completa este accionista.
                    </p>
                  )}
                  <MultiCompanySafShareholderItemJuridical
                    item={item}
                    index={index}
                    onSave={handleSave}
                    onStartEdit={handleStartEdit}
                    onCancelEdit={handleCancelEdit}
                    percentageParticipation={getTotalParticipation()}
                    hasEditingItem={hasEditingItem}
                  />
                </div>
              );
            })}
          </div>
        )}
      </section>
    </CompanyOverrideProvider>
  );
};
