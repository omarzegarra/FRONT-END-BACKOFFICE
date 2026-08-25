import { useForm } from "react-hook-form";
import {
  buildInvestmentSchema,
  InvestmentDataSchema,
} from "../schema/investment-data.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useGetListFunds } from "./useGetListFunds";
import {
  buildDefaultValues,
  buildFields,
} from "../helpers/origin-funds.helper";
import { useEffect, useMemo, useState } from "react";
import { useCompanyStore } from "modules/customer-registration/registration-card/company-type/store/useCompanyStore";
import { useGetListOperationTypes } from "./useGetListOperationTypes";
import { buildInvestmentPayload } from "../adapter/origin-funds-data.adapter";
import { useClientRegisterStore } from "modules/customer-registration/store/useClientRegisterStore";
import { useMutation, useQuery } from "@tanstack/react-query";
import { registerOriginFunds, validateMultiCompany, IMultiCompanyOption } from "modules/customer-registration/services/jurical-person.service";
import { getValidacionCuentaBancaria } from "modules/customer-registration/services/customer-registration.service";
import { toast } from "react-toastify";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { IRegisterOriginFunds } from "modules/customer-registration/interface/register-origin-funds.interface";
import { useSteps } from "modules/customer-registration/hooks/useSteps";
import { useModal } from "@global/hooks/useModal";
import { useMultiCompanyStore } from "../store/useMultiCompanyStore";
import { useInvestmentDataStore } from "../store/useInvestmentDataStore";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useGeneralDataJuridicalStore } from "../../general-data-juridical/store/useGeneralDataJuridicalStore";
import { buildInvestmentDefaultValues } from "../adapter/origin-funds-data.adapter";
import { CompanyType } from "@global/constants/enums";

export const useInvestmentDataJuridical = () => {
  const { data: dataOriginFunds } = useGetListFunds();
  const { data: dataOperationTypes } = useGetListOperationTypes();

  const setValueInvest = useInvestmentDataStore((state) => state.setValues);
  const setCompleted = useInvestmentDataStore((state) => state.setCompleted);
  const initialValues = useInvestmentDataStore((state) => state.initialValues);

  const company = useCompanyStore((state) => state.company);
  const customerCode = useClientRegisterStore((state) => state.clientCode);
  const userName = useAuthStore((state) => state.user);
  const generalData = useGeneralDataJuridicalStore(
    (state) => state.initialValues,
  );

  const setLoader = useLoaderStore((state) => state.setLoader);

  const [hasAdvanced, setHasAdvanced] = useState(false);
  const [requiresBankAccount, setRequiresBankAccount] = useState(true);

  useEffect(() => {
    if (!company) return;
    getValidacionCuentaBancaria(company)
      .then((res) => setRequiresBankAccount(res.data === "S"))
      .catch(() => setRequiresBankAccount(true));
  }, [company]);
  const setMultipleCompany = useMultiCompanyStore((state) => state.setValues);
  const hasMultiCompany = useMultiCompanyStore(
    (state) => state.hasMultiCompany,
  );

  const modalMultiCompany = useModal();

  const fieldsFunds = useMemo(
    () => buildFields(dataOriginFunds, company),
    [dataOriginFunds, company],
  );

  const schema = useMemo(
    () => buildInvestmentSchema(fieldsFunds, company, requiresBankAccount),
    [fieldsFunds, company, requiresBankAccount],
  );

  const codCavali = (initialValues as any)?.codCavali ?? "0";
  const hasCavali = !!codCavali && codCavali !== "0";

  const rutDefault = company === CompanyType.SAB ? "1" : "0";

  const defaultValues = useMemo(() => {
    const baseDefaultValues = buildDefaultValues(fieldsFunds);

    const merged =
      Object.keys(initialValues || {}).length === 0
        ? baseDefaultValues
        : {
            ...baseDefaultValues,
            ...buildInvestmentDefaultValues(initialValues, fieldsFunds, company),
          };

    if (company !== CompanyType.SAF || hasCavali) {
      merged.confirmationRut = rutDefault;
    } else if (!merged.confirmationRut) {
      merged.confirmationRut = "0";
    }

    // Para SAB: si no se recuperó ninguna operación, marcar todas por defecto;
    // caso contrario, respetar solo las recuperadas (igual que en multiempresa).
    if (company === CompanyType.SAB) {
      const currentOperations = Array.isArray((merged as any).operations)
        ? (merged as any).operations
        : [];

      if (currentOperations.length === 0) {
        (merged as any).operations = (dataOperationTypes ?? []).map(
          (operation: any) => operation.value,
        );
      }
    }

    // Preservar codCavali para que no se pierda cuando el store se sincroniza
    (merged as any).codCavali = codCavali;

    return merged;
  }, [
    fieldsFunds,
    initialValues,
    company,
    rutDefault,
    hasCavali,
    codCavali,
    dataOperationTypes,
  ]);

  const form = useForm<InvestmentDataSchema>({
    mode: "onChange",
    resolver: yupResolver(schema),
    defaultValues,
  });

  useEffect(() => {
    form.reset(defaultValues);
  }, [defaultValues, form]);

  useEffect(() => {
    form.trigger("bankDataArr");
  }, [requiresBankAccount]);

  useEffect(() => {
    if (
      fieldsFunds.length === 0 ||
      Object.keys(initialValues || {}).length === 0
    ) {
      return;
    }

    const shouldSyncStore = fieldsFunds.some((field) => {
      return initialValues?.[field.name] !== defaultValues?.[field.name];
    });

    if (shouldSyncStore) {
      setValueInvest(defaultValues);
    }
  }, [defaultValues, fieldsFunds, initialValues, setValueInvest]);

  const watchOthers = form.watch("otros");
  const { nextStep } = useSteps();

  const { mutateAsync } = useMutation({
    mutationFn: async (data: IRegisterOriginFunds) => {
      setLoader(true);
      return registerOriginFunds(data);
    },
    onSuccess: (data) => {
      toast.success(data.message);
      setCompleted(true);
      nextStep();
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const { data: availableCompanies } = useQuery<IMultiCompanyOption[]>({
    queryKey: ["validateMultiCompany", { customerCode, company }],
    queryFn: async () => {
      const res = await validateMultiCompany(customerCode, company);
      return res.data ?? [];
    },
    enabled: !!customerCode && !!company,
  });

  const handleAddOtherCompany = async (selectedCompanyCode: number) => {
    const data = form.getValues();
    setValueInvest(data);
    setMultipleCompany({ hasMultiCompany: "1" });

    const payload = buildInvestmentPayload({
      data,
      company,
      fieldsFunds,
      customerCode,
      operationsApi: dataOperationTypes,
      documentNumber: generalData.documentNumber,
      documentType: generalData.documentType,
      userName,
    });

    await mutateAsync(payload);
  };

  useEffect(() => {
    if (hasMultiCompany === "1" && hasAdvanced) {
      setLoader(false);
      nextStep();
    }
  }, [hasMultiCompany, hasAdvanced]);

  const onSubmit = async (data: InvestmentDataSchema) => {
    setMultipleCompany({ hasMultiCompany: "0" });
    setValueInvest(data);

    const payload = buildInvestmentPayload({
      data,
      company,
      fieldsFunds,
      customerCode,
      operationsApi: dataOperationTypes,
      documentNumber: generalData.documentNumber,
      documentType: generalData.documentType,
      userName,
    });

    await mutateAsync(payload);
    modalMultiCompany.closeModal();
  };

  return {
    form,
    handleSubmit: form.handleSubmit(onSubmit),
    watchOthers,
    fieldsFunds,
    company,
    dataOperationTypes,
    handleAddOtherCompany,
    modalMultiCompany,
    availableCompanies,
    hasCavali,
  };
};
