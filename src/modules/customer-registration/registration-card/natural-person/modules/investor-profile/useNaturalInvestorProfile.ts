import { useForm } from "react-hook-form";
import {
  naturalInvestorProfileSchema,
  NaturalInvestorProfileSchema,
} from "./schema/natural-investor-profile.schema";
import { useNaturalInvestorProfileStore } from "./store/useNaturalInvestorProfileStore";
import { yupResolver } from "@hookform/resolvers/yup";
import { useQuestionOptionsInvestorProfile } from "modules/customer-registration/hooks/customer-registration/useQuestionOptionsInvestorProfile";
import { useClientRegisterStore } from "modules/customer-registration/store/useClientRegisterStore";
import { useCompanyStore } from "modules/customer-registration/registration-card/company-type/store/useCompanyStore";
import { formatInvestorNaturalProfileAdapter } from "./adapter/naturalInvestorProfile.adapter";
import { useMutation } from "@tanstack/react-query";
import { IInvestorNaturalProfileBody } from "modules/customer-registration/interface/investor-profile-data.interface";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { registerInvestorNaturalProfileData } from "modules/customer-registration/services/natural-person.service";
import { toast } from "react-toastify";
import { useSteps } from "modules/customer-registration/hooks/useSteps";
import { useInitialFormReset } from "../../hooks/useInitialFormReset";
import { useGeneralDataPersonStore } from "../holder-data/store/useGeneralDataPersonStore";
import { usePercentageParticipationStore } from "modules/customer-registration/registration-card/percentege-participation/store/usePercentageParticipation";
import { useActionCardStore } from "modules/customer-registration/store/useActionCardStore";
import { useAuthStore } from "@global/store/auth/useAuthStore";

export const useNaturalInvestorProfile = () => {
  const initialValues = useNaturalInvestorProfileStore(
    (state) => state.initialValues
  );
  const setInitialValues = useNaturalInvestorProfileStore(
    (state) => state.setInitialValues
  );
  const setIsCompleted = useNaturalInvestorProfileStore(
    (state) => state.setIsCompleted
  );
  const isCompleted = useNaturalInvestorProfileStore(
    (state) => state.isCompleted
  );
  const peronalData = useGeneralDataPersonStore((state) => state.initialValues);
  const pooledCustomer = usePercentageParticipationStore(
    (state) => state.initialValues
  );
  const actionCard = useActionCardStore((state) => state.actionCard);
  const clientCode = useClientRegisterStore((state) => state.clientCode);
  const company = useCompanyStore((state) => state.company);
  const setLoader = useLoaderStore((state) => state.setLoader);
  const userName = useAuthStore((state) => state.user);
  
  const { nextStep } = useSteps();

  const {
    control,
    formState: { errors, isValid },
    handleSubmit,
    reset,
  } = useForm<NaturalInvestorProfileSchema>({
    defaultValues: initialValues,
    mode: "all",
    resolver: yupResolver(naturalInvestorProfileSchema),
  });

  const { mutateAsync } = useMutation({
    mutationKey: ["register-investor-profile-data"],
    mutationFn: async (data: NaturalInvestorProfileSchema) => {
      setLoader(true);
      const formatData = formatInvestorNaturalProfileAdapter({
        userName: userName,
        clientCode,
        company,
        actionCard,
        documentNumber:
          +pooledCustomer.quantity > 1
            ? pooledCustomer?.customerParticipants[0]?.documentNumber
            : peronalData.docNumber,
        documentType:
          +pooledCustomer.quantity > 1
            ? pooledCustomer?.customerParticipants[0]?.documentType
            : peronalData.docType,
        ...data,
      });
      return await registerInvestorNaturalProfileData(formatData);
    },
    onSuccess: (_, data) => {
      setIsCompleted(true);
      setInitialValues(data);
      nextStep();
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const { dataInvestoProfile, isFetchingInvestorProfile } =
    useQuestionOptionsInvestorProfile("1");

  const onSubmit = (data: NaturalInvestorProfileSchema) => {
    mutateAsync(data);
  };

  useInitialFormReset({
    initialValues,
    reset,
    isCompleted,
  });

  return {
    dataInvestoProfile,
    isFetchingInvestorProfile,
    onSubmit,
    control,
    errors,
    isValid,
    handleSubmit,
  };
};
