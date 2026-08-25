export const ACCOUNTS_TYPES = [
  { label: "S.A.", value: "S.A." },
  { label: "S.A.C.", value: "S.A.C." },
  { label: "S.A. Abierta", value: "S.A. Abierta" },
  { label: "S.R.L.", value: "S.R.L." },
  { label: "Soc. en Comandita", value: "Soc. en Comandita" },
  {
    label: "Soc. en Comandita por Acciones",
    value: "Soc. en Comandita por Acciones",
  },
  { label: "Soc. Civil", value: "Soc. Civil" },
  { label: "Soc. Civil R.L.", value: "Soc. Civil R.L." },
  { label: "Soc. Colectiva", value: "Soc. Colectiva" },
  { label: "E.I.R.L.", value: "E.I.R.L." },
  { label: "Otro", value: "Otro" },
  { label: "Soc. Com. Resp. Ltda", value: "Soc. Com. Resp. Ltda" },
];

export const CONSTITUTION_PLACES = [
  { label: "Afganistán", value: "AFG" },
  { label: "Albania", value: "ALB" },
  { label: "Alemania", value: "DEU" },
  { label: "Andorra", value: "AND" },
  { label: "Anguilla", value: "AIA" },
  { label: "Argentina", value: "ARG" },
];

export const DOCUMENT_TYPES = [
  { value: "DNI", label: "DNI" },
  { value: "RUC", label: "RUC" },
  { value: "CE", label: "CE" },
  { value: "PASAPORTE", label: "Pasaporte" },
  { label: "No Residente", value: "NO_RESIDENTE" },
];

export const BENEFICIARY_TYPE = [
  {
    label: "Accionista",
    value: "accionista",
  },
  {
    label: "Tercero",
    value: "tercero",
  },
];

export const LINKAGE_TYPES = [
  {
    value: "no vinculado",
    label: "No vinculado",
  },
  {
    value: "cuenta propia sab",
    label: "Cuenta propia de la SAB",
  },
  {
    value: "vinculado sab",
    label: "Vinculado o relacionado a la SAB",
  },
];

export const ORIGIN_FUNDS = [
  {
    value: "actividad economica",
    label: "Actividad económica desarrollada",
  },
  {
    value: "utilidades dividendos",
    label: "Utilidades/Dividendos",
  },
  {
    value: "aportes accionistas",
    label: "Aportes accionistas",
  },
  {
    value: "venta bienes",
    label: "Venta de bienes Muebles/Inmuebles",
  },
  {
    value: "arrendamientos",
    label: "Arrendamientos",
  },
  {
    value: "donacion",
    label: "Donación",
  },
];

export const NATIONALITIES = [
  { value: "mx", label: "Mexicana" },
  { value: "us", label: "Estadounidense" },
  { value: "es", label: "Española" },
];

export const COUNTRIES = [
  { value: "mx", label: "Mexico" },
  { value: "us", label: "Estados Unidos" },
  { value: "es", label: "España" },
];

export const OPTIONS = [
  { value: "S", label: "SI" },
  { value: "N", label: "NO" },
];

export const CONFIRMATION_CHOICES = [
  { value: "1", label: "SI" },
  { value: "0", label: "NO" },
];

export const GENRES = [
  { value: "masculino", label: "Masculino" },
  { value: "femenino", label: "Femenino" },
];

export const PROFESSIONS = [
  { value: "abogado", label: "Abogado" },
  { value: "ingeniero", label: "Ingeniero" },
  { value: "medico", label: "Médico" },
];

export const CURRENCIES = [
  { value: "soles", label: "Soles" },
  { value: "dolares", label: "Dólares" },
];

export const BANKS = [
  { value: "bcp", label: "Banco de Credito del Perú" },
  { value: "interbank", label: "Banco Interbank" },
  { value: "citibank", label: "Citibank N.A. Lima" },
  { value: "bbva", label: "Banco Continental" },
  { value: "bn", label: "Banco de la Nación" },
  { value: "santander", label: "Banco Santander" },
];

export const TYPE_ACCOUNTS = [
  { value: "cuenta de ahorros", label: "Cuenta de Ahorros" },
  { value: "cuenta corriente", label: "Cuenta Corriente" },
];

export const STATUS_CIVIL = [
  { value: "soltero", label: "Soltero" },
  { value: "casado", label: "Casado" },
  { value: "viudo", label: "Viudo" },
];

export const PERSON_TYPES = [
  { value: "persona natural", label: "Persona Natural" },
  { value: "persona jurídica", label: "Persona Jurídica" },
];

export const ACCOUNT_TYPES_SAF = [
  {
    codigo: "1",
    descripcion: "Fondos de Inversión ",
  },
  {
    codigo: "2",
    descripcion: "Fondos Mutuos",
  },
  {
    codigo: "3",
    descripcion: "Ambos",
  },
];

export const RELATIONSHIPS = [
  { value: "category 1", label: "Categoria 1" },
  { value: "category 2", label: "Categoria 2" },
  { value: "category 3", label: "Categoria 3" },
  { value: "category 4", label: "Categoria 4" },
];

export const ADDRESS_TYPES: Record<string, string[]> = {
  "A.H.": ["ASENT.H", "A.H", "ASENTAMIENTO HUMANO"],
  "AV.": ["AV", "AVENIDA"],
  "CA.": ["CA", "CALLE"],
  "JR.": ["JR", "JIRON"],
  "PSJ.": ["PSJ", "PJ", "PASAJE"],
  "U.V.": ["U.V", "UNIDAD VECINAL"],
};

export const LINKAGE_DATA_TYPES = [
  {
    value: "1",
    label: "Por vinculación familiar",
  },
  {
    value: "3",
    label: "Por Participación en Persona/ente jurídico",
  },
  // {
  // 	value: "3",
  // 	label: "Ambos",
  // }
];

export const DOCUMENT_TYPES_JURIDICAL = [
  {
    label: "RUC",
    value: "6",
  },
  {
    label: "OTRO",
    value: "4",
  },
];
