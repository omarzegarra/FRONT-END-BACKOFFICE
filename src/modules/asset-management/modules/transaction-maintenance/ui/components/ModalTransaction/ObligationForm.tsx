import { TrashIcon } from "@global/icons";
import { ISelectOptionGlobal } from "@global/interface/select.interface";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import React, { useEffect, useRef, useMemo, useState  } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import { useGetSubCategoriesDebeHaber } from "../../../hook/useGetSubCategoriesDebeHaber";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { useGetAllCuentas } from "../../../hook/useGetAllCuentas";
import { useQuery } from "@tanstack/react-query";
import { searchAccountCategories } from "../../../services/transaction.service";

export interface Props {
  index: number;
  removeObligation: (index: number) => void;
  isFetchingAccounts: boolean;
  debeCategories: ISelectOptionGlobal[];
  formInitialized?: boolean;
}

export const ObligationForm = ({
  index,
  isFetchingAccounts,
  removeObligation,
  debeCategories,
}: Props) => {
  const { control, setValue, getValues } = useFormContext();

  const watchHighOrLow = String(useWatch({ control, name: "highOrLow" }) ?? "");
  const watchObligationValue = String(
    useWatch({ control, name: `obligation.${index}.value` }) ?? ""
  );
  const watchObligationOption = String(
    useWatch({ control, name: `obligation.${index}.option` }) ?? ""
  );

  const [searchAccount, setSearchAccount] = useState("");
  const [previousValue, setPreviousValue] = useState("");
  const didInitFromOptionRef = useRef(false);

  const { dataSearchCategories = [], isFetchingSearch } = useGetAllCuentas(
    watchHighOrLow,
    searchAccount
  );

  const { data: initialAccountData = [] } = useQuery({
    queryKey: ["initial-account", watchObligationValue],
    queryFn: async () => {
      if (!watchObligationValue || watchObligationValue.length < 2) return [];
      const response = await searchAccountCategories(watchObligationValue);
      return response.data || [];
    },
    enabled:
      !!watchObligationValue &&
      watchObligationValue.length >= 2 &&
      dataSearchCategories.length === 0,
    staleTime: 60000,
  });

  const allCategories = useMemo(() => {
    if (dataSearchCategories.length > 0) return dataSearchCategories;
    if (initialAccountData.length > 0) return initialAccountData;
    return [];
  }, [dataSearchCategories, initialAccountData]);

  const optionsSearch = useMemo(
    () =>
      allCategories.map((item: any) => ({
        value: `${item.categoryCode?.charAt(0) ?? ""}${item.categoryCode?.charAt(1) ?? ""}${item.categoryCode?.substring(2, 4) ?? ""}`,
        label: `${item.categoryCode} - ${item.categoryName}`,
        data: {
          rubro: item.categoryCode?.charAt(0) ?? "",
          cuenta: item.categoryCode?.charAt(1) ?? "",
          scta: item.categoryCode?.substring(2, 4) ?? "",
          categoryCode: item.categoryCode ?? "",
          categoryName: item.categoryName ?? "",
        },
      })),
    [allCategories]
  );

  useEffect(() => {
    
    if (!watchObligationOption || optionsSearch.length === 0) return;

    const raw = String(watchObligationOption).trim();
    const baseAccount = raw.substring(0, 4); 

    const match = optionsSearch.find((opt) => opt.value === baseAccount);

    if (!match) {
      setSearchAccount(baseAccount);
    } else {
      const currentValue = getValues(`obligation.${index}.value`);
      if (currentValue !== baseAccount) {
        setValue(`obligation.${index}.value`, baseAccount, {
          shouldValidate: false,
          shouldDirty: false,
        });
      }
    }
  }, [
    watchObligationOption,
    optionsSearch,
    index,
    getValues,
    setValue,
    setSearchAccount,
  ]);

  const currentScta = watchObligationOption?.substring(0, 4) || (watchObligationValue?.substring(0, 4) ?? "");

  const rubro = currentScta.charAt(0);
  const cuenta = currentScta.charAt(1);
  const scta = currentScta.substring(2, 4);

  const shouldFetchSubcats = !!rubro && !!cuenta && !!scta && !!watchHighOrLow;

  const { dataSubCategories = [], isFetchingSubCategories } =
    useGetSubCategoriesDebeHaber(
      shouldFetchSubcats
        ? {
            type: "DEBE",
            scta,
            movementValue: watchHighOrLow || "",
            rubro,
            account: cuenta,
          }
        : { type: "DEBE", scta: "", movementValue: "", rubro: "", account: "" }
    );

  useEffect(() => {
    if (!watchObligationOption || !dataSubCategories?.length) return;

    const match = dataSubCategories.find(
      (sc: any) =>
        String(sc.value ?? sc.subcategoryCode) === String(watchObligationOption)
    );

    if (match) {
      const currentValue = getValues(`obligation.${index}.option`);
      if (currentValue !== watchObligationOption) {
        setValue(`obligation.${index}.option`, watchObligationOption, {
          shouldValidate: false,
          shouldDirty: false,
        });
      }
    }
  }, [dataSubCategories, watchObligationOption, getValues, index, setValue]);

  const subcatOptions = useMemo(
  () =>
    dataSubCategories.map((sc: any) => ({
      value: String(sc.subcategoryCode ?? sc.value ?? ""),
      label: String(sc.subcategoryCode ?? sc.value ?? ""), 
    })),
  [dataSubCategories]
);

  return (
    <>
      <div className="grid grid-cols-2 gap-2 w-full">
        <CustomSearchInput
          name={`obligation.${index}.value`}
          control={control}
          width="100%"
          options={optionsSearch}
          onSearch={setSearchAccount}
          loading={isFetchingSearch}
          placeholder="Digite código o nombre"
        />

        <CustomSelectForms
          name={`obligation.${index}.option`}
          control={control}
          label=""
          options={subcatOptions}
          isLoading={isFetchingSubCategories}
          disabled={!watchObligationValue}
          width="100%"
        />
      </div>

      <button
        className="flex items-center justify-center w-8 h-8 rounded-[10px] bg-[#FDE6E6] flex-[0_0_32px]"
        type="button"
        onClick={() => {
          const currentObligations = getValues("obligation") || [];
          if (currentObligations.length > 1) {
            removeObligation(index);
          } else {
            setValue(`obligation.0.value`, "", {
              shouldDirty: true,
              shouldValidate: false,
            });
            setValue(`obligation.0.option`, "", {
              shouldDirty: true,
              shouldValidate: false,
            });
          }
        }}
      >
        <TrashIcon className="text-base text-red-100" />
      </button>
    </>
  );
};