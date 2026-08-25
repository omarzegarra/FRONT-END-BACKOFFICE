import httpClient from "@global/providers/HttpProvider/http.service";

/**
 * Interface para la respuesta de permisos detallados del usuario
 */
export interface UserPermissionResponse {
  codUsuario: number;
  codModulo: number;
  codMenu: number;
  codOpcion: number;
  codEmpresa: number;
  accesos?: string; // 'Y' para permisos de aprobación, null/undefined si no tiene
}

/**
 * Obtiene los permisos detallados de un usuario para una opción específica
 * Este endpoint debe devolver el campo 'accesos' de la tabla segperm
 * 
 * @param userId - Código del usuario
 * @param moduleCode - Código del módulo
 * @param optionCode - Código de la opción
 * @returns Promise con los permisos del usuario
 */
export const getUserPermissions = async (
  userId: string,
  moduleCode: number,
  optionCode: number
): Promise<UserPermissionResponse[]> => {
  try {
    // Endpoint que debería devolver los permisos con el campo accesos
    const response = await httpClient<UserPermissionResponse[]>(
      `permiso/${userId}/detalle?modulo=${moduleCode}&opcion=${optionCode}`,
      {
        method: "get",
      }
    );
    return response;
  } catch (error) {
    console.error("Error obteniendo permisos del usuario:", error);
    return [];
  }
};

/**
 * Verifica si un usuario tiene permisos de aprobación para una opción específica
 * 
 * @param userId - Código del usuario
 * @param moduleCode - Código del módulo
 * @param optionCode - Código de la opción
 * @returns Promise<boolean> - true si tiene permisos de aprobación
 */
export const checkApprovalPermission = async (
  userId: string,
  moduleCode: number,
  optionCode: number
): Promise<boolean> => {
  try {
    const permissions = await getUserPermissions(userId, moduleCode, optionCode);
    
    // Verificar si algún permiso tiene accesos = 'Y'
    return permissions.some(permission => permission.accesos === 'Y');
  } catch (error) {
    console.error("Error verificando permisos de aprobación:", error);
    return false;
  }
};
