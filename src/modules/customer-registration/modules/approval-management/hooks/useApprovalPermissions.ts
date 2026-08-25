import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useNavigationStore } from "modules/navigation/store/useNavigationStore";

export const useApprovalPermissions = () => {
  const codUsuario = +useAuthStore((state) => state.code);
  const usuario = useAuthStore((state) => state.user);
  const codModulo = useNavigationStore((state) => state.moduleSelected?.code);
  const codOpcion = useNavigationStore((state) => state.optionsSelected[0]?.code);

  return { codUsuario, usuario, codModulo, codOpcion };
};
