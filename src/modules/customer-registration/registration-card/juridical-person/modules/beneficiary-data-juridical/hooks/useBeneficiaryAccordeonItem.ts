import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import {
  BeneficiaryDataForm,
  beneficiaryDataSchema,
} from "../schemas/beneficiary-data.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation } from "@tanstack/react-query";
import {
  registerJuridicalBeneficiaryData,
  removeBeneficiaryJuridical,
} from "modules/customer-registration/services/jurical-person.service";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { IRemoveFullBody } from "modules/customer-registration/interface/response-customer-registration";
import { useClientRegisterStore } from "modules/customer-registration/store/useClientRegisterStore";
import { mapBeneficiaryFormToApi } from "../adapter/beneficiary-data.adapter";
import { useModal } from "@global/hooks/useModal";
import { DEFAULT_VALUES_BENEFICIARY_FORM } from "../const";
import { useAuthStore } from "@global/store/auth/useAuthStore";

interface BaseAccordeonItem<T> {
  id: string;
  status: string;
  data: T;
}

interface Props {
  items: BaseAccordeonItem<BeneficiaryDataForm>[];
  item: BaseAccordeonItem<BeneficiaryDataForm>;
  onSave: (id: string, data: BeneficiaryDataForm) => void;
  onDelete: (id: string) => void;
  onCancelNew: (id: string) => void;
  onCancelEdit: (id: string) => void;
  persist?: boolean;
}

export function useBeneficiaryAccordeonItem({
  item,
  onSave,
  onDelete,
  onCancelNew,
  onCancelEdit,
  items,
  persist = true,
}: Props) {
  const { id, status, data } = item;
  const isOpen = status === "new" || status === "editing";
  const DEFAULT_VALUES = data ?? DEFAULT_VALUES_BENEFICIARY_FORM

  const form = useForm<BeneficiaryDataForm>({
    resolver: yupResolver(beneficiaryDataSchema),
    defaultValues: DEFAULT_VALUES,
    mode: "all",
  });

  const setLoader = useLoaderStore((state) => state.setLoader);
  const companyWatch = form.watch("company");
  const secuentialCodeWatch = form.watch("secuentialCode");
  const clientCode = useClientRegisterStore((state) => state.clientCode);
  const userName = useAuthStore((state) => state.user);
  const deleteBeneficiaryModal = useModal();

  const { mutateAsync: onRemoveBeneficiary } = useMutation({
    mutationKey: ["remove-beneficiary"],
    mutationFn: async (body: IRemoveFullBody) => {
      setLoader(true);
      return await removeBeneficiaryJuridical(body);
    },
    onSuccess: (removeData) => {
      toast.success(removeData.message);
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const { mutateAsync } = useMutation({
    mutationFn: async (body: BeneficiaryDataForm) => {
      setLoader(true);
      const formatData = mapBeneficiaryFormToApi(body, clientCode, userName);
      const res = await registerJuridicalBeneficiaryData(formatData);

      
      return res;
    },
    onSuccess: (successData) => {
      toast.success(successData.message);

      if (successData?.data.codigoSecuencial) {
        form.setValue(`secuentialCode`, successData.data.codigoSecuencial, {
          shouldValidate: true,
        });
      }
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const handleSave = async (dataForm: BeneficiaryDataForm) => {
    const findOne = items.find(
      (i) => i.data?.documentNumber === dataForm.documentNumber,
    );

    if (findOne) {
      toast.error("Ya existe un registro con el mismo documento");
      return;
    }

    if (persist) {
      await mutateAsync(dataForm);
    }

    onSave(id, dataForm);
  };

  const handleUpdate = async (currentData: BeneficiaryDataForm) => {
    const updatedData = { ...data, ...currentData };
    if (persist) {
      await mutateAsync(updatedData);
    }
    onSave(id, persist ? currentData : updatedData);
  };

  const handleDelete = async () => {
    if (secuentialCodeWatch !== 0) {
      const response = await onRemoveBeneficiary({
        codCliente: clientCode,
        indiceBeneficiario: String(secuentialCodeWatch),
        nroDoc: data.documentNumber,
        tipoDoc: data.documentType,
      });
      if (response.status) {
        console.log("Eliminando beneficiario")

        onDelete(id);
        deleteBeneficiaryModal.closeModal();
      }
    } else {
      onDelete(id);
    }
  };

  const handleCancel = () => {
    if (status === "new") {
      onCancelNew(id);
    } else {
      onCancelEdit(id);
    }
  };

  const onSubmit = (dataForm: BeneficiaryDataForm) => {
    if (status === "new") {
      handleSave(dataForm);
    } else if (status === "editing") {
      handleUpdate(dataForm);
    }
  };

  return {
    isOpen,
    form,
    handleSave,
    handleUpdate,
    handleDelete,
    handleCancel,
    data,
    status,
    id,
    handleSubmit: form.handleSubmit(onSubmit),
    isValid: form.formState.isValid,
    companyWatch,
    deleteBeneficiaryModal,
  };
}
