export const FILTERS_DINAMICA_CONTABLE_DEFAULT = {
    transacciones: "",
    moneda: "",
    patrimonio: ""
};

export const NUEVA_TRANSACCION_DEFAULT = {
    transaccion: "",
    cuenta: "",
    tipoCuenta: "",
    banco: "",
    parametro: "",
    acumuladorMovimiento: ""
};

export const COLUMNS_TRANSACCIONES = [
    { key: "trx", label: "Código", width: 150 },
    { key: "descripcion", label: "Descripción", width: 350 },
    { key: "moneda",      label: "Moneda",  width: 120 },
    { key: "accion", label: "Acción", width: 150 }
];

export const COLUMNS_LISTA = [
    { key: "trx", label: "Código" },
    { key: "descripcion", label: "Descripción" },
    { key: "moneda", label: "Moneda" },
    { key: "libreria", label: "Librería" },
];

export const COLUMNS_BASE = [
    { key: "trx", label: "Código" },
    { key: "descripcion", label: "Descripción" },
    { key: "moneda", label: "Moneda" },
];

export const COLUMNS_COMPARACION = [
    { key: "trx", label: "Código" },
    { key: "descripcion", label: "Descripción" },
    { key: "moneda", label: "Moneda" },
    { key: "libreria", label: "Librería" },
    { key: "estado", label: "Estado" },
];