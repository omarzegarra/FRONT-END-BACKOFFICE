import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import { useConsultCard } from "../provider/ConsultCardProvider";
import { toast } from "react-toastify";
import { useState } from "react";
import { useModal } from "@global/hooks/useModal";
import { useConsultCardStore } from "../modules/consult-card/store/useConsultCardStore";
import { downloadCardsSAF } from "../modules/consult-card/services/consult-card.service";

export const useDownloadCardSAF = () => {
  
  const [linkPdf, setLinkPdf] = useState("");
  
  const modalInvestmentFunds = useModal();

  const setLoader = useLoaderStore((state) => state.setLoader);
  const companyCode = useConsultCardStore(
    (state) => state.bodyRequest.codEmpresa
  );

  const { customer } = useConsultCard();

  const { mutateAsync:onDownloadCardSaf } = useMutation({
    mutationKey: ["download-card-saf"],
    mutationFn: async ({ typeCard }:{typeCard: string, action: "donwload"| "showPDF" }) => {
      setLoader(true);
      return await downloadCardsSAF({
        company: companyCode.toString(),
        customerCode: customer?.accountCode.toString() ?? "",
        documentNumber: customer?.documentNumber ?? "",
        documentType: customer?.documentType.toString() ?? "",
        documentTypeCard: typeCard,
      });
    },
    onSuccess: (data, { action }) => {
      console.log({data})
      const blob = new Blob([data.data], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      if(action === "donwload") {
        const a = document.createElement("a");
        a.href = url;
        a.download = data.headers["nombre"] || "ficha_cliente.pdf";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        return
      } else {
        setLinkPdf(url);
        modalInvestmentFunds.openModal();
      }
    },
    onError: (error) => {
      toast.error(error.message ?? "Error al descargar la ficha.");
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  return {
    onDownloadCardSaf,
    linkPdf,
    modalInvestmentFunds
  };
};
