import { useMutation } from "@tanstack/react-query";
import { postReprogramarCronograma } from "modules/gestion-emisiones/services/emisionDetalle.service";

export const useReprogramarMutation = (nemonico: string) => {
  return useMutation({
    mutationFn: (payload: {
      nuevaFechaInicio: string;
      tipoInstrumento?: string;
      sistemaAmortizacion?: string;
      periodicidadPago?: string;
      cantidadPeriodos?: number;
      periodoInicioInteres?: number;
      tasaTea?: number;
      tipoTasa?: string | number;
      tipoFechaPago?: string;
      diaFijo?: string;
      comisionAdministracion?: number;
      precioColocacion?: number;
      cronogramaCoril?: any[];
      usuario?: string;
    }) =>
      postReprogramarCronograma(nemonico, {
        ...payload,
        tipoTasa:
          payload.tipoTasa !== undefined ? Number(payload.tipoTasa) : undefined,
        tasaTea: payload.tasaTea !== undefined ? payload.tasaTea : undefined,
      }),
  });
};
