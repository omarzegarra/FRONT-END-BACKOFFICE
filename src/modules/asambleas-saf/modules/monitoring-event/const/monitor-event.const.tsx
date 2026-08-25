
export const INIT_VALUES_MONITOR_EVENT_FILTERS = {
  anio: '',
  convocatoriaId: '',
  requiredQuorum: '',
  currentQuorum: '',
  registranteId: ''
}

export const INIT_VALUES_CONV_SELECTED = {
  idConvocation: 0,
  description: '',
  fundCloseDate: '',
  fundCode: 0
}

export const ASISTENCIA_STATUS_TEXT_STYLES = {
  "OUT": "#AB1B10",
  "WARNING": "#E3BE00", 
  "IN": "#12AC59"   
}

export const ASISTENCIA_STATUS_BG_STYLES = {
  "OUT": "#fdeaea",
  "WARNING": "#FEFFD3",   
  "IN": "#E7F7EE"   
}

export const STATUS_ASISTANT_ZOOM_OPTIONS = [
  {
    label: 'IN',
    value: 'IN'
  },
  {
    label: 'OUT',
    value: 'OUT'
  },
  {
    label: 'WARNING',
    value: 'WARNING'
  },
  {
    label: 'ATTENDED',
    value: 'ATTENDED'
  }
]

export const HEADERCOL_MONITORING_TABLE = [
  {
    id: "idRegistro",
    label: "ID Registro",
    width: "100px"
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
    width: "120px"
  },
  {
    id: "nroDoc",
    label: "Nro. de Documento",
    width: "120px"
  },
  {
    id: "email",
    label: "Email",
    width: "120px"
  },
  {
    id: "cuotas",
    label: "Cuotas",
    width: "110px"
  },
  {
    id: "participacion",
    label: "% Participación",
    width: "115px"
  },
  {
    id: "estado",
    label: "Estado",
    width: "120px"
  },
  {
    id: "updAsistencia",
    label: "Actualizar Asistencia",
    width: "120px"
  },
  {
    id: "fechaEvento",
    label: "Fecha Evento",
    width: "110px"
  }
]