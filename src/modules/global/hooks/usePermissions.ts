import { useNavigationStore } from "modules/navigation/store/useNavigationStore";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useQuery } from "@tanstack/react-query";
import { checkApprovalPermission } from "@global/services/permissions.service";

/**
 * Hook para verificar permisos de usuario basado en consulta al backend
 * Obtiene los permisos directamente desde la base de datos verificando
 * el campo 'accesos' en la tabla segperm
 * 
 * @returns {Object} objeto con la función hasApprovalPermission y estado de carga
 */
export const usePermissions = () => {
  const userCode = useAuthStore((state) => state.code);
  const moduleSelected = useNavigationStore((state) => state.moduleSelected);
  const optionSelected = useNavigationStore((state) => state.optionsSelected[0]);

  // Query para obtener permisos del backend
  const { data: hasApproval = false, isLoading } = useQuery({
    queryKey: ['user-approval-permission', userCode, moduleSelected?.code, optionSelected?.code],
    queryFn: async () => {
      if (!userCode || !moduleSelected?.code || !optionSelected?.code) {
        return false;
      }
      
      return await checkApprovalPermission(
        userCode,
        moduleSelected.code,
        optionSelected.code
      );
    },
    enabled: !!userCode && !!moduleSelected?.code && !!optionSelected?.code,
    staleTime: 5 * 60 * 1000, // Cache por 5 minutos
    refetchOnWindowFocus: false, // No revalidar al cambiar de pestaña
  });

  /**
   * Verifica si el usuario tiene permiso de aprobación (accesos = 'Y' en BD)
   * Este permiso típicamente se usa para jefes de operaciones o roles con privilegios
   * 
   * @returns {boolean} true si el usuario tiene permiso de aprobación
   */
  const hasApprovalPermission = (): boolean => {
    return hasApproval;
  };

  /**
   * Verifica si el usuario tiene permiso basado en el campo accesos del store
   * (Método alternativo que usa el valor cacheado en el store de navegación)
   * 
   * @param {string} requiredAccess - El valor de acceso requerido (por defecto 'Y')
   * @returns {boolean} true si el usuario tiene el permiso requerido
   */
  const hasPermission = (requiredAccess: string = 'Y'): boolean => {
    return optionSelected?.accesos === requiredAccess;
  };

  return {
    hasApprovalPermission,
    hasPermission,
    isLoading,
    accesos: optionSelected?.accesos,
  };
};
