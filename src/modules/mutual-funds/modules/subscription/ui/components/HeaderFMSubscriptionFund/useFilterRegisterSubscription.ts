import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter, useSearchParams } from "next/navigation";
import { useFMSubscriptionContext } from "../../../provider/FMSubscriptionFundProvider";
import { filterSubscriptionFundSchema, FilterSubscriptionSchema } from "../../../schema/subscription-request.schema";
import { useGetListStatus } from "../../../hooks/useGetListStatus";
import { useGetFMInvesmentFundList } from "modules/mutual-funds/hooks/useGetFMInvesmentFundList";
import { useGetFMParticipants } from "modules/mutual-funds/modules/calculator/hooks/useGetFMParticipants";
import { CANAL_VALUES, DEFAULT_VALUES_FILTER_SUBSCRIPTION, getToday } from "modules/mutual-funds/const";
import { formatSchemaToFilterBody } from "../../../adapter/susbscription.adapter";
import { INITIAL_VALUES_URL, useFilterParamsSubscriptionFund } from "../../../store/useFilterParamsSubscriptionFund";
import { getRouteFromPerfil } from "modules/mutual-funds/utils";
import { Perfiles } from "modules/mutual-funds/interfaces/mutual-funds.interface";
import { useAuthStore } from "@global/store/auth/useAuthStore";


export const useFilterRegisterSubscription = () => {
  const { perfil } = useFMSubscriptionContext();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [search, setSearch] = useState("");
  const { code: userCode } = useAuthStore();

  const investmentFund = searchParams.get("investmentFund") || "";
  const participant = searchParams.get("participant") || "";

  const queryStatus = searchParams.get("status");
  const tesoreriaStatus = queryStatus === null
    ? "3"
    : queryStatus;
  const preStatus = queryStatus || "";
  const status = perfil == Perfiles.TESORERIA ? tesoreriaStatus : preStatus;

  const queryRegisterDate = searchParams.get("registerDate");
  const registerDate = queryRegisterDate === null
    ? perfil !== Perfiles.TESORERIA ? "" : getToday()
    : queryRegisterDate;

  const queryCanal = searchParams.get("canal");
  const canal = (queryCanal === null || queryCanal === "")
    ? CANAL_VALUES.TODOS
    : queryCanal;

  const { control, handleSubmit, reset, watch, setValue } = useForm<FilterSubscriptionSchema>({
    defaultValues: {
      ...DEFAULT_VALUES_FILTER_SUBSCRIPTION,
      investmentFund,
      participant,
      status,
      registerDate,
      canal,
    },
    mode: "all",
    resolver: yupResolver(filterSubscriptionFundSchema),
  });

  const selectedFund = watch("investmentFund") || "";

  useEffect(() => {
    setValue("participant", "");
  }, [selectedFund, setValue]);

  const { participantsList, isFetchingParticipants } = useGetFMParticipants(selectedFund, search, true, userCode ?? '');
  const { investmentFundList, isFetchingInvesmentFundList } = useGetFMInvesmentFundList();
  const { statusList } = useGetListStatus();

  const setBodyRequest = useFilterParamsSubscriptionFund((state) => state.setBodyRequest);
  const setUrlParams = useFilterParamsSubscriptionFund((state) => state.setUrlParams);

  const handleResetForm = () => {
    useFilterParamsSubscriptionFund.getState().resetState();
    reset({
      ...DEFAULT_VALUES_FILTER_SUBSCRIPTION,
      investmentFund,
      participant,
      status,
      registerDate,
      canal: CANAL_VALUES.TODOS,
    });
  }


  const onSubmit = (data: FilterSubscriptionSchema) => {
    const formatData = formatSchemaToFilterBody(data);
    setBodyRequest(formatData);
    setUrlParams(INITIAL_VALUES_URL);
    const newSearchParams = new URLSearchParams(searchParams.toString());

    Object.entries(data).forEach(([key, value]) => {
      if (value) {
        newSearchParams.set(key, String(value));
      } else {
        newSearchParams.set(key, "");
      }
    });
    router.push(
      `${getRouteFromPerfil(perfil)}?${newSearchParams.toString()}`,
      { scroll: false }
    );
  };

  return {
    control,
    setSearch,
    participantsList,
    isFetchingInvesmentFundList,
    isFetchingParticipants,
    statusList,
    handleSubmit: handleSubmit(onSubmit),
    handleResetForm,
    investmentFundList
  };
};
