import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect, useState } from "react";
import { BankDataSchema, bankDataSchema } from "./schema/bank-data-schema";
import { useBankDataStore } from "./store/useBankDataStore";
import { useGetBankingData } from "modules/customer-registration/hooks/customer-registration/useGetBankingData";
import { useSteps } from "modules/customer-registration/hooks/useSteps";
import { useMutation } from "@tanstack/react-query";
import { registerBankAccount } from "modules/customer-registration/services/natural-person.service";
import {
  formatBankDataBody,
  formatDeleteBankAccountBody,
  formatGetListAccountBankData,
} from "./adapter/format-banking-data.adapter";
import { useCompanyStore } from "modules/customer-registration/registration-card/company-type/store/useCompanyStore";
import { useClientRegisterStore } from "modules/customer-registration/store/useClientRegisterStore";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { useTypePersonStore } from "modules/customer-registration/registration-card/person-type/store/useTypePersonStore";
import {
  getAccountsBank,
  registerJuridicalBankingData,
  removeBankAccountNatural,
} from "modules/customer-registration/services/jurical-person.service";
import { foundAccountBank, getValidacionCuentaBancaria } from "modules/customer-registration/services/customer-registration.service";
import { formatGetAccountBankData } from "modules/customer-registration/adapter/customer-registration.adapter";
import { IBankAccountBody } from "modules/customer-registration/interface/register-bank-account.interface";
import { IRegisterJuridicalBankingDataBody } from "modules/customer-registration/interface/register-juridical-banking-data.interface";
import { useActionCardStore } from "modules/customer-registration/store/useActionCardStore";
import { useGeneralDataPersonStore } from "../holder-data/store/useGeneralDataPersonStore";
import { usePercentageParticipationStore } from "modules/customer-registration/registration-card/percentege-participation/store/usePercentageParticipation";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { parse } from "path";

export const useBankingData = () => {
  const initialValues = useBankDataStore((state) => state.initialValues);
  const setInitialValues = useBankDataStore((state) => state.setInitialValues);
  const setIsCompleted = useBankDataStore((state) => state.setIsCompleted);

  const company = useCompanyStore((state) => state.company);
  const customerCode = useClientRegisterStore((state) => state.clientCode);
  
  const typePerson = useTypePersonStore(
    (state) => state.initialValues.typePerson
  );
  const peronalData = useGeneralDataPersonStore((state) => state.initialValues);
  const pooledCustomer = usePercentageParticipationStore(
    (state) => state.initialValues
  );
  const actionCard = useActionCardStore((state) => state.actionCard);
  const setLoader = useLoaderStore((state) => state.setLoader);

  const { nextStep } = useSteps();

  const [bankData, setBankData] = useState<BankDataSchema[]>([]);
  const [requiresCCI, setRequiresCCI] = useState<boolean>(true);

  const userName = useAuthStore((state) => state.user);

  const {
    control,
    handleSubmit,
    formState: { isValid, errors },
    reset,
    watch,
    setValue,
  } = useForm<BankDataSchema>({
    mode: "all",
    defaultValues: {
      cci: "",
      money: "",
      typeAcount: "",
      numberAccount: "",
      financialEntity: "",
      name: "",
    },
    resolver: yupResolver(bankDataSchema),
  });

  const watchNumberAccount = watch("numberAccount");
  const watchCCI = watch("cci");

  const { currenciesData, typeAccountData, financialEntitiesData } =
    useGetBankingData();

  const { mutateAsync: onGetListBankData } = useMutation({
    mutationKey: ["get-banking-data"],
    mutationFn: async () => {
      if (!customerCode) return [];
      setLoader(true);
      const response = await getAccountsBank(customerCode);
      const data = formatGetListAccountBankData(response.data);
      return data;
    },
    onSuccess: (data) => {
      setBankData(data);
    },
    onError: (error) => {
      toast.error(error.message ?? "Error al obtener los datos bancarios");
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const { mutateAsync: onFoundAccountBank } = useMutation({
    mutationKey: ["bank-data-cci", { watchCCI }],
    mutationFn: async () => {
      setLoader(true);
      const codcli=parseInt(customerCode);
      console.log(codcli);
      
      const response = await foundAccountBank(watchCCI,codcli);
      const data = formatGetAccountBankData(response.data);
      return data;
    },
    onSuccess: (data) => {
      const currency = currenciesData.find((item) =>
        item.value.startsWith(data.currency)
      );
      const typeAccount = data.typeAccount
        ? typeAccountData.find((item) =>
            item.value.startsWith(data.typeAccount)
          )
        : { value: "" };
      const financialEntity = financialEntitiesData.find((item) =>
        item.value.startsWith(data.financialEntity)
      );

      setValue("financialEntity", financialEntity?.value, {
        shouldValidate: true,
      });
      setValue("money", currency?.value, {
        shouldValidate: true,
      });
      setValue("typeAcount", typeAccount?.value, {
        shouldValidate: true,
      });
      setValue("numberAccount", data.numberAccount, {
        shouldValidate: true,
      });
      setValue("name", data.name, {
        shouldValidate: true,
      });
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const { mutateAsync } = useMutation({
    mutationKey: ["bank-data"],
    mutationFn: async (data: BankDataSchema) => {
      setLoader(true);
      const bankData = formatBankDataBody({
        data,
        companyCode: company,
        customerCode,
        typePerson,
        actionCard,
        documentNumber: pooledCustomer?.customer
          ? pooledCustomer?.customerParticipants[0]?.documentNumber
          : peronalData.docNumber,
        documentType: pooledCustomer?.customer
          ? pooledCustomer?.customerParticipants[0]?.documentType
          : peronalData.docType,
        userName : userName,
      });

      return typePerson === "2"
        ? await registerJuridicalBankingData(
            bankData as IRegisterJuridicalBankingDataBody
          )
        : await registerBankAccount(bankData as IBankAccountBody);
    },
    onSuccess: (res, data) => {
      toast.success(res.message ?? "Cuenta bancaria registrada correctamente");
      const newData = { ...data };
      setBankData((prev) => [...prev, newData]);
      reset();
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const { mutateAsync: onDeleteAccount } = useMutation({
    mutationKey: ["delete-bank-data"],
    mutationFn: async (data: BankDataSchema) => {
      setLoader(true);
      const bankData = formatDeleteBankAccountBody({
        data,
        customerCode,
        company,
        numeroDocumento: pooledCustomer?.customer
          ? pooledCustomer?.customerParticipants[0]?.documentNumber
          : peronalData.docNumber,
        tipoDocumento: pooledCustomer?.customer
          ? pooledCustomer?.customerParticipants[0]?.documentType
          : peronalData.docType,
          userName : userName
      });
      return await removeBankAccountNatural(bankData);
    },
    onSuccess: (res, data) => {
      toast.success(res.message ?? "Cuenta bancaria eliminada correctamente");
      const newData = bankData.filter(
        (account) => account.numberAccount !== data.numberAccount
      );
      setBankData(newData);
    },
    onError: (error) => {
      toast.error(error.message ?? "Error al eliminar la cuenta bancaria");
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const isExistingBankData = (data: BankDataSchema) => {
    const dataBank = bankData.map((item) => ({
      financialEntity: item.financialEntity,
      money: item.money,
      numberAccount: item.numberAccount,
      cci: item.cci,
    }));
    const dataForm = {
      financialEntity: data.financialEntity,
      money: data.money,
      numberAccount: data.numberAccount,
      cci: data.cci,
    };
    return dataBank.some(
      (item) => item.money === dataForm.money
    );
  };

  const onSubmit = (data: BankDataSchema) => {
    if (isExistingBankData(data)) {
      toast.error("Solo se permite una cuenta por moneda");
      return;
    }
    mutateAsync(data);
  };

  const sendBankData = () => {
    setInitialValues(bankData);
    setIsCompleted(true);
    nextStep();
  };

  const onDeleteBankData = (data: BankDataSchema) => {
    onDeleteAccount(data);
  };

  useEffect(() => {
    onGetListBankData();
    if (company) {
      getValidacionCuentaBancaria(company)
        .then((res) => setRequiresCCI(res.data === "S"))
        .catch(() => setRequiresCCI(true));
    }
  }, []);

  return {
    control,
    handleSubmit: handleSubmit(onSubmit),
    financialEntitiesData,
    currenciesData,
    typeAccountData,
    isValid,
    bankData,
    sendBankData,
    errors,
    watchNumberAccount,
    onDeleteBankData,
    onFoundAccountBank,
    company,
    requiresCCI,
  };
};
