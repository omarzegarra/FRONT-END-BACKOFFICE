import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  showDocument,
  uploadIdentityDocument,
} from "modules/customer-registration/services/natural-person.service";
import { useClientRegisterStore } from "modules/customer-registration/store/useClientRegisterStore";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useGeneralDataPersonStore } from "../holder-data/store/useGeneralDataPersonStore";
import { useForm } from "react-hook-form";
import {
  identityDocumentSchema,
  IdentityDocumentSchema,
} from "./schema/identity-document.schema";
import { useIdentityDocumentStore } from "./store/useIdentityDocumentStore";
import { yupResolver } from "@hookform/resolvers/yup";
import { useSteps } from "modules/customer-registration/hooks/useSteps";
import { useCompanyStore } from "modules/customer-registration/registration-card/company-type/store/useCompanyStore";
import { getBusinessRules } from "modules/customer-registration/services/services-customer-card.service";

export const useIdentityDocument = () => {
  const [frontFile, setFrontFile] = useState<File | null>(null);
  const [backFile, setBackFile] = useState<File | null>(null);
  const [openLegibilidadModal, setOpenLegibilidadModal] = useState(false);
  const [camposNoLegibles, setCamposNoLegibles] = useState<string[]>([]);

  const clientCode = useClientRegisterStore((state) => state.clientCode);
  const setLoader = useLoaderStore((state) => state.setLoader);

  const documentNumber = useGeneralDataPersonStore(
    (state) => state.initialValues.docNumber
  );
  const initialValues = useIdentityDocumentStore(
    (state) => state.initialValues
  );
  const setInitialValues = useIdentityDocumentStore(
    (state) => state.setInitialValues
  );

  const setIsCompleted = useIdentityDocumentStore(
    (state) => state.setIsCompleted
  );

  const company = useCompanyStore((state) => state.company);

  const { nextStep } = useSteps();

  const { data: flagVisibilidadDoc, refetch: refetchFlagVisibilidad } =
    useQuery({
      queryKey: ["flag-valid-visibilidad-doc", company],
      queryFn: () =>
        getBusinessRules({
          codigoEmpresa: company,
          clave: "FLAG_VALID_VISIBILIDAD_DOC",
        }),
      enabled: !!company,
      staleTime: 0,
      refetchOnMount: "always",
      refetchOnWindowFocus: true,
    });

  const bloquearContinuarPorVisibilidad =
    (flagVisibilidadDoc?.data ?? "N").toUpperCase() === "S";

  const formDocument = useForm<IdentityDocumentSchema>({
    defaultValues: initialValues,
    resolver: yupResolver(identityDocumentSchema),
    mode: "all",
  });

  const watchFront = formDocument.watch("front");
  const watchBack = formDocument.watch("back");

  const { mutateAsync: onShowDocument } = useMutation({
    mutationKey: ["show-document"],
    mutationFn: async () => {
      if (!clientCode) return;
      setLoader(true);
      const bodyFront = {
        numeroDocumento: documentNumber,
        tipoDocumento: "DOCUMENTO_IDENTIDAD",
        caraDocumento: "FRONTAL",
      };
      const bodyBack = {
        numeroDocumento: documentNumber,
        tipoDocumento: "DOCUMENTO_IDENTIDAD",
        caraDocumento: "ADVERSO",
      };

      return await Promise.all([
        showDocument(bodyFront),
        showDocument(bodyBack),
      ]);
    },
    onSuccess: async (data) => {
      const [front, back] = data;

      const blobToDataURL = (blob: Blob): Promise<string> => {
        return new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(blob);
        });
      };

      const frontURL = await blobToDataURL(front);
      const backURL = await blobToDataURL(back);

      formDocument.setValue("front", frontURL, { shouldValidate: true });
      formDocument.setValue("back", backURL, { shouldValidate: true });

      const frontFile = new File([front], "front.jpg", { type: front.type });
      const backFile = new File([back], "back.jpg", { type: back.type });

      setFrontFile(frontFile);
      setBackFile(backFile);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const { mutateAsync: onSubmitIdentityDocument } = useMutation({
    mutationKey: ["submit-identity-document"],
    mutationFn: async (data: IdentityDocumentSchema) => {
      setLoader(true);
      const formDataFront = new FormData();
      formDataFront.append("file", frontFile);
      const formDataBack = new FormData();
      formDataBack.append("file", backFile);
      return await Promise.all([
        uploadIdentityDocument({
          documentNumber: documentNumber,
          type: "FRONTAL",
          body: formDataFront,
          company,
        }),
        uploadIdentityDocument({
          documentNumber: documentNumber,
          type: "ADVERSO",
          body: formDataBack,
          company,
        }),
      ]);
    },
    onSuccess: async (responses, data) => {
      setInitialValues(data);
      setIsCompleted(true);

      const [frontResponse] = responses;
      const legibilidad = frontResponse?.data;
      const noLegibles = detectarCamposNoLegibles(legibilidad);

      if (noLegibles.length > 0) {
        await refetchFlagVisibilidad();
        setCamposNoLegibles(noLegibles);
        setOpenLegibilidadModal(true);
        return; // No avanzamos hasta que el usuario decida
      }

      nextStep();
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  /**
   * Devuelve la lista de campos del DNI que el OCR no pudo leer. Cada elemento
   * es el nombre legible del campo (ej. "Fecha de emisión"). Lista vacía si
   * todo salió bien o si el backend no envió flags (ej. carga ADVERSO).
   *
   * Reglas:
   * - "Fecha de emisión": solo cuando fechaEmisionLegible=false.
   * - "Fecha de vencimiento": solo cuando fechaVencimientoLegible=false
   *   Y esVitalicio=false. Si el DNI es vitalicio, aunque no haya fecha,
   *   no se alerta porque el documento realmente no caduca.
   */
  const detectarCamposNoLegibles = (
    legibilidad:
      | {
          fechaEmisionLegible: boolean | null;
          fechaVencimientoLegible: boolean | null;
          esVitalicio: boolean | null;
        }
      | undefined
  ): string[] => {
    if (!legibilidad) return [];
    const faltantes: string[] = [];
    if (legibilidad.fechaEmisionLegible === false) {
      faltantes.push("Fecha de emisión");
    }
    if (legibilidad.fechaVencimientoLegible === false && legibilidad.esVitalicio === false) {
      faltantes.push("Fecha de vencimiento");
    }
    return faltantes;
  };

  const onConfirmarLegibilidad = () => {
    setOpenLegibilidadModal(false);
    setCamposNoLegibles([]);
    nextStep();
  };

  const onCancelarLegibilidad = () => {
    setOpenLegibilidadModal(false);
    setCamposNoLegibles([]);
    setIsCompleted(false);
  };

  const onSubmit = async (data: IdentityDocumentSchema) => {
    await onSubmitIdentityDocument(data);
  };

  useEffect(() => {
    onShowDocument();
  }, []);

  return {
    onSubmit,
    handleSubmit: formDocument.handleSubmit,
    isValid: formDocument.formState.isValid,
    control: formDocument.control,
    setFrontFile,
    setBackFile,
    frontFile,
    backFile,
    setValue: formDocument.setValue,
    watchFront,
    watchBack,
    formDocument,
    openLegibilidadModal,
    camposNoLegibles,
    onConfirmarLegibilidad,
    onCancelarLegibilidad,
    bloquearContinuarPorVisibilidad,
  };
};
