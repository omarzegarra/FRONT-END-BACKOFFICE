import { useEffect, useState } from "react";
import { filterSubscriptionFundSchema, FilterSubscriptionSchema } from "../../../schema/subscription-request.schema";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useGetListInvestmentFunds } from "../../../hooks/useGetListInvestmentFunds";
import { useGetListStatus } from "../../../hooks/useGetListStatus";
import { INITIAL_VALUES_URL, useFilterParamsSubscriptionFund } from "../../../store/useFilterParamsSubscriptionFund";
import { formatSchemaToFilterBody } from "../../../adapter/subscription-request";
import { useGetListParticipants } from "modules/public-funds/hooks/useGetListParticipants";
import { useRouter, useSearchParams } from "next/navigation";
import { DEFAULT_VALUES_FILTER_SUBSCRIPTION, getToday } from "modules/public-funds/const";
import { useSubscriptionContext } from "../../../provider/SubscriptionFundProvider";
import { getRouteFromPerfil } from "modules/public-funds/utils";
import { Perfiles } from "modules/public-funds/interfaces/public-funds.interface";


export const useFilterRegisterRequest = () => {
  const { perfil, placementType } = useSubscriptionContext();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [search, setSearch] = useState("");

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

  const queryInvestmentDate = searchParams.get("investmentDate");
  const investmentDate = queryInvestmentDate === null
    ? perfil === Perfiles.TESORERIA ? "" : DEFAULT_VALUES_FILTER_SUBSCRIPTION.investmentDate
    : queryInvestmentDate;

  const { control, handleSubmit, reset, setValue } = useForm<FilterSubscriptionSchema>({
    defaultValues: {
      ...DEFAULT_VALUES_FILTER_SUBSCRIPTION,
      investmentDate,
      investmentFund,
      participant,
      status,
      registerDate,
      placementType
    },
    mode: "all",
    resolver: yupResolver(filterSubscriptionFundSchema),
  });

  const { participantsList, isFetchingParticipants } = useGetListParticipants(search);
  const { investmentFundList, isFetchingInvesmentFundList } = useGetListInvestmentFunds();
  const { statusList } = useGetListStatus();

  const setBodyRequest = useFilterParamsSubscriptionFund((state) => state.setBodyRequest);
  const setUrlParams = useFilterParamsSubscriptionFund((state) => state.setUrlParams);

  const handleResetForm = () => {
    useFilterParamsSubscriptionFund.getState().resetState();
    reset({
      ...DEFAULT_VALUES_FILTER_SUBSCRIPTION,
      investmentDate,
      investmentFund,
      participant,
      status,
      registerDate,
      placementType
    });
  }

  useEffect(() => {
    setValue("placementType", placementType);
  }, [placementType])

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
