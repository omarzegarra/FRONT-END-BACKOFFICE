import { useForm, useFormContext } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useCallback, useEffect, useRef, useState } from "react";
import { useGetBankingData } from "modules/customer-registration/hooks/customer-registration/useGetBankingData";
import { useMutation } from "@tanstack/react-query";
import { useClientRegisterStore } from "modules/customer-registration/store/useClientRegisterStore";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import {
  getAccountsBank,
  registerJuridicalBankingData,
  removeBankAccountNatural,
} from "modules/customer-registration/services/jurical-person.service";
import { foundAccountBank } from "modules/customer-registration/services/customer-registration.service";
import { formatGetAccountBankData } from "modules/customer-registration/adapter/customer-registration.adapter";
import { formatGetListAccountBankData } from "modules/customer-registration/registration-card/natural-person/modules/banking-data/adapter/format-banking-data.adapter";
import {
  formatBankDataBodyJuridical,
  formatDeleteBankAccountBodyJuridical,
} from "../adapter/format-bank-data";
import {
  bankDataSchemaJuridical,
  BankDataSchemaJuridical,
} from "../schema/bank-data.schema";
import { useModal } from "@global/hooks/useModal";
import { useCompanyStore } from "modules/customer-registration/registration-card/company-type/store/useCompanyStore";
import { useAuthStore } from "@global/store/auth/useAuthStore";

export const useBankingDataJuridical = () => {
  const customerCode = useClientRegisterStore((state) => state.clientCode);
  const company = useCompanyStore((state) => state.company);
  const userName = useAuthStore((state) => state.user);
  const setLoader = useLoaderStore((state) => state.setLoader);
  const [bankData, setBankData] = useState<BankDataSchemaJuridical[]>([]);
  const [currentBankData, setCurrentBankData] =
    useState<BankDataSchemaJuridical>();
  const bankingModal = useModal();
  const bankingDeleteModal = useModal();

  const { setValue: setValueInvestor } = useFormContext();

  const {
    control,
    handleSubmit,
    formState: { isValid, errors },
    reset,
    watch,
    setValue,
  } = useForm<BankDataSchemaJuridical>({
    mode: "all",
    defaultValues: {
      cci: "",
      money: "",
      typeAcount: "",
      numberAccount: "",
      financialEntity: "",
      name: "",
      secuentialCode: "0",
    },
    resolver: yupResolver(bankDataSchemaJuridical),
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
      bankingModal.closeModal();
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
      const codcli = parseInt(customerCode);
      const response = await foundAccountBank(watchCCI, codcli);
      const data = formatGetAccountBankData(response.data);
      return data;
    },
    onSuccess: (data) => {
      const currency = currenciesData.find((item) =>
        item.value.startsWith(data.currency),
      );
      const typeAccount = data.typeAccount
        ? typeAccountData.find((item) =>
            item.value.startsWith(data.typeAccount),
          )
        : { value: "" };
      const financialEntity = financialEntitiesData.find((item) =>
        item.value.startsWith(data.financialEntity),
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

  const lastCCIRef = useRef("");

  const handleFetchBank = useCallback(() => {
    if (watchCCI?.length === 20 && watchCCI !== lastCCIRef.current) {
      lastCCIRef.current = watchCCI;
      onFoundAccountBank();
    }
  }, [watchCCI, onFoundAccountBank]);

  useEffect(() => {
    handleFetchBank();
  }, [handleFetchBank]);

  useEffect(() => {
    setValueInvestor("bankDataArr", bankData, {
      shouldValidate: true,
      shouldDirty: true,
    });
  }, [bankData]);

  const { mutateAsync } = useMutation({
    mutationKey: ["bank-data"],
    mutationFn: async (data: BankDataSchemaJuridical) => {
      setLoader(true);
      const bankData = formatBankDataBodyJuridical({
        data,
        customerCode,
        companyCode: company,
        userName,
      });

      return await registerJuridicalBankingData(bankData);
    },
    onSuccess: (res, data) => {
      toast.success(res.message ?? "Cuenta bancaria registrada correctamente");
      const newData = { ...data };
      setBankData((prev) => [...prev, newData]);
      reset();
      lastCCIRef.current = "";
      bankingModal.closeModal();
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
    mutationFn: async (data: BankDataSchemaJuridical) => {
      setLoader(true);
      const bankData = formatDeleteBankAccountBodyJuridical({
        data,
        customerCode,
        company,
      });
      return await removeBankAccountNatural(bankData);
    },
    onSuccess: (res, data) => {
      toast.success(res.message ?? "Cuenta bancaria eliminada correctamente");
      const newData = bankData.filter(
        (account) => account.numberAccount !== data.numberAccount,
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

  const isExistingBankData = (data: BankDataSchemaJuridical) => {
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
    return dataBank.some((item) => item.money === dataForm.money);
  };

  const onSubmit = (data: BankDataSchemaJuridical) => {
    if (isExistingBankData(data)) {
      toast.error("Solo se permite una cuenta por moneda");
      return;
    }
    mutateAsync(data);
  };

  const onDeleteBankData = () => {
    onDeleteAccount(currentBankData);
    bankingDeleteModal.closeModal();
  };

  useEffect(() => {
    onGetListBankData();
  }, []);

  const bankingDeleteModalOpen = (data: BankDataSchemaJuridical) => {
    bankingDeleteModal.openModal();
    setCurrentBankData(data);
  };

  const bankingModalClose = () => {
    bankingModal.closeModal();
    reset();
    lastCCIRef.current = "";
  };

  return {
    control,
    handleSubmit: handleSubmit(onSubmit),
    financialEntitiesData,
    currenciesData,
    typeAccountData,
    isValid,
    bankData,
    errors,
    watchNumberAccount,
    onDeleteBankData,
    bankingModal: {
      ...bankingModal,
      closeModal: bankingModalClose,
    },
    bankingDeleteModal: {
      ...bankingDeleteModal,
      openModal: bankingDeleteModalOpen,
    },
  };
};
