import { useMutation } from "@tanstack/react-query";
import { adaptEmisionPayload } from "modules/gestion-emisiones/adapters/emisiones.adapter";
import { postEmision } from "modules/gestion-emisiones/services/emisiones.service";

export const useCreateEmisionMutation = () => {
  return useMutation({
    mutationFn: async ({
      formData,
      inversionistas,
      codpatrim,
      usuario,
    }: {
      formData: any;
      inversionistas: any[];
      codpatrim: string;
      usuario: string;
    }) => {
      const payload = adaptEmisionPayload(
        formData,
        inversionistas,
        codpatrim,
        usuario,
      );

      return postEmision(payload);
    },
  });
};
