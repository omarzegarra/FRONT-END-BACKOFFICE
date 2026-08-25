"use client";

import { useIndividualEvaluation } from "../hooks/useIndividualEvaluation";
import { CardIndividualEvaluation } from "./components/CardIndividualEvaluation/CardIndividualEvaluation";
import { FilterIndividualEvaluation } from "./components/Header/FilterIndividualEvaluation";

export const IndividualEvaluation = () => {
  const {
    data,
    riskId,
    onDownloadPdf,
    updateScores,
    handleRegisterIndividualEvaluation,
  } = useIndividualEvaluation();

  return (
    <div className="flex flex-col gap-8">
      <FilterIndividualEvaluation
        onSubmit={handleRegisterIndividualEvaluation}
      />

      {data && (
        <CardIndividualEvaluation
          data={data}
          riskId={riskId}
          onDownloadPdf={onDownloadPdf}
          onUpdateScores={updateScores}
        />
      )}
    </div>
  );
};
