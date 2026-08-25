import { useLoaderStore } from "@global/store/loader/useLoader"
import { useMutation } from "@tanstack/react-query"
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { toast } from "react-toastify"
import { useConsultCardStore } from "../modules/consult-card/store/useConsultCardStore"
import { useConsultCard } from "../provider/ConsultCardProvider"
import { sendDigitalOfficeSignature } from "../modules/consult-card/services/consult-card.service"

export const useSendDigitalOfficerSignature = () => {

  const setLoader = useLoaderStore((state) => state.setLoader)
  const userCode = useAuthStore((state) => state.code);
  const { bodyRequest } = useConsultCardStore();

  const { customer, onCloseModalOfficerSignature } = useConsultCard()

  const { mutateAsync } = useMutation({
    mutationKey: ["send-digital-signature"],
    mutationFn: async() => {
      setLoader(true)
      return await sendDigitalOfficeSignature(
          customer.accountCode.toString(),
          bodyRequest.codEmpresa.toString(),
          customer.documentNumber,
          customer.documentType.toString(),
          userCode
      )
    },
    onSuccess: (data) => {
      toast.success(data.message ?? "Firma digital enviada correctamente.")
      onCloseModalOfficerSignature()
    },
    onError: (error) => {
      toast.error(error.message ?? "Error al enviar la firma digital.")
    },
    onSettled: () => {
      setLoader(false)
    },
  })



  return {
    onSendDigitalOfficerSignature:mutateAsync,
  }
}
