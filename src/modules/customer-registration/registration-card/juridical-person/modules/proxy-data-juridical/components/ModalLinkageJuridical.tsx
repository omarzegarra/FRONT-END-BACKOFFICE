import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useForm } from "react-hook-form";
import {
  LinkageJuridical,
  linkageJuridicalSchema,
} from "../schemas/linkage-juridical.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useCallback, useEffect, useRef } from "react";
import { useDataSunatByRuc } from "modules/customer-registration/hooks/customer-registration/useDataSunatByRuc";
import { toast } from "react-toastify";
import { useGetListDocumentTypesJuridical } from "modules/customer-registration/registration-card/juridical-person/hooks/useGetListDocumentTypesJuridical";

interface Props {
  open: boolean;
  onClose: () => void;
  onSave: (body: any) => void;
  currentItem?: any;
  onUpdate?: (id: number, body: any) => void;
  items?: LinkageJuridical[];
  currentDocNumber?: string;
}

export const defaultValuesLinkageJuridical = {
  documentType: "",
  documentNumber: "",
  socialReason: "",
  percentage: 0,
};

export const ModalLinkageJuridical = ({
  onClose,
  open,
  onSave,
  currentItem,
  onUpdate,
  items,
  currentDocNumber,
}: Props) => {
  const {
    control,
    reset,
    formState: { isValid, errors },
    handleSubmit,
    setValue,
    watch,
  } = useForm<LinkageJuridical>({
    defaultValues: defaultValuesLinkageJuridical,
    resolver: yupResolver(linkageJuridicalSchema),
    mode: "all",
  });

  const isFirstRender = useRef(true);
  const watchDocNumber = watch("documentNumber");
  const watchDocType = watch("documentType");

  const { onDataSunatByRuc, isPendingDataSunatByRuc } = useDataSunatByRuc();
  const {documentTypesJuridical} = useGetListDocumentTypesJuridical()
  const getSunatData = useCallback(async () => {
    if (watchDocNumber.length === 11 && watchDocType === "6") {
      const data = await onDataSunatByRuc(watchDocNumber);
      setValue("socialReason", data.socialReason, { shouldValidate: true });
    }
  }, [setValue, watchDocNumber, onDataSunatByRuc]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    getSunatData();
  }, [getSunatData]);

  const handleClose = () => {
    reset(defaultValuesLinkageJuridical);
    onClose();
  };

  const onSubmit = (data: LinkageJuridical) => {
     if (currentItem) {
      onUpdate(currentItem.id, data);
      reset(defaultValuesLinkageJuridical);
      onClose();
      return;
    }

    const findOne = items?.find(
      (i) => i.documentNumber === data.documentNumber,
    );
    const isEqualDocNumber = currentDocNumber === data.documentNumber;

    if (isEqualDocNumber) {
      toast.error(
        "No puedes registrar el mismo N° de documento en proceso de registro",
      );
      return;
    }

    if (findOne) {
      toast.error("Ya existe un registro con el mismo documento");
      return;
    }

   
    onSave(data);
    reset(defaultValuesLinkageJuridical);
    onClose();
  };

  useEffect(() => {
    if (currentItem) {
      setValue("documentType", currentItem.documentType, {
        shouldValidate: true,
      });
      setValue("documentNumber", currentItem.documentNumber, {
        shouldValidate: true,
      });
      setValue("socialReason", currentItem.socialReason, {
        shouldValidate: true,
      });
      setValue("percentage", currentItem.percentage, { shouldValidate: true });
    }
  }, [currentItem, setValue]);

  return (
    <CustomModal open={open} onClose={onClose}>
      <form className="space-y-4">
        <h2 className="text-xl text-blue-400 font-medium">
          Participación en personas o ente jurídico
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <CustomSelectForms
            control={control}
            name="documentType"
            options={documentTypesJuridical}
            width="100%"
            disabled={currentItem}
            variant="secondary"
            label="Tipo de documento"
          />

          <CustomInput
            name="documentNumber"
            label="Número de documento"
            control={control}
            variant="secondary"
            width="100%"
            disabled={currentItem}
            hasValidation
            isUpperCase
            documentParent={watchDocType}
            errorMessage={errors.documentNumber?.message}
            placeholder="Digite el número de documento"
          />

          <CustomInput
            name="socialReason"
            label="Razón Social"
            control={control}
            variant="secondary"
            width="100%"
            hasValidation
            isUpperCase
            isLoading={isPendingDataSunatByRuc}
            placeholder="Se completará automáticamente"
          />

          <CustomInput
            name="percentage"
            label="% Participación"
            control={control}
            variant="secondary"
            width="100%"
            hasValidation
            type="number"
            errorMessage={errors.percentage?.message}
            placeholder="Digite porcentaje de participación"
          />
        </div>

        <div className="grid-cols-1 grid sm:grid-cols-2 gap-4 w-full">
          <CustomButton variant="outline" type="button" onClick={handleClose}>
            Cancelar
          </CustomButton>
          <CustomButton
            type="button"
            onClick={handleSubmit(onSubmit)}
            disabled={!isValid}
          >
            Guardar
          </CustomButton>
        </div>
      </form>
    </CustomModal>
  );
};
