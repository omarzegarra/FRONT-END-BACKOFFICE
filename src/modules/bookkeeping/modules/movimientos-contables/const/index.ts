export const FILTERS_MOVIMIENTOS_CONTABLES_DEFAULT = {
    patrimonio: "",
    anio: "",
    mes: "",
    dia: "",
    comprobante: "",
    transacciones: ""
};

export const MODAL_EJECUTAR_MOTOR_CONTABLE_DEFAULT = {
    patrimonio: "",
    transaccion: "",
    moneda: undefined,
    referencia: undefined,
    descripcion: "",
    tipoCambio: 1
};

export const MODAL_REGISTRAR_MOVIMIENTO_CONTABLE_DEFAULT = {
    patrimonio: "",
    transaccion: "",
    moneda: undefined,
    referencia: undefined,
    descripcion: "",
    tipoCambio: 1
};

export const ANIO = [
    { label: "2020", value: "2020"},
    { label: "2021", value: "2021"},
    { label: "2022", value: "2022"},
    { label: "2023", value: "2023"},
    { label: "2024", value: "2024"},
    { label: "2025", value: "2025"},
    { label: "2026", value: "2026"},
    { label: "2027", value: "2027"},
    { label: "2028", value: "2028"},
    { label: "2029", value: "2029"},
    { label: "2030", value: "2030"},
    { label: "2031", value: "2031"},
    { label: "2032", value: "2032"},
    { label: "2033", value: "2033"}
];

export const MES = [
    { label: "ENERO", value: "1"},
    { label: "FEBRERO", value: "2"},
    { label: "MARZO", value: "3"},
    { label: "ABRIL", value: "4"},
    { label: "MAYO", value: "5"},
    { label: "JUNIO", value: "6"},
    { label: "JULIO", value: "7"},
    { label: "AGOSTO", value: "8"},
    { label: "SETIEMBRE", value: "9"},
    { label: "OCTUBRE", value: "10"},
    { label: "NOVIEMBRE", value: "11"}, 
    { label: "DICIEMBRE", value: "12"}
];

export const TRANSACCIONES = [
    { label: "TEST", value: "1"}
];

export const DIAS = Array.from({ length: 31 }, (_, i) => ({
    label: String(i + 1).padStart(2, "0"),
    value: String(i + 1)
}));