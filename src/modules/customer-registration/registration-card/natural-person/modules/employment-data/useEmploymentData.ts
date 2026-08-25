import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { useEmploymentDataStore } from "./store/useEmploymentDataStore";
import {
  employmentDataSchema,
  EmploymentDataSchema,
} from "./schema/employment-data.schema";
import { useEffect, useRef } from "react";
import { useAverageAnnualIncome } from "modules/customer-registration/hooks/customer-registration/useAverageAnnualIncome";
import { useEmploymentStatus } from "modules/customer-registration/hooks/customer-registration/useEmploymentStatus";
import { useProfessions } from "modules/customer-registration/hooks/customer-registration/useProfessions";
import { useOccupations } from "modules/customer-registration/hooks/customer-registration/useOccupations";
import { useEconomicActivity } from "modules/customer-registration/hooks/customer-registration/useEconomicActivity";
import { useSteps } from "modules/customer-registration/hooks/useSteps";
import { useMutation } from "@tanstack/react-query";
import { registerWorkData } from "modules/customer-registration/services/natural-person.service";
import { IWorkDataBody } from "modules/customer-registration/interface/register-work-data.interface";
import { toast } from "react-toastify";
import { useGeneralDataPersonStore } from "../holder-data/store/useGeneralDataPersonStore";
import { formatEmploymentDataAdapter } from "./adapter/format-employment-data.adapter";
import { useClientRegisterStore } from "modules/customer-registration/store/useClientRegisterStore";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { EmploymentStatusCode } from "@global/constants/enums";
import { useInitialFormReset } from "../../hooks/useInitialFormReset";
import { useCompanyStore } from "modules/customer-registration/registration-card/company-type/store/useCompanyStore";
import { useActionCardStore } from "modules/customer-registration/store/useActionCardStore";
import { useTypeAccountStore } from "modules/customer-registration/registration-card/person-type/store/useTypeAccountStore";
import { useStatementSourceFundsStore } from "../statement-source-funds/store/useStatementSourceFundsStore";
import { useAuthStore } from "@global/store/auth/useAuthStore";

export const useEmploymentData = () => {
  const initialValues = useEmploymentDataStore((state) => state.initialValues);
  const setInitialValues = useEmploymentDataStore(
    (state) => state.setInitialValues
  );
  const setIsCompleted = useEmploymentDataStore(
    (state) => state.setIsCompleted
  );
  const isCompleted = useEmploymentDataStore((state) => state.isCompleted);
  const generalData = useGeneralDataPersonStore((state) => state.initialValues);
  const clientCode = useClientRegisterStore((state) => state.clientCode);
  const setLoader = useLoaderStore((state) => state.setLoader);
  const company = useCompanyStore((state) => state.company);
  const actionCard = useActionCardStore((state) => state.actionCard);
  const typeAccount = useTypeAccountStore(
    (state) => state.initialValues.typeAccount
  );
  const initialValuesSOF = useStatementSourceFundsStore(
    (state) => state.initialValues
  );
  const setInitialValuesSOF = useStatementSourceFundsStore(
    (state) => state.setInitialValues
  );

  const { nextStep } = useSteps();

  const isFirstRender = useRef(true);

   const userName = useAuthStore((state) => state.user);
  // const skipNextReniecCall = useRef(false);

  const {
    control,
    handleSubmit,
    formState: { isValid, errors },
    watch,
    reset,
    setValue,
  } = useForm<EmploymentDataSchema>({
    mode: "all",
    resolver: yupResolver(employmentDataSchema),
    defaultValues: initialValues,
  });

  const watchEmploymentStatus = watch("employmentStatus");

  const { data: averageData, isFetching: isFetchingAverage } =
    useAverageAnnualIncome();
  const { data: employmentStatusData, isFetching: isFetchingEmploymentStatus } =
    useEmploymentStatus();
  const { data: professionsData, isFetching: isFetchingProfessionsData } =
    useProfessions();
  const { data: occupationsData, isFetching: isFetchingOccupationsData } =
    useOccupations();
  const { data: economicActivity, isFetching: isFetchingEconomicActivity } =
    useEconomicActivity();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: async (data: IWorkDataBody) => {
      setLoader(true);
      await registerWorkData(data);
      await nextStep();
    },
    onSuccess: () => {
      setIsCompleted(true);
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const onSubmit = async (data: EmploymentDataSchema) => {
    const formatData = formatEmploymentDataAdapter({
      data,
      generalData,
      clientCode,
      actionCard,
      company,
      userName,
    });
    setInitialValues(data);

    if (typeAccount === "1" && initialValuesSOF.originFunds.length > 0) {
      if (
        data.employmentStatus === EmploymentStatusCode.INDEPENDENT ||
        data.employmentStatus === EmploymentStatusCode.INDEPENDENT_WITH_BUSINESS
      ) {
        const newArray = initialValuesSOF.originFunds.filter(
          (item) => item !== "1"
        );
        setInitialValuesSOF({
          ...initialValuesSOF,
          originFunds: newArray,
        });
      } else {
        const newArray = initialValuesSOF.originFunds.filter(
          (item) => item !== "2"
        );
        setInitialValuesSOF({
          ...initialValuesSOF,
          originFunds: newArray,
        });
      }
    }

    await mutateAsync(formatData);
  };

  const resetValuesByEmploymentStatus = () => {
    if (
      watchEmploymentStatus === EmploymentStatusCode.INDEPENDENT ||
      watchEmploymentStatus === EmploymentStatusCode.INDEPENDENT_WITH_BUSINESS
    ) {
      setValue("yearsOfService", "");
      setValue("workCenterName", "");
      setValue("jobTitle", "");
      setValue("addressJob", "");
    }
  };

  useInitialFormReset({
    initialValues,
    reset,
    isCompleted,
  });

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (watchEmploymentStatus) {
      resetValuesByEmploymentStatus();
    }
  }, [watchEmploymentStatus]);

  return {
    control,
    handleSubmit: handleSubmit(onSubmit),
    jobTypeData: employmentStatusData,
    incomeOptionData: averageData,
    isValid,
    watchEmploymentStatus,
    errors,
    professionsData,
    occupationsData,
    economicActivity,
  };
};
