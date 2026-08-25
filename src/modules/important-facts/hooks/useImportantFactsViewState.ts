import { useState } from "react";
import { IFondoItem } from "../interfaces/important-facts.interface";

export type ImportantFactsViewMode = "list" | "view" | "edit";

export const useImportantFactsViewState = () => {
  const [viewMode, setViewMode] = useState<ImportantFactsViewMode>("list");
  const [selectedRecordId, setSelectedRecordId] = useState<number | string | null>(null);
  const [selectedRecordEstado, setSelectedRecordEstado] = useState<string>("");
  const [selectedRecordFecha, setSelectedRecordFecha] = useState<string>("");
  const [selectedRecordResumen, setSelectedRecordResumen] = useState<string>("");
  const [selectedRecordObservaciones, setSelectedRecordObservaciones] = useState<string>("");
  const [selectedRecordIsWithoutHdi, setSelectedRecordIsWithoutHdi] = useState(false);
  const [selectedRecordWithoutHdiFondos, setSelectedRecordWithoutHdiFondos] = useState<IFondoItem[]>([]);

  const resetSelectedRecord = () => {
    setSelectedRecordId(null);
    setSelectedRecordEstado("");
    setSelectedRecordFecha("");
    setSelectedRecordResumen("");
    setSelectedRecordObservaciones("");
    setSelectedRecordIsWithoutHdi(false);
    setSelectedRecordWithoutHdiFondos([]);
  };

  return {
    viewMode,
    setViewMode,
    selectedRecordId,
    setSelectedRecordId,
    selectedRecordEstado,
    setSelectedRecordEstado,
    selectedRecordFecha,
    setSelectedRecordFecha,
    selectedRecordResumen,
    setSelectedRecordResumen,
    selectedRecordObservaciones,
    setSelectedRecordObservaciones,
    selectedRecordIsWithoutHdi,
    setSelectedRecordIsWithoutHdi,
    selectedRecordWithoutHdiFondos,
    setSelectedRecordWithoutHdiFondos,
    resetSelectedRecord,
  };
};
