import { CustomCheckbox } from "@ui/Atoms/CustomCheckbox/CustomCheckbox"
import { IFilterColumn } from "../interface/asistentes.interface"

export const LIMIT_ELEMENTS_LOTE_WEBINAR = 30;
export const LIMIT_ELEMENTS_LOTE_MAILING = 50;

export const INITIAL_VALUES_ASISTENTES_FILTERS = {
  anio: null,
  asambleaConvId: null,
  fechaAsamblea: ''
}

export const HEADERCOL_REGISTRANTES_TABLE = [
  {
    id: "actionZoom",
    width: "90px",
    content: ({
      toggleSelectAllRows,
      checkedValue,
      data,
    }: IFilterColumn) => (
      <div className="flex items-center justify-center gap-x-2">
        <CustomCheckbox
          onChange={() => toggleSelectAllRows(data)}
          checked={checkedValue}
        />
      </div>
    )
  },
  {
    id: "regId",
    label: "ID Registro",
    width: "110px"
  },
  {
    id: "nombres",
    label: "Nombres",
    width: "200px"
  },
  {
    id: "apellidos",
    label: "Apellidos",
    width: "200px"
  },
  {
    id: "rol",
    label: "Rol",
    width: "130px"
  },
  {
    id: "nroDoc",
    label: "Nro. Documento",
    width: "120px"
  },
  {
    id: "email",
    label: "Email",
    width: "200px"
  },
  {
    id: "cuotas",
    label: "Cuotas",
    width: "100px"
  },
  {
    id: "participacion",
    label: "% Participación",
    width: "130px"
  },
  {
    id: "enlaceWebinar",
    label: "Enlace Webinar",
    width: "100px"
  },
  {
    id: "actionSend",
    width: "90px",
    content: ({
      toggleSelectEnvioAllRows,
      checkedValue,
      data,
    }: IFilterColumn) => (
      <div className="flex items-center justify-center gap-x-2">
        <span>Enviar Invitación</span>
        <CustomCheckbox
          onChange={() => toggleSelectEnvioAllRows(data)}
          checked={checkedValue}
        />
      </div>
    )
  },
  {
    id: "fecEnvioEmail",
    label: "Fecha Último Envío",
    width: "160px"
  },
  {
    id: "editar",
    label: "Editar",
    width: "110px"
  }
]