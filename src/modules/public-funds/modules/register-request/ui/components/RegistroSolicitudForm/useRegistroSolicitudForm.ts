import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { registerRequestFormSchema, RegisterRequestFormSchema } from "modules/public-funds/modules/register-request/schema/register-request.schema";
import { useEffect, useState } from "react";
import { useGetListParticipants } from "modules/public-funds/hooks/useGetListParticipants";
import { useGetListInvestmentFunds } from "modules/public-funds/modules/register-request/hooks/useGetListInvestmentFunds";
import { useGetPromotorData } from "modules/public-funds/modules/register-request/hooks/useGetPromotorData";
import { IGetListParticipantsResponse } from "modules/public-funds/modules/subscription/interfaces/subscription.interface";
import { formatSchemaToRegisterBody } from "modules/public-funds/modules/register-request/adapter/register-request";
import { IGetListInvestmentFundsResponse, IRegisterRequestFormBody } from "modules/public-funds/modules/register-request/interfaces/register-request.interface";
import { useGetFondoExtraInfo } from "modules/public-funds/modules/register-request/hooks/useGetFondoExtraInfo";
import { queryClient } from "@global/providers";
import { Dayjs } from "dayjs";
import { useGetQuotaExtraInfo } from "modules/public-funds/modules/register-request/hooks/useGetQuotasInfo";
import { useGetCuotasByParticipeAndFund } from "modules/public-funds/modules/register-request/hooks/useGetCuotasByParticipeAndFund";
import { useGetInvestmentCommissions } from "modules/public-funds/modules/register-request/hooks/useGetInvestmentCommissions";
import { currencyFormat } from "@global/utils/currencyFormat";
import { useGetPaymentOriginDetails } from "modules/public-funds/modules/register-request/hooks/useGetPaymentOriginDetails";
import { useGetListPaymentOrigins } from "modules/public-funds/modules/register-request/hooks/useGetListPaymentOrigins";
import { useModal } from "@global/hooks/useModal";
import { useMutation } from "@tanstack/react-query";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { saveInvestmentRequest } from "../../../services/register-request.service";
import { DEFAULT_VALUES_REGISTER_REQUEST, INGRESO_CONSULTA_ROUTES } from "modules/public-funds/const";
import { useRouter } from "next/navigation";
import { useGetFechasBloqueadas } from "../../../hooks/useGetFechasBloqueadas";


export const useRegistroSolicitudForm = () => {
  const setLoader = useLoaderStore((state) => state.setLoader);
  const user = useAuthStore((state) => state.user);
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
  const placementType = watch("placementType");
  const investmentFund = watch("investmentFund");
  const investmentDate = watch("investmentDate");
  const participant = watch("participant");
  const hasExtraInvestment = watch("hasExtraInvestment");
  const quotas = watch("quotas");
  const quotasMin = watch("quotasMin");
  const paymentOrigin = watch("paymentOrigin");
  const operationType = watch("operationType");

  const [quotasEnabled, setQuotasEnabled] = useState(false);
  const [hasExtraInvestmentEnabled, setHasExtraInvestmentEnabled] = useState(false);
  const [searchParticipant, setSearchParticipant] = useState("");
  const [promotorCode, setPromotorCode] = useState("");
  const [investmentFundCode, setInvestmentFundCode] = useState("");
  const [fundInfoMessage, setFundInfoMessage] = useState("");
  const [extraInvestmentMessage, setExtraInvestmentMessage] = useState("");


  const { participantsList, isFetchingParticipants } = useGetListParticipants(searchParticipant);
  const { investmentFundList, isFetchingInvesmentFundList } = useGetListInvestmentFunds({ placementType });
  const { paymentOrigins, isFetchingPaymentOrigins } = useGetListPaymentOrigins();
  const { paymentOriginDetails, isFetchingPaymentOriginsDetails } = useGetPaymentOriginDetails();
  const { promotorData, isFetchingPromotor } = useGetPromotorData({ promotorCode });
  const { infoFondo, isFetchingInfoFondo } = useGetFondoExtraInfo({ codFondo: investmentFundCode });
  const { quotaInfo, isFetchingInfoQuota } = useGetQuotaExtraInfo({ investmentDate, investmentFundCode });
  const { invest, isFetchingInvest } = useGetCuotasByParticipeAndFund({ participantCode: participant, investmentFundCode, hasExtraInvestment });
  const { investmentCommissions, isFetchingInvesmentCommissions } = useGetInvestmentCommissions({ investmentFundCode, quotas, investmentDate, quotasMin, operationType });
  const { fechasBloqueadas, isFetchingFechasBloqueadas } = useGetFechasBloqueadas();
  
  const shouldDisableDate = (date: Dayjs) => {
    if (!fechasBloqueadas || isFetchingFechasBloqueadas) return false;

    return fechasBloqueadas.some(blockedDate =>
        date.isSame(blockedDate, "day")
    );
  };

  useEffect(() => {
    if (investmentCommissions) {
      setValue("investmentAmount", currencyFormat(investmentCommissions.valorInversion));
      setValue("comissions", currencyFormat(investmentCommissions.comisionesIntermediacion));
      setValue("depositAmount", currencyFormat(investmentCommissions.montoDepositado));
    }
  }, [investmentCommissions, setValue]);

  useEffect(() => {
    if (invest) {
      setValue("investedQuotas", Number(invest.investmentQuotas));
      setExtraInvestmentMessage(`Cuotas compradas : ${invest.investmentQuotas}`);
    }
    trigger("quotas");
  }, [invest, setValue])

  useEffect(() => {
    if (quotaInfo) {
      setValue("quotaValue", quotaInfo.valorCuota);
      setValue("operationType", quotaInfo.tipoOperacion);
      setValue("availableQuotas", Number(quotaInfo.cuotasDisponibles));
      if (quotaInfo.tipoOperacion == "C") {
        setFundInfoMessage(`Existen ${Number(quotaInfo.cuotasDisponibles)} cuotas disponibles para la inversión.`);
      } else {
        setFundInfoMessage(`Existen cuotas disponibles.`);
      }
    }
    trigger("quotas");
    trigger("quotaValue");
    trigger("availableQuotas");
  }, [quotaInfo, setValue]);

  useEffect(() => {
    if (promotorData) {
      setValue("official", promotorData.label);
    }
  }, [promotorData, setValue]);

  useEffect(() => {
    if (infoFondo) {
      setValue("currency", infoFondo.descMoneda);
      setValue("quotasMin", Number(infoFondo.cuotasMinimas));
      trigger("quotas");
    }
  }, [infoFondo, setValue, trigger]);

  useEffect(() => {
    if (investmentFund && investmentDate) {
      setQuotasEnabled(true);
    } else {
      setQuotasEnabled(false);
    }
    if (!investmentFund) {
      setValue("quotas", 0);
      setValue("quotasMin", 0);
      setValue("currency", "");
      setValue("investedQuotas", null);
      setValue("quotaValue", "");
      setValue("operationType", null);
      setValue("availableQuotas", null);
      setFundInfoMessage("");
      queryClient.invalidateQueries({
        queryKey: ['getFondoExtraInfo']
      })
    }
    if (!investmentDate) {
      setValue("quotas", 0);
      setValue("investedQuotas", null);
      setValue("quotaValue", "");
      setValue("operationType", null);
      setValue("availableQuotas", null);
      setFundInfoMessage("");
      queryClient.invalidateQueries({
        queryKey: ['getQuotaExtraInfo']
      });
    }
    trigger("quotaValue");
    trigger("quotas");
  }, [investmentDate, investmentFund, setValue, trigger]);

  useEffect(() => {
    if (participant && investmentFund) {
      setHasExtraInvestmentEnabled(true);
    } else {
      setHasExtraInvestmentEnabled(false);
      setValue("hasExtraInvestment", false);
      setValue("investedQuotas", null);
      setExtraInvestmentMessage("");
      queryClient.invalidateQueries({
        queryKey: ['getQuotaByParticipeAndFund']
      });
    }
  }, [participant, investmentFund, setValue]);

  useEffect(() => {
    setValue("investmentDate", "")
  }, [investmentFund])

  useEffect(() => {
    if (!hasExtraInvestment) {
      setExtraInvestmentMessage("");
    }
  }, [hasExtraInvestment])

  useEffect(() => {
    if (!quotas) {
      setValue("investmentAmount", "");
      setValue("comissions", "");
      setValue("depositAmount", "");
    }
  }, [quotas, setValue]);

  useEffect(() => {
    if (paymentOrigin !== "1") {
      setValue("paymentOriginDetails", "");
    }
    trigger("paymentOriginDetails");
  }, [paymentOrigin, setValue]);

  const selectPromotorCode = (participantSelected: IGetListParticipantsResponse) => {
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

  const selectInvestmentFundCode = (investmentSelected: IGetListInvestmentFundsResponse) => {
    if (!!investmentSelected) {
      setInvestmentFundCode(investmentSelected.codigo);
    } else {
      setInvestmentFundCode("");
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
      queryClient.invalidateQueries({ queryKey: ["getListSubscriptions"] });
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
     await mutateAsync(body);
  };

  const isFetching = isFetchingParticipants || isFetchingInvesmentFundList 
    || isFetchingPaymentOrigins || isFetchingPaymentOriginsDetails || isFetchingPromotor 
    || isFetchingInfoFondo || isFetchingInfoQuota || isFetchingInvest || isFetchingInvesmentCommissions;

  return {
    control,
    placementType,
    participantsList,
    isFetchingParticipants,
    setSearchParticipant,
    selectPromotorCode,
    selectInvestmentFundCode,
    investmentFundList,
    isFetchingInvesmentFundList,
    paymentOrigins,
    isFetchingPaymentOrigins,
    paymentOriginDetails,
    isFetchingPaymentOriginsDetails,
    paymentOrigin,
    promotorData,
    isFetchingPromotor,
    infoFondo,
    isFetchingInfoFondo,
    quotasEnabled,
    errors,
    isValid: isValid && !isFetching,
    shouldDisableDate,
    isFetchingFechasBloqueadas,
    isFetchingInfoQuota,
    fundInfoMessage,
    hasExtraInvestmentEnabled,
    extraInvestmentMessage,
    isFetchingInvesmentCommissions,
    importantNoteModal: {
      ...importantNoteModal,
      closeModal: closeImportaNoteModal
    },
    handleSubmit: handleSubmit(onSubmit),
  };
}
