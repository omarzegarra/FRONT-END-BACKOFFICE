import { useModal } from "@global/hooks/useModal";
import { useForm } from "react-hook-form";
import { useCompaniesRelatedList } from "./useCompaniesRelatedList";
import { useRelatedTypesList } from "./useRelatedTypesList";
import { useRelationsRelatedList } from "./useRelationsRelatedList";
import { useChargesRelatedList } from "./useChargesRelatedList";
import {
  RelatedManagementFilters,
  relatedManagementFiltersSchema,
} from "../schema/related-filter.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { INITIAL_VALUES_URL_PARAMS_RELATED, useRelatedStore } from "../store/useRelatedStore";
import { useMutation } from "@tanstack/react-query";
import { getRelatedTemplate, uploadMasiveRelated } from "../services/related-management.service";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useNavigationStore } from "modules/navigation/store/useNavigationStore";
import { toast } from "react-toastify";
import { IMassiveUploadFormatResponse, IUploadMasiveRelatedBody } from "../interfaces/related-management.interface";
import { mapUploadResponseToEnglish } from "../adapter/related-management.adapter";
import { useSteps } from "@global/hooks/useSteps";
import { useState, useEffect } from "react";
import { dataTable } from "modules/values/mocks";
import { useRelatedPermissions } from "./useRelatedPermissions";
import { useLoaderStore } from "@global/store/loader/useLoader";

const DEFAULT_VALUES = {
  company: "",
  socialReason: "",
  documentNumber: "",
  typeVinculation: "",
  relationship: "",
  charge: "",
  state: "",
};

export const useRelatedManagementFilters = () => {
  const [uploadMassiveData, setUploadMassiveData] = useState<IMassiveUploadFormatResponse>();

  const { control, handleSubmit, reset } = useForm<RelatedManagementFilters>({
    resolver: yupResolver(relatedManagementFiltersSchema),
    defaultValues: DEFAULT_VALUES,
  });

  const codUsuario = +useAuthStore((state) => state.code);
  const codModulo = useNavigationStore((state) => state.moduleSelected?.code);
  const codOpcion = useNavigationStore((state) => state.optionsSelected[0]?.code);

  const { permisos } = useRelatedPermissions();
  const setLoader = useLoaderStore((state) => state.setLoader);

  const modalMasive = useModal();
  const modalExport = useModal();
  const stepsModalMassive = useSteps()
  const setUrlParams = useRelatedStore((state) => state.setUrlParams);
  const resetState = useRelatedStore((state) => state.resetState);

  useEffect(() => {
    resetState();
    reset(DEFAULT_VALUES);
  }, []);

  const { companiesRelatedList = [] } = useCompaniesRelatedList();
  const { relationsRelatedList: rawRelationsList } = useRelationsRelatedList();
  const { chargesRelatedList: rawChargesList } = useChargesRelatedList();
  const { relatedTypesList } = useRelatedTypesList();

  const relationsRelatedList = [
    { label: "No aplica", value: "0" },
    ...(rawRelationsList ?? []),
  ];

  const chargesRelatedList = [
    { label: "No aplica", value: "0" },
    ...(rawChargesList ?? []),
  ];

  const { mutateAsync, isPending } = useMutation({
    mutationFn: async (body: IUploadMasiveRelatedBody) => {
      try {
        const raw = await uploadMasiveRelated(body);
        setUploadMassiveData(mapUploadResponseToEnglish(raw.data));
        return raw;
      } catch (error) {
        setUploadMassiveData(mapUploadResponseToEnglish(error.response.data));
        throw error;
      }
    },
    onMutate: () => setLoader(true),
    onSettled: () => setLoader(false),
    onSuccess: (data) => {
      if (data.status === "SUCCESS") {
        toast.success(data.message);
        stepsModalMassive.resetStep();
        modalMasive.closeModal();
        return;
      }

      if (data.status === "PARTIAL") {
        toast.warning(data.message);
      }

      stepsModalMassive.handleNextStep();
    },

    onError: (err) => {
      toast.error(err.message);
      stepsModalMassive.handleNextStep();
    }
  })

  const handleUpload = async (file: File[]) => {
    const formData = new FormData();
    formData.append("archivo", file[0]);

    await mutateAsync({
      data: formData,
      codUsuario,
      codModulo,
      codOpcion,
    })
  }

  const onSubmit = (data: RelatedManagementFilters) => {
    setUrlParams({
      empresaId: data.company ? +data.company : null,
      nombre: data.socialReason !== "" ? data.socialReason : null,
      nroDocumento: data.documentNumber !== "" ? data.documentNumber : null,
      relacionId:
        data.relationship !== "" && data.relationship !== null && data.relationship !== undefined
          ? +data.relationship
          : null,
      cargoId:
        data.charge !== "" && data.charge !== null && data.charge !== undefined
          ? +data.charge
          : null,
      estado: data.state !== "" ? data.state : null,
      tipoVinculacionId: data.typeVinculation !== "" ? data.typeVinculation : null,
      page: 1,
      size: 10,
    });
  };

  const onReset = () => {
    reset(DEFAULT_VALUES);
    setUrlParams(INITIAL_VALUES_URL_PARAMS_RELATED);
  };

  const handleDownloadTemplate = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    (async () => {
      try {
        setLoader(true);
        const { data } = await getRelatedTemplate({ codUsuario, codModulo, codOpcion });

        const url = window.URL.createObjectURL(data);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'plantilla_carga_vinculados.xlsx';
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        a.remove();
      } catch (error) {
        console.error(error);
      } finally {
        setLoader(false);
      }
    })();
  }

  return {
    control,
    handleSubmit: handleSubmit(onSubmit),
    modalMasive,
    modalExport,
    companiesRelatedList,
    relationsRelatedList,
    chargesRelatedList,
    relatedTypesList,
    onReset,
    handleUpload,
    isPending,
    uploadMassiveData,
    stepsModalMassive,
    handleDownloadTemplate,
    permisos,
  };
};
