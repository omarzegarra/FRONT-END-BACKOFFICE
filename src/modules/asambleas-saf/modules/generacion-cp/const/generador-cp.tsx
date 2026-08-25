import dayjs from "dayjs";
import { IFilterColumn } from "../interface/generador-cp.interface";
import { CustomCheckbox } from "@ui/Atoms/CustomCheckbox/CustomCheckbox";

export const INITIAL_VALUES_GENFILTERS_CP = {
  anio: dayjs().year(),
  funcionario: "",
  fechaCierre: dayjs().format('YYYY-MM-DD'),
  cliente: "",
  fondo: "",
  estado: "",
  user: ""
}

export const HEADERCOL_GENCARTAPODER_TABLE = [
  {
    id: "action",
    width: "95px",
    label: "Generar CP",
    content: ({
      toggleSelectAllRows,
      checkedValue,
      data,
    }: IFilterColumn) => (
      <div className="flex items-center justify-center gap-x-2">
        <span>Generar CP</span>

        <CustomCheckbox
          onChange={() => toggleSelectAllRows(data)}
          checked={checkedValue}
        />
      </div>
    )

  },
  {
    id: "anio",
    label: "Año Asamblea",
    width: "90px"
  },
  {
    id: "codSaf",
    label: "Cod. SAF",
    width: "70px"
  },
  {
    id: "cliente",
    label: "Partícipe",
    width: "190px"
  },
  {
    id: "fondo",
    label: "Fondo",
    width: "190px"
  },
  {
    id: "participacion",
    label: "Participación",
    width: "110px"
  },
  {
    id: "cartaPoder",
    label: "Carta Poder",
    width: "130px"
  },
  {
    id: "actionSign",
    width: "80px",
    label: "Enviar Firma CP",
    content: ({
      toggleSelectFirmaAllRows,
      checkedValue,
      data,
    }: IFilterColumn) => (
      <div className="flex items-center justify-center gap-x-2">
        <span>Enviar Firma</span>

        <CustomCheckbox
          onChange={() => toggleSelectFirmaAllRows(data)}
          checked={checkedValue}
        />
      </div>
    )

  },
  {
    id: "link_firma",
    label: "Link Firma",
    width: "80px"
  },
  {
    id: "estado",
    label: "Estado",
    width: "140px"
  },
  {
    id: "enable_quorum",
    label: "Aplica Quórum",
    width: "150px"
  }
]

export const STATES_CARTAPODER = {
  PENDING: { ID: "1", TEXT: "PENDIENTE" },
  GENERATED: { ID: "2", TEXT: "GENERADO" },
  SIGNED: { ID: "3", TEXT: "FIRMADO" },
  PEND_SIGNATURE: { ID: "4", TEXT: "PROCESO FIRMA" }
}

export const TIPO_FIRMA = {
  DIGITAL: "2",
  MANUAL: "1"
}

export const STATES_LOTE_CP = {
  PENDING: {ID: "1", TEXT: "Pendiente"},
  FINISHED: {ID: "2", TEXT: "Finalizado"},
}