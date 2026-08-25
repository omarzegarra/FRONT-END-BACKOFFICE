import { useLoaderStore } from "@global/store/loader/useLoader"
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useMutation } from "@tanstack/react-query"
import { toast } from "react-toastify"
import { useConsultCardStore } from "../modules/consult-card/store/useConsultCardStore"
import { ICustomerDataConsultCard } from "../modules/consult-card/interface/customer-data.interface"
import { useConsultCard } from "../provider/ConsultCardProvider"
import { sendDigitalParticipantSignature } from "../modules/consult-card/services/consult-card.service"

export const useSendDigitalParticipantSignature = () => {

  const setLoader = useLoaderStore((state) => state.setLoader)

  const userCode = useAuthStore((state) => state.code);

  const { bodyRequest } = useConsultCardStore();

  const { customer, onCloseModalParticipantSignature } = useConsultCard()

  const { mutateAsync } = useMutation({
    mutationKey: ["send-digital-signature"],
    mutationFn: async() => {
      setLoader(true)
      return await sendDigitalParticipantSignature(
          customer.accountCode.toString(),
          bodyRequest.codEmpresa.toString(),
          customer.documentNumber,
          customer.documentType.toString(),
          userCode
      )
    },
    onSuccess: (data) => {
      toast.success(data.message ?? "Firma digital enviada correctamente.")
      onCloseModalParticipantSignature()
    },
    onError: (error) => {
      toast.error(error.message ?? "Error al enviar la firma digital.")
    },
    onSettled: () => {
      setLoader(false)
    },
  })



  return {
    onSenDigitalSignature:mutateAsync,
  }
}
