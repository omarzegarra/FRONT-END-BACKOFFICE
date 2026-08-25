import { useMutation } from "@tanstack/react-query";
import {
  descargarDocumentoPdf,
  processClient,
  registerIndividualEvaluationService,
} from "../service/individual-evaluation.service";
import { FilterIndividualEvaluationSchema } from "../schema/filter-individual-evaluation.schema";
import { useState } from "react";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { formatProcessClientAdapter } from "../adapter/format-process-client.adapter";
import { IProcessClient } from "../interface/response/process-client.interface";
import { downloadFile } from "@global/utils/donwloadFile.util";

export const useIndividualEvaluation = () => {
  const [data, setData] = useState<IProcessClient | null>(null);
const [riskId, setRiskId] = useState<string | null>(null);
  const setLoader = useLoaderStore((state) => state.setLoader);

  const { mutateAsync: onRegisterIndividualEvaluation } = useMutation({
    mutationKey: ["register-individual-evaluation"],
    mutationFn: async (data: FilterIndividualEvaluationSchema) => {
      setLoader(true);
      const response = await registerIndividualEvaluationService({
        esClienteCoril: data.requiredCoril,
        fecha: data.date,
        nroDocumento: data.ruc,
        tipoDocumento: "6",
      });
      return response;
    },
    onSuccess: async (response) => {
      setLoader(false);
      const { riskId } = response.data;
       setRiskId(riskId.toString());
      try {
        await onGetIndividualEvaluation(riskId.toString());
      } catch (error) {
        console.error("Error fetching individual evaluation:", error);
      }
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const { mutateAsync: onGetIndividualEvaluation } = useMutation({
    mutationKey: ["get-individual-evaluation"],
    mutationFn: async (riskId: string) => {
      setLoader(true);
      return await processClient(riskId);
    },
    onSuccess: (response) => {
      const formatResponse = formatProcessClientAdapter(response.data);
      setData(formatResponse);
    },
    onError: (error) => {
      toast.error(error.message);
      setData(null);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const { mutateAsync: onDownloadPdf } = useMutation({
    mutationKey: ["download-individual-pdf"],
    mutationFn: async (riskId: string) => {
      setLoader(true);
      return await descargarDocumentoPdf(riskId);
    },
    onSuccess: (blob: Blob) => {
      downloadFile(blob, "reporte.pdf");
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => setLoader(false),
  });


  const handleRegisterIndividualEvaluation = (
    data: FilterIndividualEvaluationSchema
  ) => {
    onRegisterIndividualEvaluation(data);
  };


  const updateScores = (
    qualitative: number,
    quantitative: number,
    scoring: string,
    _comment: string
  ) => {
    setData((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        clientReportScore: {
          ...prev.clientReportScore,
          qualitativeScore: qualitative,
          quantitativeScore: quantitative,
          scoring,
        },
      };
    });
  };

 return {
  handleRegisterIndividualEvaluation,
  data,
  riskId,
  onDownloadPdf,
  updateScores,
};
};
