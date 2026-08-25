import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { queryClient } from "@global/providers";
import { useModal } from "@global/hooks/useModal";
import { useMutation } from "@tanstack/react-query";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { saveInvestmentRequest } from "../../../services/register-request.service";
import { useRouter } from "next/navigation";
import { useGetFMInvesmentFundList } from "modules/mutual-funds/hooks/useGetFMInvesmentFundList";
import { INGRESO_CONSULTA_ROUTES, DEFAULT_VALUES_REGISTER_REQUEST } from "modules/mutual-funds/const";
import { registerRequestFormSchema, RegisterRequestFormSchema } from "../../../schema/register-request.schema";
import { useGetFMParticipants } from "modules/mutual-funds/modules/calculator/hooks/useGetFMParticipants";
import { formatSchemaToRegisterBody } from "../../../adapter/register-request";
import { IGetFMListInvestmentFundsResponse, IGetFMListParticipantsResponse } from "modules/mutual-funds/interfaces/mutual-funds.interface";
import { IRegisterRequestFormBody } from "../../../interfaces/register-request.interface";
import { useGetPromotorData } from "../../../hooks/useGetPromotorData";


export const useRegistroSolicitudForm = () => {
  const setLoader = useLoaderStore((state) => state.setLoader);
  const user = useAuthStore((state) => state.user);
  const { code: userCode } = useAuthStore();
  const router = useRouter();
  const [codRegistro, setCodRegistro] = useState(null);
  const {
    control,
    handleSubmit,
    reset,
    watch,
    setValue,
    trigger,
    formState: { errors, isValid }
  } = useForm<RegisterRequestFormSchema>({
    defaultValues: DEFAULT_VALUES_REGISTER_REQUEST,
    mode: "all",
    resolver: yupResolver(registerRequestFormSchema),
  });

  const importantNoteModal = useModal();
  const investmentFund = watch("investmentFund");

  const [searchParticipant, setSearchParticipant] = useState("");
  const [promotorCode, setPromotorCode] = useState("");
  const [fundInfoMessage, setFundInfoMessage] = useState("");

  const { participantsList, isFetchingParticipants } = useGetFMParticipants('', searchParticipant, true, userCode ?? '');
  const { investmentFundList, isFetchingInvesmentFundList } = useGetFMInvesmentFundList();
  const { promotorData, isFetchingPromotor } = useGetPromotorData({ promotorCode });
  
  useEffect(() => {
    if (promotorData) {
      setValue("official", promotorData.label);
    }
  }, [promotorData, setValue]);

  useEffect(() => {
    if (!investmentFund) {
      setValue("currency", "");
      setFundInfoMessage("");
    }
  }, [investmentFund, setValue, trigger]);


  const selectPromotorCode = (participantSelected: IGetFMListParticipantsResponse) => {
    if (!!participantSelected) {
      setPromotorCode(participantSelected.codigoPromotor);
    } else {
      setValue("official", "");
      setPromotorCode("");
      queryClient.invalidateQueries({
        queryKey: ['getPromotorData']
      });
    }
  }

  const selectInvestmentFundCode = (investmentSelected: IGetFMListInvestmentFundsResponse) => {
    if (!!investmentSelected) {
      setValue("currency", investmentSelected.moneda == "1" ? "SOLES" : "DOLARES");
    } else {
      setValue("currency", "");
    }
  }

  const { mutateAsync } = useMutation({
    mutationFn: (body: IRegisterRequestFormBody) => {
      setLoader(true);
      return saveInvestmentRequest(body);
    },
    onSuccess: (data) => {
      toast.success(data.message);
      setCodRegistro(data.data.codReg);
      importantNoteModal.openModal();
      queryClient.invalidateQueries({ queryKey: ["getFMListSubscriptions"] });
      reset(DEFAULT_VALUES_REGISTER_REQUEST);
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const closeImportaNoteModal = () => {
    importantNoteModal.closeModal();
    router.push(`${INGRESO_CONSULTA_ROUTES.depositos}/${codRegistro}`);
  }

  const onSubmit = async(data: RegisterRequestFormSchema) => {
    const body = formatSchemaToRegisterBody({
      ...data,
      user
    });
    console.log(body);
    await mutateAsync(body);
  };

  const isFetching = isFetchingParticipants || isFetchingInvesmentFundList || isFetchingPromotor;

  return {
    control,
    participantsList,
    isFetchingParticipants,
    setSearchParticipant,
    selectPromotorCode,
    selectInvestmentFundCode,
    investmentFundList,
    isFetchingInvesmentFundList,
    isFetchingPromotor,
    errors,
    isValid: isValid && !isFetching,
    fundInfoMessage,
    importantNoteModal: {
      ...importantNoteModal,
      closeModal: closeImportaNoteModal
    },
    handleSubmit: handleSubmit(onSubmit),
  };
}
