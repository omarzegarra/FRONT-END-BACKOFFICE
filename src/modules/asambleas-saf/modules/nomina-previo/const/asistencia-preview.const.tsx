import { CustomCheckbox } from "@ui/Atoms/CustomCheckbox/CustomCheckbox"
import { IFilterColumn } from "../interface/asistencia-prev.interface"

export const LIMIT_ELEMENTS_LOTE_PREVIEW = 50;

export const INITIAL_VALUES_ASISTENCIA_PREVIEW = {
  anio: null,
      fondo: '',
      fechaAsamblea: '',
      nroDocumento: '',
      statusRegister: 'T'
}

export const HEADERCOL_ASISTENCIA_PREV_TABLE = [
  {
    id: "action",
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
    id: "rol",
    label: "Rol",
    width: "150px"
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
    id: "codSaf",
    label: "Código SAF",
    width: "90px"
  },
  {
    id: "tipoCliente",
    label: "Tipo Cliente",
    width: "150px"
  },
  {
    id: "tipoCuenta",
    label: "Tipo Cuenta",
    width: "150px"
  },
  {
    id: "cuotas",
    label: "Cuotas",
    width: "90px"
  },
  {
    id: "participacion",
    label: "% Participación",
    width: "130px"
  },
  {
    id: "representacion",
    label: "Representación",
    width: "300px"
  },
  {
    id: "registro_asistencia",
    label: "Registrado",
    width: "110px"
  }
]

export const ROL_TYPES = {
  CLIENT: 'Cliente',
    CDV: 'Miembro CDV',
    STAFF: 'Soporte SAF',
    REP_FUNCTIONARY: 'Rep. Funcionario',
    REP_OTHER: 'Rep. Otros'
}

export const OPTIONS_STATUS_REGISTER = [
  {
    label: 'Todos',
    value: 'T'
  },
  {
    label: 'Registrados',
    value:  'S'
  },
  {
    label: 'Pendientes',
    value: 'N'
  }
]