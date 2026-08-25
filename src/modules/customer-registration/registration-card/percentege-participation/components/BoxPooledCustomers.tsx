import {
  Control,
  FieldErrors,
  UseFormSetValue,
  UseFormTrigger,
  UseFormWatch,
} from "react-hook-form";
import { PooledCustomers } from "../schema/pooled-customers.schema";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { ISelectOptionGlobal } from "@global/interface/select.interface";
import { CircularProgress, Skeleton } from "@mui/material";
import { useCallback, useEffect, useRef, useState } from "react";
import { IDocumentReniec } from "@global/interface/document-reniec.interface";
import { DocType } from "@global/constants/enums";

interface BoxPooledCustomersProps {
  index: number;
  control: Control<PooledCustomers>;
  errors: FieldErrors<PooledCustomers>;
  isFetchingDocumentTypes: boolean;
  dataDocumentTypes: ISelectOptionGlobal[];
  watch: UseFormWatch<PooledCustomers>;
  onDocumentReniec: (documentNumber: string) => Promise<IDocumentReniec>;
  setValue: UseFormSetValue<PooledCustomers>;
}

export const BoxPooledCustomers = ({
  control,
  errors,
  isFetchingDocumentTypes,
  dataDocumentTypes,
  index,
  watch,
  onDocumentReniec,
  setValue,
}: BoxPooledCustomersProps) => {
  const [loadingDocument, setLoadingDocument] = useState(false);

  const watchDocumentType = watch(`customerParticipants.${index}.documentType`);

  const watchDocumentNumber = watch(
    `customerParticipants.${index}.documentNumber`
  );

  const isFirstRender = useRef(true);

  const onGetDocumentReniec = useCallback(async () => {
    if (!watchDocumentNumber && !watchDocumentType) return;
    if (watchDocumentNumber.length === 8 && watchDocumentType === DocType.DNI) {
      setLoadingDocument(true);
      onDocumentReniec(watchDocumentNumber)
        .then((data) => {
          setValue(`customerParticipants.${index}.customer`, data.fullName, {
            shouldValidate: true,
          });
        })
        .catch(() => {
          setValue(`customerParticipants.${index}.customer`, "", {
            shouldValidate: true,
          });
        })
        .finally(() => {
          setLoadingDocument(false);
        });
    }
  }, [onDocumentReniec, watchDocumentNumber, watchDocumentType]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    onGetDocumentReniec();
  }, [onGetDocumentReniec]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-7 gap-5 items-center w-full">
      <div className="col-span-1 lg:col-span-2 pb-[15px]">
        {isFetchingDocumentTypes ? (
          <Skeleton variant="rectangular" className="w-full h-[50px]" />
        ) : (
          <CustomSelectForms
            control={control}
            name={`customerParticipants.${index}.documentType`}
            options={dataDocumentTypes}
            width="100%"
            variant="secondary"
            label="Tipo de Documento*"
          />
        )}
      </div>
      <div className="col-span-1 lg:col-span-2">
        <CustomInput
          control={control}
          name={`customerParticipants.${index}.documentNumber`}
          label="Nro. de Documento*"
          variant="secondary"
          width="100%"
          hasValidation
          errorMessage={
            errors?.customerParticipants?.[index]?.documentNumber?.message
          }
          placeholder=""
          type={`${watchDocumentType === DocType.DNI ? "number" : "text"}`}
          backgroundColor="white"
          disabled={!watch(`customerParticipants.${index}.documentType`)}
          documentParent={watchDocumentType}
        />
      </div>
      <div className="col-span-1 lg:col-span-2 relative">
        <CustomInput
          control={control}
          name={`customerParticipants.${index}.customer`}
          label="Cliente*"
          variant="secondary"
          width="100%"
          hasValidation
          errorMessage={
            errors?.customerParticipants?.[index]?.customer?.message
          }
          placeholder=""
          backgroundColor="white"
          isUpperCase
          disabled={loadingDocument}
        />
        {loadingDocument && (
          <div className="absolute top-1/2 right-3 -translate-y-[30%]">
            <CircularProgress size="24px" />
          </div>
        )}
      </div>
      <CustomInput
        control={control}
        name={`customerParticipants.${index}.percentage`}
        label="Porcentaje*"
        variant="secondary"
        width="100%"
        hasValidation
        errorMessage={
          errors?.customerParticipants?.[index]?.percentage?.message ||
          errors?.customerParticipants?.message
        }
        placeholder=""
        type="number"
        backgroundColor="white"
      />
    </div>
  );
};
