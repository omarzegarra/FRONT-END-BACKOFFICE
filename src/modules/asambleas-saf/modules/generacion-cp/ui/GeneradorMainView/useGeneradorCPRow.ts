import { useDownloadCPSigned } from "../../hooks/useDownloadCPSigned";
import { useGenerateCartaPoder } from "../../hooks/useGenerateCartaPoder";
import { useSendSignatureCP } from "../../hooks/useSendSignatureCP";
import { useUserContractInfo } from "../../hooks/useUserContractInfo";
import { IGenCartaPoderResp } from "../../interface/generador-cp.interface";
import { useGeneradorCPContext } from "../../provider/GenCartaPoderProvider";


export const useGeneradorCPRow = () => {

  const { handleSelectCartasPoder, listCartasPoder, listSelectedCPFirma, handleSelectCPFirma, openModalUploadSignedCP,
    openModalGeneratedCPoder, generadorCPFiltersBody } = useGeneradorCPContext()
  const { mutateAsync } = useSendSignatureCP();
  const { mutateAsyncDownloadCP } = useDownloadCPSigned()
  const { generateCPIndividualAsync } = useGenerateCartaPoder();
  const { getUserContractInfoAsync } = useUserContractInfo()

  const handleGenerateCPIndividual = (data: IGenCartaPoderResp) => {
    data.anioAsamblea = data.anioAsamblea ?? generadorCPFiltersBody.anio ?? null;

    generateCPIndividualAsync(data);
  }

  const handleSendSignatureCP = (data: IGenCartaPoderResp) => {
    mutateAsync(data);
  }

  const handleDownloadSignedCP = (data: IGenCartaPoderResp) => {
    mutateAsyncDownloadCP(data);
  }

  const handleGetFirma = (contractId : string) => {
    getUserContractInfoAsync(contractId)
  }

  return {
    handleSelectCartasPoder, listCartasPoder, listSelectedCPFirma, handleSelectCPFirma,
    handleSendSignatureCP,
    openModalUploadSignedCP,
    handleDownloadSignedCP,
    openModalGeneratedCPoder,
    handleGenerateCPIndividual,
    handleGetFirma
  };
};
