export const ESTADOS_PROVISIONES = [
    { value: '', label: 'Todos' },
    { value: 'retenido', label: 'Retenido' },
    { value: 'pendiente', label: 'Pendiente' },
    { value: 'liberado', label: 'Liberado' },
    { value: 'rechazado', label: 'Rechazado' },
    { value: 'vencido', label: 'Vencido' },
];

export const MONEDAS = [
    { value: 'PEN', label: 'Soles' },
    { value: 'USD', label: 'Dólares' }
];

export const CONCEPTOS_PROVISIONES = [
    { value: 'gastos-notariales', label: 'Provisión por gastos notariales y registrales' },
    { value: 'gastos-bancarios', label: 'Provisión por gastos bancarios.' },
    { value: 'pago-obligaciones', label: 'Provisión para pago de obligaciones.' },
    { value: 'comision-estructuracion', label: 'Provisión por comisión de estructuración' },
    { value: 'conceptos-varios', label: 'Provisión por conceptos varios (editable)' }
];

export const ORIGINADORES = [
    { value: 'grupo-corfid', label: 'Grupo Corfid' },
    { value: 'banco-azteca', label: 'Banco Azteca' },
    { value: 'interbank', label: 'Interbank' },
    { value: 'bcp', label: 'BCP' },
    { value: 'scotiabank', label: 'Scotiabank' }
];

export const PROVISIONES_TABLE_COLUMNS = [
    { id: 'fechaRegistro', label: 'Fecha de registro', width: '150px' },
    { id: 'cuentaOrigen', label: 'Cuenta de origen', width: '200px' },
    { id: 'concepto', label: 'Concepto', width: '200px' },
    { id: 'moneda', label: 'Moneda', width: '100px' },
    { id: 'monto', label: 'Monto', width: '150px' },
    { id: 'documento', label: 'Documento', width: '150px' },
    { id: 'estado', label: 'Estado', width: '120px' },
    { id: 'acciones', label: 'Acciones', width: '120px' }
];