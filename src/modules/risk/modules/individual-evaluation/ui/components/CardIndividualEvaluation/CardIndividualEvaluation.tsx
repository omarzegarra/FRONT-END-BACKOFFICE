import { useState } from "react";
import { IProcessClient } from "../../../interface/response/process-client.interface";
import { BarChartIndividualEvaluation } from "./BarChartIndividualEvaluation";
import { ExtraDataBox } from "./ExtraDataBox";
import { HeaderOptions } from "../DescargarPdfInividual/HeaderOptions";
import { ReportBasicData } from "./ReportBasicData";
import { ModalEditarPuntajes } from "../ModalEditarPuntajes/ModalEditarPuntajes";

interface CardIndividualEvaluationProps {
  data: IProcessClient;
  riskId: string | null;
  onDownloadPdf: (riskId: string) => void;
  onUpdateScores: (
    qualitative: number,
    quantitative: number,
    scoring: string,
    comment: string
  ) => void;
}


export const CardIndividualEvaluation = ({
  data,
  riskId,
  onDownloadPdf,
  onUpdateScores,
}: CardIndividualEvaluationProps) => {
  const [openModal, setOpenModal] = useState(false);

  return (
    <div className="flex flex-col w-full">
      <HeaderOptions
        onDownloadPdf={() => {
          if (riskId) {
            onDownloadPdf(riskId);
          }
        }}
        onEditPuntajes={() => setOpenModal(true)}
      />

      <ReportBasicData data={data} />
      <ExtraDataBox data={data} />
      <BarChartIndividualEvaluation
        data={data.clientReportScore}
      />

      <ModalEditarPuntajes
        open={openModal}
        onClose={() => setOpenModal(false)}
        currentData={data.clientReportScore}
        onSave={onUpdateScores}
      />
    </div>
  );
};

