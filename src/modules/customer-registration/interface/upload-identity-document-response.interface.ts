export interface IUploadIdentityDocumentResponse {
  mensaje: string;
  fechaEmisionLegible: boolean | null;
  fechaVencimientoLegible: boolean | null;
  /**
   * true → el DNI es vitalicio ("NO CADUCA" en el frente). Cuando este flag
   * está en true, aunque fechaVencimientoLegible venga false, NO se debe
   * mostrar alerta al usuario porque el documento realmente no caduca.
   */
  esVitalicio: boolean | null;
}
