import { TipoDocumento, TipoDocumentoResponse } from "../interfaces/mantenimiento.interface";


export const mapTipoDocumento = (
  t: TipoDocumentoResponse
): TipoDocumento => ({
  id: t.codigo,
  nombre: t.descripcion,
  longitudMin: t.longitudMin,
  longitudMax: t.longitudMax,
});