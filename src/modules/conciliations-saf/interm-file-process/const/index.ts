
export const SETUP_TAB = {
  CARGA_INICIAL: { ID: '1', TEXT: '1. Carga Inicial', },
  ERRORES: { ID: '2', TEXT: '2. Inconsistencias en AS-400', },
}


export const TABLE_CARGA_INICIAL_COLUMNS = [
  {
    id: "codFon",
    label: "Código de Fondo",
    width: "120px"
  },
  {
    id: "nombreFondo",
    label: "Nombre del Fondo",
    width: "120px"
  },
  {
    id: "isin",
    label: "Código ISIN",
    width: "120px"
  },
  {
    id: "codInterm",
    label: "Código del Intermediario",
    width: "120px"
  },
  {
    id: "nombreInterm",
    label: "Nombre del Intermediario",
    width: "120px"
  },
  {
    id: "cantRegistro",
    label: "Cantidad de Registro",
    width: "120px"
  },
  {
    id: "cantError",
    label: "Cantidad de Errores",
    width: "120px"
  },
]

export const TABLE_ERROR_FILES_COLUMNS = [
  {
    id: "codInterm",
    label: "Código de Intermediario",
    width: "120px"
  },
  {
    id: "isin",
    label: "Código ISIN",
    width: "120px"
  },
  {
    id: "nombreFondo",
    label: "Nombre del Fondo",
    width: "120px"
  },
  {
    id: "rut",
    label: "Código RUT",
    width: "120px"
  },
  {
    id: "participe",
    label: "Partícipe",
    width: "120px"
  },
  {
    id: "cavali",
    label: "Cavali",
    width: "120px"
  },
  {
    id: "error",
    label: "Errores",
    width: "120px"
  },
]