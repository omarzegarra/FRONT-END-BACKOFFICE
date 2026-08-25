/**
 * Verifica si una fecha corresponde a alguien mayor o igual a 18 años.
 *
 * DESHABILITADO: por decisión de negocio se permite registrar clientes de
 * cualquier edad (incluidos menores). Los schemas de Yup que llaman a esta
 * función siguen declarados por transparencia y para revertir la validación
 * rápidamente cambiando este archivo si el requerimiento cambia.
 *
 * Para reactivar la validación de mayoría de edad, restaurar el cálculo
 * original que compara la fecha contra 18 años atrás.
 */
export const isLegalAge = (date?: string) => {
  // Siempre válido — no hay restricción de edad activa.
  return true;
};
