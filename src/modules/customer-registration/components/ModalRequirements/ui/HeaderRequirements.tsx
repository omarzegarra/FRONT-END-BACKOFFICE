import { EyeFillIcon } from "@global/icons";
import {
  CUSTOMER_STATUS,
  CUSTOMER_STATUS_BG,
} from "modules/customer-registration/consts/customer";
import { ICustomerInfo } from "modules/customer-registration/modules/consult-card/interface/customer-info.interface";
import { useConsultCard } from "modules/customer-registration/provider/ConsultCardProvider";

interface HeaderRequirementsProps {
  customer: ICustomerInfo;
  onPrecedentCustomer: () => void;
  module: "operations-management" | "complince-management" | "card-management";
}

export const HeaderRequirements = ({
  customer,
  onPrecedentCustomer,
  module,
}: HeaderRequirementsProps) => {
  const { setShowRequeriments } = useConsultCard();

  return (
<div
  className="flex flex-col justify-between items-start relative pt-12 pb-6 px-8 gap-4"
  style={{
    background: customer?.statusCode
      ? CUSTOMER_STATUS_BG[customer?.statusCode]
      : "#4CAF50",
  }}
>
  {/* Fila 1: Título y Estado */}
  <div className="flex justify-between items-center w-full">
    <h2 className="font-bold">Requisitos del Cliente:</h2>
    <h3
      className="font-medium"
      style={{
        color: customer?.statusCode
          ? CUSTOMER_STATUS[customer?.statusCode]
          : "#000",
      }}
    >
      {customer?.statusDescription}
    </h3>
  </div>

  {/* Fila 2: Cliente */}
  <div className="w-full">
    <span className="font-bold">Cliente: </span>
    <span className="font-normal text-sm whitespace-pre-line break-words">
      {customer?.fullName}
    </span>
  </div>

  {/* Fila 3: Tipo de Cliente */}
  <div className="w-full">
    <span className="font-bold">Tipo: </span>
    <span className="font-normal ">
      {customer?.customerType} - {customer?.customerCtaType}
    </span>
  </div>

  {/* Fila 4: Botones (solo si aplica) */}
  {module === "complince-management" && (
    <div className="flex flex-row gap-4 items-center justify-center w-full mt-4">
      <button
        type="button"
        className="flex items-center justify-center text-white text-sm font-semibold bg-[#74C947] rounded-lg px-6 py-2 gap-x-4 disabled:bg-[#BFBFBF] disabled:cursor-not-allowed w-[200px]"
        disabled={customer?.existResult && !customer?.activeForMonth}
        onClick={onPrecedentCustomer}
      >
        Evaluar Plaft
      </button>
      <button
        type="button"
        className="flex items-center justify-center text-white text-sm font-semibold bg-[#74C947] rounded-lg px-6 py-2 gap-x-4 disabled:bg-[#BFBFBF] disabled:cursor-not-allowed w-[200px]"
        onClick={() => setShowRequeriments(true)}
        disabled={!customer?.existResult}
      >
        Reporte PLAFT
        <EyeFillIcon />
      </button>
    </div>
  )}
</div>



  );
};
