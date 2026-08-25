import { useQuery } from "@tanstack/react-query";
import { getEmpresasByUsuario } from "../services/solicitud.service";
import { IEmpresaItem } from "../interfaces/response/solicitud.interface";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useNavigationStore } from "modules/navigation/store/useNavigationStore";

export const useGetEmpresasQuery = () => {
  const userCode = useAuthStore((state) => state.code);
  const moduleCode = useNavigationStore((state) => state.moduleSelected?.code);
  const optionCode = useNavigationStore((state) => state.optionsSelected[0]?.code);

  return useQuery({
    queryKey: ["notarias-empresas", { userCode, moduleCode, optionCode }],
    queryFn: async (): Promise<IEmpresaItem[]> => {
      const res = await getEmpresasByUsuario({
        codusu: String(userCode),
        codsubfun: String(optionCode),
        codapp: String(moduleCode),
      });
      return res.data ?? [];
    },
    enabled: Boolean(userCode && moduleCode && optionCode),
    staleTime: 5 * 60 * 1000,
  });
};
