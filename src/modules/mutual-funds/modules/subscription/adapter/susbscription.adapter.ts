import { FilterSubscriptionSchema } from "../schema/subscription-request.schema";
import { IMutualFundSubscription, IMutualFundSubscriptionFormat } from "../interfaces/subscription.interface";
import { CANAL_VALUES } from "modules/mutual-funds/const";

export const formatSchemaToFilterBody = (data: FilterSubscriptionSchema) => {
  return {
    fondo: data.investmentFund,
    participe: data.participant,
    fechaReg: data.registerDate,
    estado: data.status,
    // Filtro "Canal" (Suscripciones | Tesorería): "TODOS" se envía vacío al SERVICIO_1
    canal: !data.canal || data.canal === CANAL_VALUES.TODOS ? "" : data.canal,
  };
};

export const formatPublicFundSubscriptionAdapter = (data: IMutualFundSubscription[]) : IMutualFundSubscriptionFormat[] => {
  return data.map(v => (
    {
      ...v,
      /**
       * Regla "Código de Registro" (solo visual):
       * si codRegistro !== codRegPadre -> `${codRegPadre}-1`; caso contrario codRegistro.
       * Las acciones y servicios continúan usando codRegistro sin cambios.
       */
      codRegistroDisplay: (v.codRegPadre && v.codRegistro !== v.codRegPadre)
        ? `${v.codRegPadre}-1`
        : v.codRegistro,
    }
  ));
}