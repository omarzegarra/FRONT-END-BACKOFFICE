import dayjs from "dayjs";

export const INITIAL_VALUES_SETUPASAMBLEA_FILTERS = {
    anio: dayjs().year(),
    fondo: "",
    fechaAsamblea: ""
}

export const INITIAL_VALUES_PAGINATION = {
    page: 1,
    size: 10
}

export const HEADERCOL_ASAMBLEAS_TABLE = [
    {
        id: "action",
        label: "Acción",
        width: "120px",
        colSpan: 1,
        rowSpan: 2
    },
    {
        id: "codFon",
        label: "Código",
        width: "100px",
        colSpan: 1,
        rowSpan: 2
    },
    {
        id: "nomFondo",
        label: "Fondo",
        width: "190px",
        colSpan: 1,
        rowSpan: 2
    },
    {
        id: "estado",
        label: "Estado",
        width: "200px",
        colSpan: 1,
        rowSpan: 2
    },
    {
        id: "anio",
        label: "Año",
        width: "100px",
        colSpan: 1,
        rowSpan: 2
    },
    {
        id: "fecAviso",
        label: "Fecha Aviso Convocatoria",
        width: "180px",
        colSpan: 1,
        rowSpan: 2
    },
    {
        id: "tipoQuorum",
        label: "Tipo Quórum",
        width: "120px",
        colSpan: 1,
        rowSpan: 2
    },
    {
        id: "primeraConv",
        label: "Primera Convocatoria",
        width: "540px",
        colSpan: 3,
        rowSpan: 1
    },
    {
        id: "segundaConv",
        label: "Segunda Convocatoria",
        width: "540px",
        colSpan: 3,
        rowSpan: 1
    },
    {
        id: "fechaUltCierre",
        label: "Fecha Último Cierre",
        width: "170px",
        colSpan: 1,
        rowSpan: 2
    },
    {
        id: "quorum",
        label: "Quórum",
        width: "120px",
        colSpan: 1,
        rowSpan: 2
    },
    {
        id: "nroConvFinal",
        label: "Nro. de Convocatoria Finalizada",
        width: "140px",
        colSpan: 1,
        rowSpan: 2
    }
]

export const HEADERCOL_ASAMBLEAS_TABLE_S2 = [
    {
        id: "fechaConv1",
        label: "Fecha",
        width: "180px",
        colSpan: 1,
        rowSpan: 1
    },
    {
        id: "mcdv1",
        label: "Miembro CDV",
        width: "180px",
        colSpan: 1,
        rowSpan: 1
    },
    {
        id: "quorumBase1",
        label: "Q. Base",
        width: "180px",
        colSpan: 1,
        rowSpan: 1
    },
    {
        id: "fechaConv2",
        label: "Fecha",
        width: "180px",
        colSpan: 1,
        rowSpan: 1
    },
    {
        id: "mcdv2",
        label: "Miembro CDV",
        width: "180px",
        colSpan: 1,
        rowSpan: 1
    },
    {
        id: "quorumBase2",
        label: "Q. Base",
        width: "180px",
        colSpan: 1,
        rowSpan: 1
    }
]

export const HEADERCOL_ASAMBLEA_CARGA_TABLE = [
    {
        id: "fila",
        label: "Fila",
        width: "50px"
    },
    {
        id: "estado",
        label: "Estado",
        width: "100px"
    },
    {
        id: "fondo",
        label: "Fondo",
        width: "100px"
    },
    {
        id: "observ",
        label: "Observaciones",
        width: "500px"
    },
]

export const INITIAL_VALUES_ASAMBLEA_FORM = {
    anio: dayjs().year(),
    fondo: "",
    fechaAvisoConv: "",
    miembroCdv1: null,
    miembroCdv2: null,
    fechaAsamblea1: "",
    fechaAsamblea2: "",
    horaAsamblea1: "",
    horaAsamblea2: "",
    estado: "",
    nroConvFinal: ""
}

export const NAME_ASAMBLEA_TEMPLATE_XLS = 'carga_asambleas_XXXX.xlsx'

export const ASAMBLEA_STATES = {
    "FINALIZADA": { "ID": 3, "TEXT": "FINALIZADA" },
    "PENDIENTE": { "ID": 1, "TEXT": "PENDIENTE" },
    "EN_PROCESO": { "ID": 2, "TEXT": "EN PROCESO" }
}