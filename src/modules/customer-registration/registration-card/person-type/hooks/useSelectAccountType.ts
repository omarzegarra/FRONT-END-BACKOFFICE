import { useForm, useWatch } from "react-hook-form";
import { useTypeAccountStore } from "../store/useTypeAccountStore";
import { yupResolver } from "@hookform/resolvers/yup";
import { useTypePersonStore } from "../store/useTypePersonStore";
import { useQuery } from "@tanstack/react-query";
import { getTypesNaturalSocity } from "modules/customer-registration/services/natural-person.service";
import { formatNaturalSocity } from "modules/customer-registration/adapter/customer-registration.adapter";
import { usePercentageParticipationStore } from "../../percentege-participation/store/usePercentageParticipation";
import { useCoriliLinkageAccountStore } from "../store/useCoriliLinkageAccount";
import { BASE_INTRANET } from "@global/constants/enums";
import { useRouter } from "next/navigation";
import { useInitialFormReset } from "../../natural-person/hooks/useInitialFormReset";
import {
  formTypeAccountSchema,
  FormTypeAccountSchema,
} from "../schema/formTypeAccountSchema";
import { useCompanyStore } from "../../company-type/store/useCompanyStore";

export const useSelectAccountType = () => {
  const setIsCompleted = useTypeAccountStore((state) => state.setIsCompleted);
  const isCompleted = useTypeAccountStore((state) => state.isCompleted);
  const initialValues = useTypeAccountStore((state) => state.initialValues);
  const setInitialValues = useTypeAccountStore(
    (state) => state.setInitialValues
  );
  const company = useCompanyStore((state) => state.company);
  const resetPercentageCustomers = usePercentageParticipationStore(
    (state) => state.reset
  );

  const initialValuesCorilLinkage = useCoriliLinkageAccountStore(
    (state) => state.initialValues
  );

  const setInitialCorilLinkage = useCoriliLinkageAccountStore(
    (state) => state.setInitialValues
  );

  const setIsCompletedCorilLinkage = useCoriliLinkageAccountStore(
    (state) => state.setIsCompleted
  );

  const router = useRouter();

  const resetPooledCustomers = usePercentageParticipationStore(
    (state) => state.reset
  );

  const typePersonValue = useTypePersonStore((state) => state.initialValues);

  const formAccountType = useForm<FormTypeAccountSchema>({
    defaultValues: {
      ...initialValues,
      ...initialValuesCorilLinkage,
    },
    resolver: yupResolver(formTypeAccountSchema),
    context: {
      company,
    },
    mode: "all",
  });

  const { data: dataNaturalSocity = [], isFetching: isFetchingNaturalSocity } =
    useQuery({
      queryKey: ["types-natural-socity"],
      queryFn: async () => {
        const response = await getTypesNaturalSocity();
        const data = formatNaturalSocity(response.data);
        return data;
      },
    });

  const watchTypeOption = useWatch({
    control: formAccountType.control,
    name: "typeOption",
  })
  const watchTypeAccount = useWatch({
    control: formAccountType.control,
    name: "typeAccount",
  })

  const onSubmit = (data: FormTypeAccountSchema) => {
    const { typeAccount, typeOption, ...rest } = data;

    if (typeAccount === "1") {
      resetPercentageCustomers();
    }
    setInitialValues({
      typeAccount,
      typeOption,
    });
    setInitialCorilLinkage({
      ...rest,
    });
    setIsCompleted(true);
    setIsCompletedCorilLinkage(true);

    if (typeAccount === "1") {
      resetPooledCustomers();
      router.push(
        `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/registro-persona/datos-titular/datos-generales/`
      );
    } else {
      router.push(
        `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/tipo-persona/porcentaje-participacion/`
      );
    }
  };

  useInitialFormReset({
    initialValues: {
      ...initialValues,
      ...initialValuesCorilLinkage,
    },
    reset: formAccountType.reset,
    isCompleted,
  });

  return {
    control: formAccountType.control,
    isValid: formAccountType.formState.isValid,
    handleSubmit: formAccountType.handleSubmit,
    onSubmit,
    setValue: formAccountType.setValue,
    watchTypeOption,
    typePersonValue,
    dataNaturalSocity,
    isFetchingNaturalSocity,
    formAccountType,
    watchTypeAccount,
    company,
  };
};
