import { useMutation } from "@tanstack/react-query";
import { adaptPutEmisionPayload } from "modules/gestion-emisiones/adapters/emisiones.adapter";
import { putEmision } from "modules/gestion-emisiones/services/emisionDetalle.service";

export const useEditEmisionMutation = () => {
  return useMutation({
    mutationFn: async ({
      formData,
      inversionistas,
      codpatrim,
      nemonico,
      usuario,
    }: {
      formData: any;
      inversionistas: any[];
      codpatrim: string;
      nemonico: string;
      usuario: string;
    }) => {
      const payload = adaptPutEmisionPayload(
        formData,
        inversionistas,
        codpatrim,
        usuario,
      );
      return putEmision(nemonico, payload);
    },
  });
};
