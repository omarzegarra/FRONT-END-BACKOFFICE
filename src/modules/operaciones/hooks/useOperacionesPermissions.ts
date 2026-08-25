import { useNavigationStore } from 'modules/navigation/store/useNavigationStore';
import { usePathname } from 'next/navigation';

/**
 * Hook específico para verificar permisos de aprobación en el módulo de Operaciones
 * Usa el campo 'accesos' que ya viene cargado en el store de navegación
 * El campo 'accesos' = 'Y' indica que el usuario tiene permiso de aprobación
 * 
 * IMPORTANTE: La validación se hace por descripción o pathname porque el código puede cambiar en producción
 */
export const useOperacionesPermissions = () => {
  const options = useNavigationStore((state) => state.options);
  const pathname = usePathname();

  // Buscar la opción según el pathname actual
  let currentOption = null;
  
  if (pathname?.includes('/cronogramas')) {
    // Para Consultar Cronogramas
    currentOption = options.find(opt => 
      opt.description?.toLowerCase().includes('consultar cronogramas') ||
      opt.pathName === 'cronogramas/consultar'
    );
  } else if (pathname?.includes('/obligaciones')) {
    // Para Obligaciones
    currentOption = options.find(opt => 
      opt.description?.toLowerCase().includes('obligaciones') &&
      opt.pathName === 'obligaciones'
    );
  }

  // Si no se encontró por pathname específico, intentar buscar por descripción genérica
  if (!currentOption) {
    currentOption = options.find(opt => 
      opt.description?.toLowerCase().includes('consultar cronogramas') ||
      opt.pathName === 'cronogramas/consultar'
    );
  }else if (!currentOption) {
    currentOption = options.find(opt => 
      opt.description?.toLowerCase().includes('obligaciones') ||
      opt.pathName === 'obligaciones'
    );
  }

  // Obtener el permiso de aprobación
  const hasApprovalPermission = currentOption?.accesos === 'Y';

  console.log('🔐 [useOperacionesPermissions] Verificando permisos de aprobación:', {
    pathname,
    currentOption: currentOption?.description,
    currentPathName: currentOption?.pathName,
    currentPathIntranet: currentOption?.pathIntranet,
    accesos: currentOption?.accesos,
    hasApprovalPermission,
    totalOptions: options.length,
    allOptions: options.map(o => ({ desc: o.description, pathName: o.pathName, accesos: o.accesos }))
  });

  return {
    hasApprovalPermission,
    isLoading: false,
    error: null
  };
};
