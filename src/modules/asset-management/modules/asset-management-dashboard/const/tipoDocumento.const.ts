export const TIPO_DOCUMENTO_MAP: Record<string, string> = {
  "Certificacion": "Certificación",
  "Poliza": "Póliza",
  "Tasacion": "Tasación",
};

export const normalizeTipoDocumento = (tipo: string): string => TIPO_DOCUMENTO_MAP[tipo] ?? tipo;