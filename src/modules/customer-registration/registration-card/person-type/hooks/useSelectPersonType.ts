import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useTypePersonStore } from "../store/useTypePersonStore";
import { useQuery } from "@tanstack/react-query";
import { getCustomerRegisterType } from "modules/customer-registration/services/customer-registration.service";
import { selectCatalogFormatDataCustomer } from "modules/customer-registration/adapter/customer-registration.adapter";
import { useCoriliLinkageAccountStore } from "../store/useCoriliLinkageAccount";
import { useEffect, useRef } from "react";
import { useCompanyStore } from "../../company-type/store/useCompanyStore";
import { useRouter } from "next/navigation";
import { BASE_INTRANET, CompanyType } from "@global/constants/enums";
import { useInitialFormReset } from "../../natural-person/hooks/useInitialFormReset";
import { formTypePersonSchema, FormTypePersonSchema } from "../schema/formTypePersonSchema";

export const useSelectPersonType = () => {
  const initialValues = useTypePersonStore((state) => state.initialValues);
  const setPersonType = useTypePersonStore((state) => state.setInitialState);
  const setIsCompleted = useTypePersonStore((state) => state.setIsCompleted);
  const isCompleted = useTypePersonStore((state) => state.isCompleted);

  const router = useRouter();

  const initialValuesCorilLinkage = useCoriliLinkageAccountStore(
    (state) => state.initialValues
  );
  const setInitialCorilLinkage = useCoriliLinkageAccountStore(
    (state) => state.setInitialValues
  );

  const setIsCompletedCorilLinkage = useCoriliLinkageAccountStore(
    (state) => state.setIsCompleted
  );

  const company = useCompanyStore((state) => state.company);

  const isFirstRender = useRef(true);

  const formSelectPersonType = useForm<FormTypePersonSchema>({
    defaultValues: {
      ...initialValues,
      ...initialValuesCorilLinkage,
    },
    resolver: yupResolver(formTypePersonSchema),
    context: {
      company
    },
    mode: "all",
  });

  const { data: dataPersonType = [], isFetching: isFetchingPersonType } =
    useQuery({
      queryKey: ["typePerson"],
      queryFn: async () => {
        const data = await getCustomerRegisterType();
        const dataFormat = selectCatalogFormatDataCustomer(data.data);
        return dataFormat;
      },
    });

  const onSubmit = (data: FormTypePersonSchema, nextStep: () => void) => {
    setPersonType({
      typePerson: data.typePerson,
    });
    setIsCompleted(true);

    if (data.typePerson === "2") {
      setInitialCorilLinkage({
        vinculationCoril: data.vinculationCoril,
        hasVinculationCoril: data.hasVinculationCoril,
        policyTerms: data.policyTerms,
        policyProtection: data.policyProtection,
        addons: data.addons,
        officer: data.officer,
      });

      if (company === CompanyType.ST) {
        router.push(
          `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/tipo-cliente/`
        );
      } else{
        router.push(
          `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/registro-persona/datos-generales-juridica/`
        );
      }

      setIsCompletedCorilLinkage(true);
    } else {
      nextStep();
    }
  };

  const watchTypePerson = formSelectPersonType.watch("typePerson");

  useInitialFormReset({
    initialValues: {
      ...initialValues,
      ...initialValuesCorilLinkage,
    },
    reset:formSelectPersonType.reset,
    isCompleted,
  });

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (watchTypePerson === "2") {
      formSelectPersonType.setValue("hasVinculationCoril", false, {
        shouldValidate: true,
      });
      formSelectPersonType.setValue("vinculationCoril", "", {
        shouldValidate: true,
      });
      formSelectPersonType.setValue("policyTerms", false, {
        shouldValidate: true,
      });
      formSelectPersonType.setValue("policyProtection", false, {
        shouldValidate: true,
      });
      formSelectPersonType.setValue("addons", false, {
        shouldValidate: true,
      });
    }
  }, [watchTypePerson]);

  return {
    control: formSelectPersonType.control,
    handleSubmit: formSelectPersonType.handleSubmit,
    onSubmit,
    isValid: formSelectPersonType.formState.isValid,
    dataPersonType,
    isFetchingPersonType,
    formSelectPersonType,
    watchTypePerson,
    company,
  };
};
