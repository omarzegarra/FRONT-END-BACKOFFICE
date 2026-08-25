import dayjs from "dayjs"

export const tabScheduleOptions = [
    {
        label: "Simulación Opción 1",
        value: "1"
    },
    {
        label: "Simulación Opción 2",
        value: "2"
    }
]

export const SIMULATOR_ACTIONS = {
    PRINT: 'P',
    SIMULATE: 'C'
}

export const PERSON_TYPE = {
    NATURAL: { 'ID': 'N', 'TEXT': "Persona Natural"},
    LEGAL_DOMICILE: { 'ID': 'JD', 'TEXT': "Persona Jurídica Domiciliada"},
    LEGAL_NO_DOMICILE: { 'ID': 'JN', 'TEXT': "Persona Jurídica no Domiciliada"},
}

export const SCHEDULE_TABLEHEADER_COLUMNS = [
    {
        label: "Fecha Corte",
        id: "1"
    },
    {
        label: "Fecha Pago",
        id: "2"
    },
    {
        label: "Inversión",
        id: "3"
    },
    {
        label: "Redención",
        id: "4"
    },
    {
        label: "Utilidad Generada",
        id: "5"
    },
    {
        label: "Retención",
        id: "6"
    },
    {
        label: "Neto Pagar",
        id: "7"
    }
]

export const personTypeOptions = [
    {
        label: PERSON_TYPE.NATURAL.TEXT,
        value: PERSON_TYPE.NATURAL.ID
    },
    {
        label: PERSON_TYPE.LEGAL_DOMICILE.TEXT,
        value: PERSON_TYPE.LEGAL_DOMICILE.ID
    },
    {
        label: PERSON_TYPE.LEGAL_NO_DOMICILE.TEXT,
        value: PERSON_TYPE.LEGAL_NO_DOMICILE.ID
    }
]

export const investmentTypeOptions = [
    {
        label: "1era Inversión",
        value: "1"
    },
    {
        label: "Inversión adicional",
        value: "2"
    }
]

export const INITIAL_VALUES_SIMULATOR_FILTERS = {
    investmentFund: "",
    investmentDate: dayjs().format("YYYY-MM-DD"),
    personType: "",
    invAmount: "",
    investmentType: "1",
    currency: "",
    periodicity: "",
    clientCode: ""
}

export const HOLIDAY_DISABLED_DATES = [
    dayjs('2024-01-01'),
    dayjs('2024-05-01'),
    dayjs('2024-06-07'),
    dayjs('2024-06-29'),
    dayjs('2024-07-23'),
    dayjs('2024-07-28'),
    dayjs('2024-07-29'),
    dayjs('2024-08-06'),
    dayjs('2024-08-30'),
    dayjs('2024-10-08'),
    dayjs('2024-11-01'),
    dayjs('2024-12-08'),
    dayjs('2024-12-09'),
    dayjs('2024-12-25'),
    dayjs('2025-01-01'),
    dayjs('2025-03-29'),
    dayjs('2025-05-01'),
    dayjs('2025-06-07'),
    dayjs('2025-06-29'),
    dayjs('2025-07-23'),
    dayjs('2025-07-28'),
    dayjs('2025-07-29'),
    dayjs('2025-08-06'),
    dayjs('2025-08-30'),
    dayjs('2025-10-08'),
    dayjs('2025-11-01'),
    dayjs('2025-12-08'),
    dayjs('2025-12-09'),
    dayjs('2025-12-25')
];