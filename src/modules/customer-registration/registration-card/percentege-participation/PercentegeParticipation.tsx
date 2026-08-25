"use client";
import { BASE_INTRANET } from "@global/constants/enums";
import { LayoutCustomerRegistration } from "../LayoutCustomerRegistration";
import { FormPercentageParticipation } from "./components/FormPercentageParticipation";

export const PercentegeParticipation = () => {
  return (
    <LayoutCustomerRegistration
      subtitle="Bienvenido al registro de Clientes"
      title="Selecciona el tipo de cliente al que desea registrar"
      path={`/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/tipo-persona`}
    >
      <FormPercentageParticipation />
    </LayoutCustomerRegistration>
  );
};
