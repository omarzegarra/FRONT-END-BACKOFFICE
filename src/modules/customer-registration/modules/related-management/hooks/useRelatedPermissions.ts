import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useNavigationStore } from "modules/navigation/store/useNavigationStore";
import { getRelatedPermissions } from "../services/related-management.service";

export const useRelatedPermissions = () => {
  const codUsuario = +useAuthStore((state) => state.code);
  const codModulo = useNavigationStore((state) => state.moduleSelected?.code);
  const codOpcion = useNavigationStore((state) => state.optionsSelected[0]?.code);

  const { data } = useQuery({
    queryKey: ["related-permisos", { codUsuario, codModulo, codOpcion }],
    queryFn: async () => {
      try {
        const response = await getRelatedPermissions(codUsuario, codModulo, codOpcion);
        return response.data ?? { puedeEditar: false, puedeEliminar: false };
      } catch {
        return { puedeEditar: false, puedeEliminar: false };
      }
    },
    enabled: !!codUsuario && !!codModulo && !!codOpcion,
    placeholderData: { puedeEditar: false, puedeEliminar: false },
  });

  return {
    permisos: {
      puedeEditar: data?.puedeEditar ?? false,
      puedeEliminar: data?.puedeEliminar ?? false,
    },
  };
};
