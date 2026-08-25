import { useForm } from "react-hook-form";
import {
  ShareholderDataJuridicalSchema,
  shareholderDataJuridicalSchema,
} from "../schema/shareholder-data-juridical.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useClientRegisterStore } from "modules/customer-registration/store/useClientRegisterStore";
import { useRegisterShareholder } from "./useRegisterShareholder";
import { useRemoveRelatedJuridical } from "modules/customer-registration/registration-card/juridical-person/hooks/useRemoveRelatedJuridical";
import { useModal } from "@global/hooks/useModal";
import { DEFAULT_VALUES_SHAREHOLDER_JURIDICAL } from "../const";
import { BaseAccordeonItem } from "../store/useShareholderData";
import { toast } from "react-toastify";
import { useGeneralDataJuridicalStore } from "../../general-data-juridical/store/useGeneralDataJuridicalStore";

interface Props {
  item: BaseAccordeonItem<ShareholderDataJuridicalSchema>;
  onSave: (
    id: string,
    data: ShareholderDataJuridicalSchema,
    type: string,
  ) => void;
  onDelete: (id: string, type: string) => void;
  onCancelNew: (id: string, type: string) => void;
  onCancelEdit: (id: string, type: string) => void;
  percentageParticipation: number;
  persist?: boolean;
}

export function useAccordionItemJuridical({
  item,
  onSave,
  onDelete,
  onCancelNew,
  onCancelEdit,
  percentageParticipation,
  persist = true,
}: Props) {
  const { id, status, data, type: newItemType } = item;
  const isOpen = status === "new" || status === "editing";
  const customerCode = useClientRegisterStore((state) => state.clientCode);
  const deleteModalShareholder = useModal();
  const titularDocumentType = useGeneralDataJuridicalStore(
    (state) => state.initialValues.documentType,
  );
  const titularDocumentNumber = useGeneralDataJuridicalStore(
    (state) => state.initialValues.documentNumber,
  );

  const DEFAULT_DATA = data ?? DEFAULT_VALUES_SHAREHOLDER_JURIDICAL;

  const form = useForm<ShareholderDataJuridicalSchema>({
    resolver: yupResolver(shareholderDataJuridicalSchema),
    defaultValues: DEFAULT_DATA,
    mode: "all",
  });

  const { mutateAsync } = useRegisterShareholder({
    setValue: form.setValue,
    typePerson: "2"
  });

  const secuentialCodeWatch = form.watch("secuentialCode");

  const { onRemoveRelated } = useRemoveRelatedJuridical();

  const handleSave = async (dataForm: ShareholderDataJuridicalSchema) => {
    if (persist) {
      await mutateAsync(dataForm);
    }
    onSave(id, dataForm, newItemType);
  };

  const handleUpdate = async (dataForm: ShareholderDataJuridicalSchema) => {
    const updatedData = { ...data, ...dataForm };
    if (persist) {
      await mutateAsync(updatedData);
    }
    onSave(id, updatedData, newItemType);
  };

  const onSubmit = async (dataForm: ShareholderDataJuridicalSchema) => {
    if (
      dataForm.documentType === titularDocumentType &&
      dataForm.documentNumber === titularDocumentNumber
    ) {
      toast.error("El accionista no puede ser el mismo que el titular");
      return;
    }

    const newPercentage = Number(dataForm.percentageCapital) || 0;
    const currentTotal = Number(percentageParticipation) || 0;

    if (status === "new") {
      const total = newPercentage + currentTotal;

      if (total > 100) {
        toast.error("La participación total no puede superar el 100%");
        return;
      }

      handleSave(dataForm);
    } else {
      const previousPercentage = Number(data?.percentageCapital) || 0;
      const total = currentTotal - previousPercentage + newPercentage;

      if (total > 100) {
        toast.error("La participación total no puede superar el 100%");
        return;
      }

      handleUpdate(dataForm);
    }
  };

  const handleDelete = async () => {
    if (secuentialCodeWatch !== 0) {
      const response = await onRemoveRelated({
        codCliente: customerCode,
        indiceBeneficiario: String(secuentialCodeWatch),
        nroDoc: data.documentNumber,
        tipoDoc: data.documentType,
      });

      if (response.status) {
        onDelete(id, newItemType);
      }

      deleteModalShareholder.openModal();
    } else {
      onDelete(id, newItemType);
    }
  };

  const handleCancel = () => {
    if (status === "new") {
      onCancelNew(id, newItemType);
    } else {
      onCancelEdit(id, newItemType);
    }
  };

  return {
    isOpen,
    form,
    handleSubmit: form.handleSubmit(onSubmit),
    handleDelete,
    handleCancel,
    data,
    status,
    id,
    isValid: form.formState.isValid,
    newItemType,
    deleteModalShareholder,
  };
}
