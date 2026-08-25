import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useEffect, useState } from "react";
import { IGetFuncionariosGenerales, IGetListOfficialsResponse, IRegisterClienteMasivoBody } from "../../interface/clients.interface";
import { useClientesContext } from "../../provider/ClientesProvider";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useForm } from "react-hook-form";
import { repMasivoSchema, RepMasivoSchema } from "../../schema/rep-masivo.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { DEFAULT_VALUES_REPMASIVO_SCHEMA } from "../../const/client-config";
import { useGetSubjectCpTypeList } from "../../hooks/useGetSubjectCpTypeList";
import { useGetSignatureType } from "../../hooks/useGetSignatureType";
import { useGetFuncionariosGenerales } from "../../hooks/useGetFuncionariosGenerales";
import { TIPO_GENERACION_CP } from "modules/asambleas-saf/const/enums";
import { useModal } from "@global/hooks/useModal";
import { formatConfigClienteToRequestMasivo } from "../../adapter/clientes.adapter";
import { useMutation } from "@tanstack/react-query";
import { saveClienteFirmanteMasivo } from "../../service/clients.service";
import { toast } from "react-toastify";
import { queryClient } from "@global/providers";


export const useModalRegisterMassive = () => {
  const { user } = useAuthStore();
  const [showFuncGeneralFields, setShowFuncGeneralFields] = useState(false);
  const [selectedOfficial, setSelectedOfficial] = useState<IGetListOfficialsResponse>(null);
  const { modalRegisterMassive : { closeModal}, funcSelected, listClientConfigCPMassive, resetSelectedClientConfigCP } = useClientesContext();
  const modalMethods = useModal()
  
  const setLoader = useLoaderStore((state) => state.setLoader);

   const {
    control,
    handleSubmit,
    watch,
    resetField,
    setValue,
    getValues,
    formState: { errors, isValid },
  } = useForm<RepMasivoSchema>({
    defaultValues: DEFAULT_VALUES_REPMASIVO_SCHEMA,
    mode: "all",
    resolver: yupResolver(repMasivoSchema),
  });

  const subjectCpType = watch("subjectCpType");

  const {subjectCpTypeList, isFetchingSubjectCpTypeList} = useGetSubjectCpTypeList();
  const {signatureTypes} = useGetSignatureType();
  
  const { funcGeneralList, isFetchingFuncGeneralList } = useGetFuncionariosGenerales();

  useEffect(() => {
    if(subjectCpType == TIPO_GENERACION_CP.FUNCIONARIO && !!funcSelected) {
      setValue("signatoryName", funcSelected.nombres);
      setValue("signatoryLastName", funcSelected.apellidos);
      setValue("signatoryDocNumber", funcSelected.nroDocumento);
      setValue("signatoryPhoneNumber", funcSelected.telefono);
      setValue("signatoryEmail", funcSelected.email);
      setShowFuncGeneralFields(false)
    } else if (subjectCpType == TIPO_GENERACION_CP.FUNCIONARIO_GENERAL) {
      setShowFuncGeneralFields(true)
    } else {
      setShowFuncGeneralFields(false)
    }
  }, [subjectCpType])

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
    mutationFn: (body: IRegisterClienteMasivoBody) => {
      setLoader(true);
      return saveClienteFirmanteMasivo(body);
    },
    onSuccess: (data) => {
      toast.success(data.data);
      queryClient.invalidateQueries({ queryKey: ["getClientesCartaPoderList"] });
      closeModal();
      resetSelectedClientConfigCP()
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const onSubmit = async (data: RepMasivoSchema) => {
    modalMethods.openModal()
  };

  const onConfirmAction = async () => {
    const body = formatConfigClienteToRequestMasivo(listClientConfigCPMassive, getValues());
    console.log('body', body);
    await mutateAsync(body);
  }

  return {
    control,
    errors,
    subjectCpTypeList,
    isFetchingSubjectCpTypeList,
    signatureTypes,
    isValid: isValid,
    selectOfficial,
    onSelectFuncGeneral,
    handleSubmit: handleSubmit(onSubmit),
    funcGeneralList, isFetchingFuncGeneralList,
    showFuncGeneralFields,
    modalMethods,
    onConfirmAction
  };
}
