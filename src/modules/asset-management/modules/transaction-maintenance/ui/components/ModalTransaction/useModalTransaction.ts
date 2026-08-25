import { useFieldArray, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { TransactionArrayValues, transactionFormSchema, TransactionFormSchema, } from "../../../schema/transaction.schema";
import { DEFAULT_VALUES_TRANSACTION } from "../../../const";
import { useTransaction } from "../../../provider/TransactionProvider";
import { useGetTransactionById } from "../../../hook/useGetTransactionById";
import { useGetCurenciesListPatrimony } from "modules/asset-management/hooks/useGetCurenciesListPatrimony";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { registerTransaction, updateTransaction, } from "../../../services/transaction.service";
import { IRegisterTransactionRequest } from "../../../interface/transaction-interface";
import { formatSchemaToRegisterTransaction } from "../../../adapter/format-transaction.adapter";
import { toast } from "react-toastify";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useEffect, useRef } from "react";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useGetTypeMovement } from "../../../hook/useGetTypeMovement";
import { useGetNewTypePatrimonies } from "modules/asset-management/hooks/useGetNewTypePatrimonies";
import { useGetAllCuentas } from "../../../hook/useGetAllCuentas";

export const useModalTransaction = (onClose: () => void) => {
  const { transaction } = useTransaction();
  const userCode = useAuthStore((state) => state.code);

  const formMethods = useForm<TransactionFormSchema>({
    defaultValues: DEFAULT_VALUES_TRANSACTION,
    resolver: yupResolver(transactionFormSchema),
    mode: "all",
  });

  const watchCodeProperty = formMethods.watch("codeProperty");
  const watchHighOrLow = formMethods.watch("highOrLow");

  const queryClient = useQueryClient();

  const {
    append: appendObligation,
    fields: fieldsObligation,
    remove: removeObligation,
  } = useFieldArray({
    control: formMethods.control,
    name: "obligation",
  });

  const {
    append: appendCredit,
    fields: fieldsCredit,
    remove: removeCredit,
  } = useFieldArray({
    control: formMethods.control,
    name: "credit",
  });

  const addObligation = () => {
    appendObligation({
      value: "",
      option: "",
    } as TransactionArrayValues);
  };

  const addCredit = () => {
    appendCredit({
      value: "",
      option: "",
    } as TransactionArrayValues);
  };

  const setLoader = useLoaderStore((state) => state.setLoader);

  const { dataTransaction, isFetchingTransaction } = useGetTransactionById();

  const { dataMovements, isFetchingMovements } = useGetTypeMovement();

  const { isFetchingProductList, productList } = useGetNewTypePatrimonies();

  const { currenciesList, isFetchingCurrencies } = useGetCurenciesListPatrimony();

  const { dataDebe, isFetchingDebe, dataHaber, isFetchingHaber } = useGetAllCuentas(watchHighOrLow);

  const prevHighOrLowRef = useRef<string | undefined>(undefined);

  const { mutateAsync: registerTransactionMutation } = useMutation({
    mutationKey: ["actions-transaction"],
    mutationFn: (body: IRegisterTransactionRequest) => {
      setLoader(true);
      return transaction? updateTransaction(transaction.id, body): registerTransaction(body);
    },
    onSuccess: (data) => {
      toast.success(data.message);
      onClose();
      formMethods.reset(DEFAULT_VALUES_TRANSACTION);
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const onSubmit = async (data: TransactionFormSchema) => {
    const body = formatSchemaToRegisterTransaction(data, userCode);
    await registerTransactionMutation(body);
  };

  useEffect(() => {
    if (dataTransaction && productList?.length && dataMovements?.length && (dataDebe || dataHaber)) {
      const prefix = dataTransaction.codeProperty?.split(" - ")[0];
      const matched = productList.find(opt =>
        opt.label.startsWith(prefix + " -")
      );
      const highOrLowId = dataTransaction.highOrLow?.split("-")[0];
      const matchedHighOrLow = dataMovements.find(opt =>
        opt.value.startsWith(highOrLowId + "-")
      );

      const currentHighOrLow = formMethods.getValues("highOrLow");
      const initialHighOrLow = matchedHighOrLow ? matchedHighOrLow.value : undefined;

      if (!currentHighOrLow || currentHighOrLow === initialHighOrLow) {
        formMethods.reset({
          codeProperty: matched ? matched.value : undefined,
          highOrLow: initialHighOrLow,
          currency: dataTransaction.currency,
          propertyType: dataTransaction.propertyType,
          accountingAccount: dataTransaction.accountingAccount,
          obligation: (dataTransaction.obligation ?? []).map((item) => ({
            value: item.value?.toString() ?? "",
            option: item.option?.toString() ?? "",
          })),
          credit: (dataTransaction.credit ?? []).map((item) => ({
            value: item.value?.toString() ?? "",
            option: item.option?.toString() ?? "",
          })),
        });
      }
    }
  }, [dataTransaction, productList, dataMovements, formMethods, dataDebe, dataHaber]);

  useEffect(() => {
  const current = formMethods.getValues("highOrLow");

  if (prevHighOrLowRef.current === undefined) {
    prevHighOrLowRef.current = current;
    return;
  }

  if (prevHighOrLowRef.current !== current) {
    formMethods.resetField("obligation", { defaultValue: [{ value: "", option: "" }] });
    formMethods.resetField("credit",     { defaultValue: [{ value: "", option: "" }] });
  }

  prevHighOrLowRef.current = current;
}, [watchHighOrLow, formMethods]);
    

  useEffect(() => {
    if (watchCodeProperty) {
      const [_, __, ___, accountingAccount] = watchCodeProperty.split("-");
      formMethods.setValue("accountingAccount", accountingAccount, {
        shouldDirty: true,
      });
    }
  }, [watchCodeProperty, formMethods]);

  return {
    formMethods,
    handleSubmit: formMethods.handleSubmit(onSubmit),
    fieldsObligation,
    removeObligation,
    addObligation,
    addCredit,
    fieldsCredit,
    removeCredit,
    transaction,
    isFetchingProductList,
    productList,
    currenciesList,
    isFetchingCurrencies,
    isFetchingTransaction,
    dataDebe,
    isFetchingDebe,
    dataHaber,
    isFetchingHaber,
    dataMovements,
    isFetchingMovements,
    dataTransaction,
  };
};