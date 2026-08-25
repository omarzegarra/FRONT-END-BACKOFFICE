import { CheckboxRedIcon, CheckedIcon } from "@global/icons";
import { BoxInformation } from "./BoxInformation";
import { cn } from "@global/utils/mergeClasses";
import { useConsultCard } from "modules/customer-registration/provider/ConsultCardProvider";
import { CustomModal } from "@ui/CustomModal/CustomModal";

interface SearchResultProps<T> {
  isConyuge : boolean;
  searchResult: T;
  title: string;
  TypeDocument: string;
  arrayBase: { label: string; name: string; parent?: string, areFiles?: boolean }[];
}

export const SearchResultBox = <T extends unknown>({
  searchResult,
  title,
  TypeDocument,
  arrayBase,
  isConyuge,
}: SearchResultProps<T>) => {
  const isInspektor = title === "inspektor";

  const isCoincidence = isInspektor
    ? (searchResult as { hasConflict?: boolean }).hasConflict === true
    : Object.values(searchResult).some((value) => value === true);

  // En inspektor el rojo se evalúa por campo (su propio valor), no por el
  // conflicto PEP del bloque: un "NO" no debe pintarse como coincidencia.
  const isFieldCoincidence = (name?: string) =>
    name ? searchResult[name] === true : false;

const isRegimen =
  isConyuge
    ? false
    : title === "regimen"
      ? ((searchResult as { regLaboralFlag?: string })?.regLaboralFlag === "1"
          ? false
          : true)
      : undefined;



  return (
    <div className="flex flex-col gap-5 mt-5">
      <h4 className="text-blue-400 font-medium text-lg flex items-center gap-2 uppercase">
        {isCoincidence || isRegimen ? <CheckboxRedIcon /> : <CheckedIcon />} {title}
      </h4>
      <div
        className={cn("grid grid-cols-1 lg:grid-cols-3 gap-5 lg:max-w-[86%]", {
          "lg:grid-cols-3 lg:max-w-none": title === "inspektor",
        })}
      >
        {arrayBase.map((customer) => (
          <BoxInformation
            typeDocument={TypeDocument}
            isSentinel={title === "sentinel"}
            isConyuge ={isConyuge}
            key={customer.name}
            label={customer.label}
            value={searchResult[customer.name]}
            coincidence={
              isInspektor
                ? isFieldCoincidence(customer.name)
                : searchResult[customer.name] === true  ||  isConyuge
                                        ? false
                                        : title === "regimen"
                                          ? ((searchResult as { regLaboralFlag?: string })?.regLaboralFlag === "1"
                                              ? false
                                              : true)
                                          : undefined
            }
            coincidenceParent={
              isInspektor
                ? isFieldCoincidence(customer.parent)
                : searchResult[customer.parent] === true
            }
            hasFiles={customer.areFiles}
          />
        ))}
      </div>
    </div>
  );
};
