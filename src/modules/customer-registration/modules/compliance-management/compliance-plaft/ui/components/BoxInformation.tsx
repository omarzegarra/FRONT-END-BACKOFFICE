import type { JSX } from "react";
import { EyeIcon } from "@global/icons";
import { cn } from "@global/utils/mergeClasses";
import { useConsultCard } from "modules/customer-registration/provider/ConsultCardProvider";
import { IGoogleFiles } from "../../../interface/GoogleFiles";

interface BoxInformationProps {
  label: string;
  value: unknown;
  coincidenceParent?: boolean;
  coincidence?: boolean;
  hasFiles: boolean;
  className?: string;
  typeDocument?:string;
  isSentinel?:boolean;
  isConyuge?:boolean;
}

export const BoxInformation = ({
  isConyuge,
  label,
  isSentinel,
  typeDocument,
  value,
  coincidence = false,
  coincidenceParent = false,
  hasFiles = false,
  className, // 👈 aquí recibimos la clase
}: BoxInformationProps) => {
  const { openModalGoogleFiles } = useConsultCard();

  const formatValue = (value: unknown): string | JSX.Element => {
    if (typeof value === "boolean") return value ? "SI" : "NO";
    if (Array.isArray(value)) {
      const formatedValues = value.filter(Boolean);
      const isAnObject = formatedValues.every(
        (item) => typeof item === "object"
      );
      if (formatedValues.length > 0 && isAnObject) {
        return (
          <ul className="space-y-2">
            {formatedValues.map((item, index) => (
              <li key={index}>{item.listTypeName}.</li>
            ))}
          </ul>
        );
      } else if (
        formatedValues.length > 0 &&
        typeof formatedValues[0] === "string"
      ) {
        return (
          <ul className="space-y-2">
            {formatedValues.map((item, index) => (
              <li key={index} className="underline">
                <a href={item} target="_blank">
                  {item.substring(0, 30).concat("...")}
                </a>
              </li>
            ))}
          </ul>
        );
      } else {
        return "---"; // typeDocument !== "1" ? "NO APLICA" : "---";
      }
    }
    if (typeof value === "string" && value) return value;

    // 👇 regla aplicada según isSentinel y typeDocument
    
    if(isConyuge){
      return "NO APLICA";
    }else{
       if (isSentinel) {
          if (typeDocument !== "1") {
            return "NO APLICA";
          }
          if (value === "") {
            return "SIN RESULTADOS";
          }
          return "---";
        }

    return "---";
    }
 
  };

  return (
    <div className={cn("flex flex-col w-full gap-2", className)}>
      <span className="text-blue-400 text-xs font-normal">{label}</span>
      {hasFiles ? (
        <button
          type="button"
          className="cursor-pointer disabled:cursor-not-allowed text-blue-200 disabled:text-gray-200 w-12"
          onClick={() => openModalGoogleFiles(value as IGoogleFiles[])}
          disabled={!hasFiles}
        >
          <EyeIcon />
        </button>
      ) : (
        <div
          className={cn(
            "w-full border border-[#757677] rounded-md text-blue-400 text-sm font-normal px-4 py-2.5 max-h-[70px] overflow-y-auto break-words",
            {
              "border-red-100 text-red-100": coincidenceParent || coincidence,
            }
          )}
        >
          {formatValue(value)}
        </div>
      )}
    </div>
  );
};
