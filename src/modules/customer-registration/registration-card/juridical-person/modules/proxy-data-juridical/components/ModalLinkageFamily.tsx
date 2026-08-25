import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { Form, useForm } from "react-hook-form";
import {
  LinkAgeFamily,
  linkageFamilySchema,
} from "../schemas/linkage-family.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useCallback, useEffect, useRef } from "react";
import { useDocumentReniec } from "@global/hooks/useDocumentReniec";
import { useGetTypesRelationships } from "modules/customer-registration/hooks/customer-registration/useGetTypesRelationships";
import { useDocumentTypes } from "modules/customer-registration/hooks/customer-registration/useDocumentTypes";
import { LinkageJuridical } from "../schemas/linkage-juridical.schema";
import { toast } from "react-toastify";
import { useGetListDocumentTypesPep } from "modules/customer-registration/registration-card/juridical-person/hooks/useGetListDocumentTypePep";

interface Props {
  open: boolean;
  onClose: () => void;
  onSave: (body: any) => void;
  currentItem?: any;
  items: LinkAgeFamily[];
  onUpdate?: (id: number, body: any) => void;
  currentDocNumber?: string;
}

export const defaultValuesLinkageFamily = {
  documentType: "",
  documentNumber: "",
  paternalSurname: "",
  maternalSurname: "",
  names: "",
  parent: "",
};

export const ModalLinkageFamily = ({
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
    watch,
    setValue,
  } = useForm<LinkAgeFamily>({
    defaultValues: defaultValuesLinkageFamily,
    resolver: yupResolver(linkageFamilySchema),
    mode: "all",
  });

  const isFirstRender = useRef(true);
  const watchDocNumber = watch("documentNumber");
  const watchDocType = watch("documentType");

  const { onDocumentReniec, isFetchingDocumentReniec } = useDocumentReniec();
  const { dataTypesRelationships } = useGetTypesRelationships();
  const {documentTypesPep: dataDocumentTypes} = useGetListDocumentTypesPep();

  const getReniecData = useCallback(async () => {
    if (watchDocNumber.length === 8 && watchDocType === "1") {
      const data = await onDocumentReniec(watchDocNumber);
      setValue("paternalSurname", data.lastNameFather, {
        shouldValidate: true,
      });
      setValue("maternalSurname", data.lastNameMother, {
        shouldValidate: true,
      });
      setValue("names", data.givenNames, { shouldValidate: true });
    }
  }, [setValue, watchDocNumber]);

  useEffect(() => {
    if (currentItem) {
      setValue("documentType", currentItem.documentType, {
        shouldValidate: true,
      });
      setValue("documentNumber", currentItem.documentNumber, {
        shouldValidate: true,
      });
      setValue("paternalSurname", currentItem.paternalSurname, {
        shouldValidate: true,
      });
      setValue("maternalSurname", currentItem.maternalSurname, {
        shouldValidate: true,
      });
      setValue("names", currentItem.names, { shouldValidate: true });
      setValue("parent", currentItem.parent, { shouldValidate: true });
    }
  }, [currentItem, setValue]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    getReniecData();
  }, [getReniecData]);

  const handleClose = () => {
    reset(defaultValuesLinkageFamily);
    onClose();
  };

  const onSubmit = (data: LinkAgeFamily) => {
    if (currentItem) {
      onUpdate(currentItem.id, data);
      reset(defaultValuesLinkageFamily);
      onClose();
      return;
    }

    const findOne = items.find((i) => i.documentNumber === data.documentNumber);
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
    reset(defaultValuesLinkageFamily);
    onClose();
  };

  return (
    <CustomModal open={open} onClose={onClose}>
      <form className="space-y-4">
        <h2 className="text-xl text-blue-400 font-medium">
          Vinculación Familiar
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <CustomSelectForms
            control={control}
            name="documentType"
            options={dataDocumentTypes}
            width="100%"
            variant="secondary"
            disabled={currentItem}
            label="Tipo de documento"
          />

          <CustomInput
            name="documentNumber"
            label="Número de documento"
            control={control}
            disabled={currentItem}
            variant="secondary"
            width="100%"
            hasValidation
            isUpperCase
            documentParent={watch("documentType")}
            errorMessage={errors.documentNumber?.message}
            placeholder="Digite el número de documento"
          />

          <CustomInput
            name="paternalSurname"
            label="Apellido paterno"
            control={control}
            variant="secondary"
            width="100%"
            hasValidation
            isUpperCase
            errorMessage={errors.paternalSurname?.message}
            placeholder="Digite apellido paterno"
            isLoading={isFetchingDocumentReniec}
          />

          <CustomInput
            name="maternalSurname"
            label="Apellido materno"
            control={control}
            variant="secondary"
            width="100%"
            hasValidation
            isUpperCase
            errorMessage={errors.maternalSurname?.message}
            placeholder="Digite apellido materno"
            isLoading={isFetchingDocumentReniec}
          />

          <CustomInput
            name="names"
            label="Nombres"
            control={control}
            variant="secondary"
            width="100%"
            hasValidation
            isUpperCase
            errorMessage={errors.names?.message}
            isLoading={isFetchingDocumentReniec}
            placeholder="Digite nombres"
          />

          <CustomSelectForms
            control={control}
            name="parent"
            options={dataTypesRelationships}
            width="100%"
            variant="secondary"
            label="Parentesco"
          />
        </div>

        <div className="grid-cols-1 grid sm:grid-cols-2 gap-4 w-full">
          <CustomButton variant="outline" type="button" onClick={handleClose}>
            Cancelar
          </CustomButton>
          <CustomButton
            onClick={handleSubmit(onSubmit)}
            type="button"
            disabled={!isValid}
          >
            Guardar
          </CustomButton>
        </div>
      </form>
    </CustomModal>
  );
};
