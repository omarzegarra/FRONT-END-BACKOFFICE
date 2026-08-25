import { Option } from "@ui/Atoms/ExtendableSelect/ExtendableSelect"

export const DEFAULT_AGENDA_ITEMS_FILTER = {
  year: new Date().getFullYear(),
  fundCode: "0"
}


export const TABLE_AGENDA_POINTS_COLUMNS = [
  {
    id: "año",
    label: "Año",
    width: "180px"
  },
  {
    id: "descripcion",
    label: "Descripción",
    width: "300px"
  },
  {
    id: "tipoQuorum",
    label: "Tipo de Quórum",
    width: "180px"
  },
  {
    id: "derechoSep",
    label: "¿Derecho de Separación?",
    width: "150px"
  },
  {
    id: "finalizada",
    label: "Finalizada",
    width: "150px"
  },
  {
    id: "acciones",
    label: "Acciones",
    width: "220px"
  }
]

export const DEFAULT_VALUES_PUNTO_AGENDA = {
  year: "",
  description: "",
  quorumType: "",
  fundCodes: [] ,
}

export const QUORUM_TYPES: Option[] = [
  { label: "Simple", value: "1" },
  { label: "Calificado", value: "2" },
]