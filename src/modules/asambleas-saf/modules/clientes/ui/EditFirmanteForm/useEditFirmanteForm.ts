import { useForm } from "react-hook-form";
import { DEFAULT_VALUES_FIRMANTE_SCHEMA } from "../../const/client-config";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation } from "@tanstack/react-query";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { queryClient } from "@global/providers";
import { useEffect, useState } from "react";
import { AddFirmanteSchema, addFirmanteSchema } from "../../schema/firmante.schema";
import { useClientesContext } from "../../provider/ClientesProvider";
import { saveClienteFirmante } from "../../service/clients.service";
import { IGetFuncionariosGenerales, IGetListOfficialsResponse, IGetSignatoryDataFormatted, IRegisterClienteFirmanteBody } from "../../interface/clients.interface";
import { formatSchemaToAddClienteFirmanteBody } from "../../adapter/clientes.adapter";
import { useGetSubjectCpTypeList } from "../../hooks/useGetSubjectCpTypeList";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useGetListOfficials } from "../../hooks/useGetListOfficials";
import { useGetListParticipants } from "../../hooks/useGetListParticipants";
import { useGetSignatureType } from "../../hooks/useGetSignatureType";
import { TIPO_GENERACION_CP } from "modules/asambleas-saf/const/enums";
import { useGetFuncionariosGenerales } from "../../hooks/useGetFuncionariosGenerales";

interface Props {
  data: IGetSignatoryDataFormatted;
}

export const useEditFirmanteForm = ({ data }: Props) => {
  const { user } = useAuthStore();
  const [showEnabledCPFields, setShowEnabledCPFields] = useState(false);
  const [showFuncGeneralFields, setShowFuncGeneralFields] = useState(false);
  const [officialIsSelected, setOfficialIsSelected] = useState(false);
  const [selectedOfficial, setSelectedOfficial] = useState<IGetListOfficialsResponse>(null);
  const [fieldsSignatureEnabled, setFieldsSignatureEnabled] = useState(false);
  const { modalEditClienteFirmante: { closeModal } } = useClientesContext();

  const setLoader = useLoaderStore((state) => state.setLoader);
  const {
    control,
    handleSubmit,
    watch,
    resetField,
    setValue,
    formState: { errors, isValid },
  } = useForm<AddFirmanteSchema>({
    defaultValues: {
      ...DEFAULT_VALUES_FIRMANTE_SCHEMA,
      officialCode: data?.officialCode || "",
      clientCode: data?.clientCode || "",
      cpEnabled: data?.cpGenerationEnabled || "",
      subjectCpType: data?.subjectCpType || "",
      signatoryName: data?.subjectCpName || "",
      signatoryLastName: data?.subjectCpLastName || "",
      signatoryDocNumber: data?.subjectCpDoc || "",
      signatoryPhoneNumber: data?.subjectCpPhone || "",
      signatoryEmail: data?.subjectCpEmail || "",
      signatureType: data?.signatureTypeCp || "",
      funcGeneral: data?.funcGenId || ""
    },
    mode: "all",
    resolver: yupResolver(addFirmanteSchema),
  });


  const [search, setSearch] = useState("");
  const officialCode = watch("officialCode");
  const cpEnabled = watch("cpEnabled");
  const subjectCpType = watch("subjectCpType");

  const { subjectCpTypeList, isFetchingSubjectCpTypeList } = useGetSubjectCpTypeList();
  const { signatureTypes } = useGetSignatureType();
  const { officialList, isFetchingOfficialList } = useGetListOfficials(user);
  const { participantList, isFetchingParticipantList } = useGetListParticipants(officialCode, search);
  const { funcGeneralList, isFetchingFuncGeneralList } = useGetFuncionariosGenerales();

  useEffect(() => {
    if (cpEnabled == '1') {
      setShowEnabledCPFields(true);
    } else {
      setShowEnabledCPFields(false);
      resetField("subjectCpType", { defaultValue: "" });
      resetField("signatoryName", { defaultValue: "" });
      resetField("signatoryLastName", { defaultValue: "" });
      resetField("signatoryDocNumber", { defaultValue: "" });
      resetField("signatoryPhoneNumber", { defaultValue: "" });
      resetField("signatoryEmail", { defaultValue: "" });
      resetField("signatureType", { defaultValue: "" });
      resetField("funcGeneral", { defaultValue: "" });
    }
  }, [cpEnabled])

  useEffect(() => {
    if (!!officialCode) {
      setOfficialIsSelected(true);
    } else {
      setOfficialIsSelected(false);
      resetField("clientCode");
      resetField("subjectCpType");
      resetField("signatoryName");
      resetField("signatoryLastName");
      resetField("signatoryDocNumber");
      resetField("signatoryPhoneNumber");
      resetField("signatoryEmail");
      resetField("funcGeneral");
    }
  }, [officialCode])

  useEffect(() => {
    if (subjectCpType == TIPO_GENERACION_CP.FUNCIONARIO && selectedOfficial) {
      setValue("signatoryName", selectedOfficial.nombres);
      setValue("signatoryLastName", selectedOfficial.apellidos);
      setValue("signatoryDocNumber", selectedOfficial.nroDocumento);
      setValue("signatoryPhoneNumber", selectedOfficial.telefono);
      setValue("signatoryEmail", selectedOfficial.email);
      setFieldsSignatureEnabled(false);

    } else if (subjectCpType == TIPO_GENERACION_CP.FUNCIONARIO_GENERAL) {
      setShowFuncGeneralFields(true);
      setFieldsSignatureEnabled(false);

    } else {
      setFieldsSignatureEnabled(true);
      setShowFuncGeneralFields(false);
    }
  }, [subjectCpType, officialCode])

  const selectOfficial = (officialSelected: IGetListOfficialsResponse) => {
    if (!!officialSelected) {
      setSelectedOfficial(officialSelected);
    } else {
      setSelectedOfficial(null);
    }
  }

  const onSelectFuncGeneral = (funcGeneral: IGetFuncionariosGenerales) => {
      if (!!funcGeneral) {
        setValue("signatoryName", funcGeneral.fullName);
        setValue("signatoryLastName", funcGeneral.lastName);
        setValue("signatoryDocNumber", funcGeneral.dni);
        setValue("signatoryPhoneNumber", funcGeneral.phone);
        setValue("signatoryEmail", funcGeneral.email);
      }
  }

  const { mutateAsync } = useMutation({
    mutationFn: (body: IRegisterClienteFirmanteBody) => {
      setLoader(true);
      return saveClienteFirmante(body);
    },
    onSuccess: (data) => {
      toast.success(data.message);
      queryClient.invalidateQueries({ queryKey: ["getClientesCartaPoderList"] });
      closeModal();
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const onSubmit = async (data: AddFirmanteSchema) => {
    const body = formatSchemaToAddClienteFirmanteBody(data);
    await mutateAsync(body);
  };

  return {
    control,
    errors,
    subjectCpTypeList,
    isFetchingSubjectCpTypeList,
    officialList,
    isFetchingOfficialList,
    participantList,
    isFetchingParticipantList,
    signatureTypes,
    isValid: isValid,
    showEnabledCPFields,
    officialIsSelected,
    selectOfficial,
    fieldsSignatureEnabled,
    handleSubmit: handleSubmit(onSubmit),
    setSearch,
    showFuncGeneralFields,
    funcGeneralList, isFetchingFuncGeneralList,
    onSelectFuncGeneral
  };
}
