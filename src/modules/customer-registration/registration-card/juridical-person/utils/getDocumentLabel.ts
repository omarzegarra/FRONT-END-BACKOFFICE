export const DOCUMENT_TYPES: Record<string, string> = {
  "1": "D.N.I",
  "3": "C.E",
  "4": "OTRO T.DOC",
  "5": "PASAPORTE",
  "6": "R.U.C",
  "7": "CED.DIPLOM.ID",
  "8": "CEDULA IDENT"
};

export const getLabelDocumentType = (code: string): string => {
  return DOCUMENT_TYPES[code] ?? "";
};