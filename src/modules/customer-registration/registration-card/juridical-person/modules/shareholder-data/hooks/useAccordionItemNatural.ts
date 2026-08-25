import { useForm } from "react-hook-form";
import {
  ShareholderDataNaturalSchema,
  shareholderDataNaturalSchema,
} from "../schema/shareholder-data-natural.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useClientRegisterStore } from "modules/customer-registration/store/useClientRegisterStore";
import { useRegisterShareholder } from "./useRegisterShareholder";
import { useRemoveRelatedJuridical } from "modules/customer-registration/registration-card/juridical-person/hooks/useRemoveRelatedJuridical";
import { toast } from "react-toastify";
import { useModal } from "@global/hooks/useModal";
import { DEFAULT_VALUES_SHAREHOLDER_NATURAL } from "../const";
import { BaseAccordeonItem } from "../store/useShareholderData";

interface Props {
  item: BaseAccordeonItem<ShareholderDataNaturalSchema>;
  onSave: (
    id: string,
    data: ShareholderDataNaturalSchema,
    type: string,
  ) => void;
  onDelete: (id: string, type: string) => void;
  onCancelNew: (id: string, type: string) => void;
  onCancelEdit: (id: string, type: string) => void;
  percentageParticipation: number;
  persist?: boolean;
}

export function useAccordionItemNatural({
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

  const DEFAULT_DATA = data ?? DEFAULT_VALUES_SHAREHOLDER_NATURAL;

  const form = useForm<ShareholderDataNaturalSchema>({
    resolver: yupResolver(shareholderDataNaturalSchema),
    defaultValues: DEFAULT_DATA,
    mode: "all",
  });

  const secuentialCodeWatch = form.watch("secuentialCode");

  const { mutateAsync } = useRegisterShareholder({
    setValue: form.setValue,
    typePerson: "1"
  });

  const { onRemoveRelated } = useRemoveRelatedJuridical();

  const handleSave = async (dataForm: ShareholderDataNaturalSchema) => {
    if (persist) {
      await mutateAsync(dataForm);
    }
    onSave(id, dataForm, newItemType);
  };

  const handleUpdate = async (dataForm: ShareholderDataNaturalSchema) => {
    const updatedData = { ...data, ...dataForm };
    if (persist) {
      await mutateAsync(updatedData);
    }
    onSave(id, updatedData, newItemType);
  };

  const onSubmit = async (dataForm: ShareholderDataNaturalSchema) => {
    const newPercentage = Number(dataForm.percentageCapital) || 0;
    const currentTotal = Number(percentageParticipation) || 0;
    console.log(dataForm)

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
