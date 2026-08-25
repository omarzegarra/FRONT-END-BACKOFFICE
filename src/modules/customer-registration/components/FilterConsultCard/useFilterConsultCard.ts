import { useFormFilters } from "modules/customer-registration/hooks/useFormFilters";
import { RegistrationCardFormSchema } from "modules/customer-registration/schema/registration-card-form.schema";
import { useConsultCard } from "modules/customer-registration/provider/ConsultCardProvider";
import { useMutation } from "@tanstack/react-query";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { queryClient } from "@global/providers";
import { useConsultCardStore } from "modules/customer-registration/modules/consult-card/store/useConsultCardStore";
import { formatApproveCardAdapter } from "modules/customer-registration/modules/compliance-management/adapter/approveCard.adapter";
import { postApproveCard } from "modules/customer-registration/modules/compliance-management/service/compliance.service";
import { useModal } from "@global/hooks/useModal";
import { formatSignatureRepresentativesAdapter } from "modules/customer-registration/modules/card-management/adapter/sendSignatureRepresentatives.adapter";
import { postSignatureRepresentatives } from "modules/customer-registration/modules/card-management/service/card-management.service";

export const useFilterConsultCard = () => {
  const setUrlParams = useConsultCardStore((state) => state.setUrlParams);
  const setBodyRequest = useConsultCardStore((state) => state.setBodyRequest);
  const bodyRequest = useConsultCardStore((state) => state.bodyRequest);
  const setLoader = useLoaderStore((state) => state.setLoader);

  const {modalSearchAssociatedAccountsByDoc} = useConsultCard();

  const { listCustomers, resetSelectedCustomers } = useConsultCard();

  const modalApprove = useModal();

  const modalSignatureRepresentative = useModal();

  const {
    code,
    control,
    handleSubmit,
    dataCompanies,
    isFetchingCompanies,
    dataCustomerStatus,
    isFetchingCustomerStatus,
    watchCompany,
    onResetValues,
    user,
    auth,
  } = useFormFilters();

  const { mutateAsync: onApproveCard } = useMutation({
    mutationKey: ["approve-card", { listCustomers }],
    mutationFn: async () => {
      setLoader(true);
      const body = formatApproveCardAdapter({
        data: listCustomers,
        company: bodyRequest.codEmpresa.toString(),
        user,
        auth,
      });

      return Promise.all(body.map((item) => postApproveCard(item)));
    },
    onSuccess: () => {
      modalApprove.closeModal();
      toast.success("Fichas aprobadas correctamente");
      resetSelectedCustomers();
      queryClient.invalidateQueries({ queryKey: ['customer-consult-card'] });
    },
    onError: (error) => {
      toast.error(error.message || "Error al aprobar las fichas");
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const onSubmit = (data: RegistrationCardFormSchema) => {
    setUrlParams({
      page: 1,
    });
    setBodyRequest({
      codEmpresa: +data.company,
      nombreCliente: data.lastNames,
      numeroDocumento: data.documentNumber,
      estado: data.status,
      codUsuario: +code,
      codigoCliente: +data.customerCode,
      fechaRegistro: data.dateFrom || null,
    });
  };

  const handleApproveModal = () => {
    onApproveCard();
  }

  const { mutateAsync: onSendSignatureRepresentatives } = useMutation({
    mutationKey: ["send-signature-representatives", { listCustomers }],
    mutationFn: async () => {
      setLoader(true);
      const body = formatSignatureRepresentativesAdapter({
        data: listCustomers,
        company: bodyRequest.codEmpresa.toString(),
        user,
        code,
      });
      return postSignatureRepresentatives(body);
    },
    onSuccess: () => {
      modalSignatureRepresentative.closeModal();
      toast.success("Fichas enviadas a representantes");
      resetSelectedCustomers();
      queryClient.invalidateQueries({ queryKey: ['customer-consult-card'] });
    },
    onError: (error) => {
      toast.error(error.message || "Error al enviar firmar fichas a representantes");
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const handleSendSignatureRepresentatives = () => {
    onSendSignatureRepresentatives()
  }

  return {
    control,
    handleSubmit,
    onSubmit,
    dataCompanies,
    isFetchingCompanies,
    dataCustomerStatus,
    isFetchingCustomerStatus,
    watchCompany,
    onResetValues,
    listCustomers,
    onApproveCard,
    onSendSignatureRepresentatives,
    modalApprove,
    modalSignatureRepresentative,
    modalSearchAssociatedAccountsByDoc,
    handleApproveModal,
    handleSendSignatureRepresentatives
  };
};
