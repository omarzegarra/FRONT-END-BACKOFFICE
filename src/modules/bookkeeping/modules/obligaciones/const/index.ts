import { Option } from "../interface/obligaciones.interface";

export const companyInitial: Option[] = [
    { value: "0", label: "Seleccione empresa..." }
];

export const FILTERS_OBLIGACIONES_DEFAULT = {
    company: "0",
    tipoObligacion: "",
    estado: "",
    fechaDesde: "",
    fechaHasta: "",
};

export const ESTADOS_OBLIGACIONES: Option[] = [
    { value: "", label: "Todos los estados" },
    { value: "PENDIENTE", label: "Pendiente" },
    { value: "VIGENTE", label: "Vigente" },
    { value: "ANULADO", label: "Anulado" },
    { value: "REEMPLAZADO", label: "Reemplazado" },
];

export const TIPOS_OBLIGACIONES: Option[] = [
    { value: "", label: "Todos los tipos" },
    { value: "TRIBUTARIA", label: "Tributaria" },
    { value: "LABORAL", label: "Laboral" },
    { value: "COMERCIAL", label: "Comercial" },
    { value: "FINANCIERA", label: "Financiera" },
];