import { useQuery } from "@tanstack/react-query";
import { useRejectedStore } from "../store/useRejectedStore";
import { getRejectedList } from "../services/related-management.service";
import { mapRejectedToFormat } from "../adapter/related-management.adapter";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useNavigationStore } from "modules/navigation/store/useNavigationStore";
import { useRelatedPermissions } from "./useRelatedPermissions";

// Se llama desde el Container (badge del tab) y desde RejectedTable -- por
// eso total/totalPages se leen del `data` cacheado por React Query, nunca de
// un useState local (cada instancia tendría el suyo propio y solo una de las
// dos quedaría con el valor real).
//
// La pestaña "Rechazados" solo tiene sentido para quien puede editar (es
// quien puede corregir y reenviar a aprobación) -- por eso el fetch se
// deshabilita por completo si el usuario no tiene PUEDE_EDITAR, en vez de
// solo ocultar el botón de editar en la fila.
export const useGetRejected = () => {
  const urlParams = useRejectedStore((state) => state.urlParams);
  const setUrlPage = useRejectedStore((state) => state.setPageParams);

  const codUsuario = +useAuthStore((state) => state.code);
  const codModulo = useNavigationStore((state) => state.moduleSelected?.code);
  const codOpcion = useNavigationStore((state) => state.optionsSelected[0]?.code);
  const { permisos } = useRelatedPermissions();

  const { data, isFetching: isFetchingRejectedList, isLoading: isLoadingRejectedList } = useQuery({
    queryKey: ["rejected-list", { ...urlParams }],
    queryFn: async () => {
      const raw = await getRejectedList(urlParams, { codUsuario, codModulo, codOpcion });
      return {
        list: mapRejectedToFormat(raw.data.data),
        total: raw.data.total,
        totalPages: raw.data.totalPages,
      };
    },
    enabled: !!codUsuario && !!codModulo && !!codOpcion && permisos.puedeEditar,
  });

  return {
    rejectedList: data?.list ?? [],
    isFetchingRejectedList,
    isLoadingRejectedList,
    totalPages: data?.totalPages ?? 0,
    totalElement: data?.total ?? 0,
    setUrlPage,
    page: urlParams.page,
    size: urlParams.size,
  };
};
