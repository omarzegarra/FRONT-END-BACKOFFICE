import { TrashIcon } from "@global/icons";
import { ISelectOptionGlobal } from "@global/interface/select.interface";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { useFormContext, useWatch } from "react-hook-form";
import { useEffect, useMemo, useRef, useState } from "react";
import { useGetSubCategoriesDebeHaber } from "../../../hook/useGetSubCategoriesDebeHaber";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { useGetAllCuentas } from "../../../hook/useGetAllCuentas";

interface Props {
  index: number;
  removeCredit: (index: number) => void;
  isFetchingAccounts: boolean;
  haberCategories: ISelectOptionGlobal[];
  formInitialized?: boolean;
}

export const CreditForm = ({
  index,
  isFetchingAccounts,
  removeCredit,
}: Props) => {
  const { control, setValue, getValues } = useFormContext();

  const [searchAccount, setSearchAccount] = useState("");

  const watchHighOrLow = String(useWatch({ control, name: "highOrLow" }) ?? "");
  const watchCreditValue = String(
    useWatch({ control, name: `credit.${index}.value` }) ?? ""
  );
  const watchCreditOption = String(
    useWatch({ control, name: `credit.${index}.option` }) ?? ""
  );

  useEffect(() => {
    const parsed = (() => {
      const raw = watchCreditOption?.trim() || "";
      const rubro = raw.length >= 1 ? raw.charAt(0) : "";
      const cuenta = raw.length >= 2 ? raw.charAt(1) : "";
      const scta = raw.length >= 4 ? raw.substring(2, 4) : "";
      return { rubro, cuenta, scta };
    })();

    if (
      parsed.rubro &&
      parsed.cuenta &&
      dataSearchCategories.length === 0 &&
      !searchAccount
    ) {
      const rc = `${parsed.rubro}${parsed.cuenta}`;
      setSearchAccount(rc);
    }
  }, [watchCreditOption, searchAccount]);

  const { dataSearchCategories = [], isFetchingSearch } = useGetAllCuentas(
    watchHighOrLow,
    searchAccount
  );

  const optionsSearch = useMemo(
    () =>
      (dataSearchCategories ?? []).map((item: any) => ({
        value: `${item.categoryCode?.charAt(0) ?? ""}${
          item.categoryCode?.charAt(1) ?? ""
        }${item.categoryCode?.substring(2, 4) ?? ""}`,
        label: `${item.categoryCode} - ${item.categoryName}`,
        data: {
          rubro: item.categoryCode?.charAt(0) ?? "",
          cuenta: item.categoryCode?.charAt(1) ?? "",
          scta: item.categoryCode?.substring(2, 4) ?? "",
        },
      })),
    [dataSearchCategories]
  );

  useEffect(() => {
    if (!watchCreditOption || optionsSearch.length === 0) return;

    const raw = String(watchCreditOption).trim();
    const baseAccount = raw.substring(0, 4);

    const match = optionsSearch.find((opt) => opt.value === baseAccount);

    if (!match) {
      setSearchAccount(baseAccount);
    } else {
      const currentValue = getValues(`credit.${index}.value`);
      if (currentValue !== baseAccount) {
        setValue(`credit.${index}.value`, baseAccount, {
          shouldValidate: false,
          shouldDirty: false,
        });
      }
    }
  }, [
    watchCreditOption,
    optionsSearch,
    index,
    getValues,
    setValue,
    setSearchAccount,
  ]);

  const currentScta = watchCreditOption?.substring(0, 4) || (watchCreditValue?.substring(0, 4) ?? "");

  const rubro = currentScta.charAt(0);
  const cuenta = currentScta.charAt(1);
  const scta = currentScta.substring(2, 4);

  const shouldFetchSubcats = !!rubro && !!cuenta && !!scta && !!watchHighOrLow;

  const { dataSubCategories = [], isFetchingSubCategories } =
    useGetSubCategoriesDebeHaber(
      shouldFetchSubcats
        ? {
            type: "HABER",
            scta,
            movementValue: watchHighOrLow || "",
            rubro,
            account: cuenta,
          }
        : { type: "HABER", scta: "", movementValue: "", rubro: "", account: "" }
    );

  useEffect(() => {
    if (!watchCreditOption || !dataSubCategories?.length) return;

    const match = dataSubCategories.find(
      (sc: any) =>
        String(sc.value ?? sc.subcategoryCode) === String(watchCreditOption)
    );

    if (match) {
      const currentValue = getValues(`credit.${index}.option`);
      if (currentValue !== watchCreditOption) {
        setValue(`credit.${index}.option`, watchCreditOption, {
          shouldValidate: false,
          shouldDirty: false,
        });
      }
    }
  }, [dataSubCategories, watchCreditOption, getValues, index, setValue]);

  const subcatOptions = useMemo(
    () =>
      (dataSubCategories ?? []).map((sc: any) => ({
        value: String(sc.subcategoryCode ?? sc.value ?? ""),
        label: String(sc.subcategoryCode ?? sc.value ?? ""), 
      })),
    [dataSubCategories]
  );

  return (
    <>
      <div className="grid grid-cols-2 gap-2 w-full">
        <CustomSearchInput
          name={`credit.${index}.value`}
          control={control}
          width="100%"
          options={optionsSearch}
          onSearch={setSearchAccount}
          loading={isFetchingSearch || isFetchingAccounts}
          placeholder="Digite código o nombre"
        />

        <CustomSelectForms
          name={`credit.${index}.option`}
          control={control}
          label=""
          options={subcatOptions}
          isLoading={isFetchingSubCategories}
          disabled={!watchCreditValue}
          width="100%"
        />
      </div>

      <button
        type="button"
        className="flex items-center justify-center w-8 h-8 rounded-[10px] bg-[#FDE6E6] flex-[0_0_32px]"
        onClick={() => {
          const currentCredits = getValues("credit") || [];
          if (currentCredits.length > 1) {
            removeCredit(index);
          } else {
            setValue(`credit.0.value`, "", {
              shouldDirty: true,
              shouldValidate: false,
            });
            setValue(`credit.0.option`, "", {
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