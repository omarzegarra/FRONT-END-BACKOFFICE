import { Control, Controller, Path } from "react-hook-form";
import { CardCompanyType } from "./CardCompanyType";
import { CompanyTypeSchema } from "./schema/companyType.schema";
import { ICustomerCompanies } from "modules/customer-registration/interface/customer-companies.interface";
import { useClientRegisterStore } from "modules/customer-registration/store/useClientRegisterStore";
import { cn } from "@global/utils/mergeClasses";

interface CompanyTypesContainerProps<T> {
  control: Control<T>;
  dataCustomerCompanies: ICustomerCompanies[];
  name: Path<T>;
  isMultiSelect?: boolean;
  classNameBoxCard?: React.HTMLAttributes<HTMLDivElement>["className"];
  classNameContainer?: React.HTMLAttributes<HTMLDivElement>["className"];
}

export const CompanyTypesContainer = <T extends unknown>({
  control,
  dataCustomerCompanies,
  name,
  isMultiSelect = false,
  classNameBoxCard,
  classNameContainer
}: CompanyTypesContainerProps<T>) => {
  const customerCode = useClientRegisterStore((state) => state.clientCode);

  return (
    <div className={cn("grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-8 xl:max-w-[1200px] xl:mx-auto", classNameContainer)}>
      <Controller
        name={name}
        control={control}
        render={({ field: { onChange, value } }) => {
          const selectedValues = value || "";

          const handleChangeValue = (item: string) => {
            if (isMultiSelect) {
              const newValues = selectedValues.includes(item)
                ? (selectedValues as unknown as string[]).filter(
                    (v: string) => v !== item
                  )
                : [...selectedValues, item];
              onChange(newValues);
            }
            else {
              onChange(item);
            }
          };

          const handleSelectCompany = (companyCode: string) => {
            if (isMultiSelect) {
              handleChangeValue(companyCode);
            } else {
              customerCode ? null : handleChangeValue(companyCode);
            }
          };

          const isDisabled = (company: ICustomerCompanies) => {
            let disabled = false;
            if (customerCode && !isMultiSelect) {
              if (selectedValues !== company.companyCode.toString()) {
                disabled = true;
              }
            }
            return disabled
              ? "opacity-70 cursor-not-allowed"
              : "cursor-pointer";
          };

          return (
            <>
              {dataCustomerCompanies.map((company) => (
                <CardCompanyType
                  logo={company.logoPath}
                  name={company.companyName}
                  color={company.logoColor}
                  key={company.companyCode}
                  onClick={() =>
                    handleSelectCompany(company.companyCode.toString())
                  }
                  className={cn(`${isDisabled(company)}`, classNameBoxCard, {
                    "outline outline-blue-200":
                      selectedValues === company.companyCode.toString() ||
                      (isMultiSelect &&
                        (selectedValues as unknown as string[]).includes(
                          company.companyCode.toString()
                        )),
                  })}
                />
              ))}
            </>
          );
        }}
      />
    </div>
  );
};
