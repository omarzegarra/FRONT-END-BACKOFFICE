import * as yup from 'yup';

export const cronogramaSchema = yup.object().shape({
    patrimonio: yup.string().required('Patrimonio es requerido'),
    cliente: yup.string().required('Cliente es requerido'),
    moneda: yup.string().required('Moneda es requerida'),
    monedaObligacion: yup.string().required('Moneda de obligación es requerida'),
    numCronograma: yup.string().when('opcionFecha', {
        is: (val: string) => val === 'Nro_Dias',
        then: schema => schema.required('Número dias es requerido'),
        otherwise: schema => schema.notRequired()
    }),
    nroBonos: yup.string().required('Número de bonos es requerido'),
    tipoPorcentaje: yup.string().required('Tipo de porcentaje es requerido'),
    fechaInicio: yup.string().required('Fecha de inicio es requerida'),
    porcentaje: yup.string().required('Porcentaje es requerido'),
    plazo: yup.string().required('Plazo es requerido'),
    montoEmision: yup.string().required('Monto de emisión es requerido'),
    comisionAdministracion: yup.string().required('Comisión de administración es requerida'),
    montoAmortizacion: yup.string().required('Monto de amortización es requerido'),
    periodoInicioAmortizacion: yup.string().required('Período de inicio amortización es requerido'),
    periodicidad: yup.string().required('Periodicidad es requerida'),
    opcionFecha: yup.string().required('Opción de fecha es requerida'),
    tipoCronograma: yup.string().required('Tipo de cronograma es requerido'),
    diaFijo: yup.string().when('opcionFecha', {
        is: (val: string) => val === 'Fijo',
        then: schema => schema.required('Día fijo es requerido'),
        otherwise: schema => schema.notRequired()
    }),
    incluirGracia: yup.boolean(),
    cantidadPeriodosGracia: yup.string().when('incluirGracia', {
        is: true,
        then: schema => schema.required('Cantidad de periodos de gracia es requerida'),
        otherwise: schema => schema.notRequired()
    }),
    habilitarMontoFijo: yup.boolean(),
    // Nuevos campos para anexos
    incluirAnexos: yup.boolean(),
    monedaAnexos: yup.string().when('incluirAnexos', {
        is: true,
        then: schema => schema.required('Moneda de anexos es requerida'),
        otherwise: schema => schema.notRequired()
    }),
    netoDesembolsar: yup.string().when('incluirAnexos', {
        is: true,
        then: schema => schema.required('Neto a desembolsar es requerido'),
        otherwise: schema => schema.notRequired()
    }),
    gb: yup.string().when('incluirAnexos', {
        is: true,
        then: schema => schema.required('GB es requerido'),
        otherwise: schema => schema.notRequired()
    }),
    comFinan: yup.string().when('incluirAnexos', {
        is: true,
        then: schema => schema.required('Com. Finan. es requerida'),
        otherwise: schema => schema.notRequired()
    }),
    comFinanPlat: yup.string().when('incluirAnexos', {
        is: true,
        then: schema => schema.required('Com. Finan. Plat. es requerida'),
        otherwise: schema => schema.notRequired()
    }),
    comNotaria: yup.string().when('incluirAnexos', {
        is: true,
        then: schema => schema.required('Com. Notaria es requerida'),
        otherwise: schema => schema.notRequired()
    }),
    comCbSi: yup.string().when('incluirAnexos', {
        is: true,
        then: schema => schema.required('Com. CB SI es requerida'),
        otherwise: schema => schema.notRequired()
    }),
    comEstruc: yup.string().when('incluirAnexos', {
        is: true,
        then: schema => schema.required('Com. Estruc. es requerida'),
        otherwise: schema => schema.notRequired()
    }),
    igvAnexos: yup.string().when('incluirAnexos', {
        is: true,
        then: schema => schema.required('IGV es requerido'),
        otherwise: schema => schema.notRequired()
    }),
    comOtros: yup.string().when('incluirAnexos', {
        is: true,
        then: schema => schema.required('Com. Otros es requerida'),
        otherwise: schema => schema.notRequired()
    }),
    // Nuevos campos para tipo Coril
    amortizacionConstante: yup.boolean(),
    interesConstante: yup.boolean(),
    cuotaConstante: yup.boolean(),
});

export type CronogramaSchema = yup.InferType<typeof cronogramaSchema>;