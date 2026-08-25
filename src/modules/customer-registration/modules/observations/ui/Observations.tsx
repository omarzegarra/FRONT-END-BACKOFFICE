import { ArrowBackIcon } from "@global/icons/ArrowBackIcon";
import { useObservations } from "../hooks/useObservations";
import { ChatFormObservation } from "./components/ChatFormObservation";

interface IObservationsProps {
  module: "card-management" | "complince-management";
}

export const Observations = ({ module }: IObservationsProps) => {
  const {
    closeObservationPage,
    customer,
    dataObservations,
    isFetchingObservations,
    hasRoleCompliance,
  } = useObservations();

  return (
    <div className="bg-white px-10 py-7 xl:mt-6 xl:max-w-[1110px] xl:mx-auto xl:rounded-lg xl:border xl:border-blue-500">
      <button
        className="flex items-center gap-[10px] cursor-pointer text-blue-400 font-medium text-base"
        onClick={closeObservationPage}
        type="button"
      >
        <ArrowBackIcon />
        Anterior
      </button>
      <header>
        <h1 className="font-medium text-lg text-blue-400 text-center">
          Observaciones de Compliance
        </h1>
        <div className="flex items-center justify-center mt-5 text-blue-400  gap-2">
          <span className="font-medium text-lg">Cuenta:</span>
          <p className="font-normal text-lg">
            {customer.accountCode} - {customer.clientName}
          </p>
        </div>
      </header>
      {isFetchingObservations ? (
        <div className="animate-pulse w-full h-64 bg-slate-400" />
      ) : module === "card-management" && !hasRoleCompliance ? (
        <h3 className="text-blue-200 text-center my-10 font-bold">Pendiente a que cumplimiento LAFT realice observaciones</h3>
      ) : (
        <ChatFormObservation module={module} data={dataObservations} />
      )}
    </div>
  );
};
