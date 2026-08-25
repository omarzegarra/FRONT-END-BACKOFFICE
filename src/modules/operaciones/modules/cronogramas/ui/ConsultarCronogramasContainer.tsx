'use client';

import { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import Select from 'react-select';
import { getPatrimonios, consultarCronograma, exportarCronogramaExcel, exportarCronogramaPDF, getCronogramaIdsByPatrimonio, cambiarEstadoCronograma } from '../../../services/cronogramas.service';
import {
    PatrimonioOption,
    ConsultaFormData,
    ConsultaCronogramaResponse,
    CronogramaDetalle
} from '../../../interfaces/cronogramas.interface';
import { useAuthStore } from '@global/store/auth/useAuthStore';
import { useOperacionesPermissions } from '../../../hooks/useOperacionesPermissions';
import { CronogramasNavigation } from './CronogramasNavigation';

// Schema de validación para consulta
const consultaSchema = yup.object({
    patrimonio: yup.string().required('Seleccione un patrimonio'),
    idCronograma: yup.string().required('Ingrese el número de cronograma')
});

// Schema de validación para aprobación
const aprobacionSchema = yup.object({
    emision: yup.string().required('Ingrese la emisión').min(1, 'La emisión es requerida'),
    tipoIntermediario: yup.string().required('Seleccione el tipo de intermediario'),
    intermediario: yup.string().when('tipoIntermediario', {
        is: 'TERCERO',
        then: (schema) => schema.required('Ingrese el intermediario'),
        otherwise: (schema) => schema.optional()
    })
});

type ConsultaSchema = yup.InferType<typeof consultaSchema>;
type AprobacionSchema = yup.InferType<typeof aprobacionSchema>;

export const ConsultarCronogramasContainer = () => {
    const [patrimonios, setPatrimonios] = useState<PatrimonioOption[]>([]);
    const [cronogramaIds, setCronogramaIds] = useState<number[]>([]);
    const [loadingIds, setLoadingIds] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitMessage, setSubmitMessage] = useState<string>('');
    const [cronogramaData, setCronogramaData] = useState<ConsultaCronogramaResponse | null>(null);
    const [isExportingPDF, setIsExportingPDF] = useState(false);
    const [isExportingExcel, setIsExportingExcel] = useState(false);
    const [ultimaConsulta, setUltimaConsulta] = useState<{ patrimonio: number; idCronograma: number } | null>(null);
    const [isApproving, setIsApproving] = useState(false);
    const [showAprobacionModal, setShowAprobacionModal] = useState(false);
    const [emisionAprobacion, setEmisionAprobacion] = useState<string>('');
    const [tipoIntermediarioSeleccionado, setTipoIntermediarioSeleccionado] = useState<string>('');
    const [intermediarioAprobacion, setIntermediarioAprobacion] = useState<string>('');

    // Obtener usuario logueado
    const userCode = useAuthStore((state) => state.code);

    // Verificar permisos de aprobación desde el store
    const { hasApprovalPermission, isLoading: isLoadingPermissions } = useOperacionesPermissions();

    // Formulario de aprobación
    const aprobacionForm = useForm<AprobacionSchema>({
        resolver: yupResolver(aprobacionSchema),
        defaultValues: {
            emision: '',
            tipoIntermediario: '',
            intermediario: ''
        }
    });

    const { control, handleSubmit, reset, watch, formState: { errors } } = useForm<ConsultaSchema>({
        resolver: yupResolver(consultaSchema),
        defaultValues: {
            patrimonio: '',
            idCronograma: ''
        }
    });

    const selectedPatrimonio = watch('patrimonio');

    // Cargar patrimonios
    useEffect(() => {
        const loadPatrimonios = async () => {
            try {
                setIsLoading(true);
                console.log('📊 Cargando patrimonios...');
                const data = await getPatrimonios();
                console.log('✅ Patrimonios cargados:', data);
                setPatrimonios(data);
            } catch (error) {
                console.error('❌ Error cargando patrimonios:', error);
                setPatrimonios([]);
            } finally {
                setIsLoading(false);
            }
        };

        loadPatrimonios();
    }, []);

    // Cargar IDs de cronogramas cuando se selecciona un patrimonio
    useEffect(() => {
        const loadCronogramaIds = async () => {
            if (!selectedPatrimonio) {
                setCronogramaIds([]);
                return;
            }

            try {
                setLoadingIds(true);
                console.log('🔍 Cargando IDs para patrimonio:', selectedPatrimonio);
                const ids = await getCronogramaIdsByPatrimonio(parseInt(selectedPatrimonio));
                console.log('✅ IDs cargados:', ids);
                setCronogramaIds(ids);
            } catch (error) {
                console.error('❌ Error cargando IDs:', error);
                setCronogramaIds([]);
            } finally {
                setLoadingIds(false);
            }
        };

        loadCronogramaIds();
    }, [selectedPatrimonio]);

    const onSubmit = async (data: ConsultaSchema) => {
        console.log('🔍 Consultando cronograma:', data);
        setIsSubmitting(true);
        setSubmitMessage('');
        setCronogramaData(null);

        try {
            const codigoPatrimonio = parseInt(data.patrimonio || '0');
            const idCronograma = parseInt(data.idCronograma || '0');

            const response = await consultarCronograma(codigoPatrimonio, idCronograma);
            console.log('✅ Cronograma consultado:', response);

            if (response.exito) {
                // Limpiar mensaje (solo mostrar errores)
                setSubmitMessage('');
                setCronogramaData(response);
                // Guardar datos para las exportaciones
                setUltimaConsulta({ patrimonio: codigoPatrimonio, idCronograma });
            } else {
                setSubmitMessage(response.mensaje || 'Error al consultar el cronograma.');
                setUltimaConsulta(null);
            }
        } catch (error: any) {
            console.error('❌ Error al consultar cronograma:', error);
            setSubmitMessage(error?.mensaje || 'Error al consultar el cronograma. Intente nuevamente.');
            setUltimaConsulta(null);
        } finally {
            setIsSubmitting(false);
        }
    };

    // Función para aprobar cronograma
    const handleAprobarCronograma = async () => {
        // Limpiar todos los campos del formulario
        setEmisionAprobacion('');
        setTipoIntermediarioSeleccionado('');
        setIntermediarioAprobacion('');
        aprobacionForm.clearErrors();
        aprobacionForm.reset();
        setShowAprobacionModal(true);
    };

    const handleConfirmarAprobacion = async () => {
        // Validación
        if (!emisionAprobacion.trim()) {
            setSubmitMessage('Ingrese la emisión');
            return;
        }
        if (!tipoIntermediarioSeleccionado) {
            setSubmitMessage('Seleccione el tipo de intermediario');
            return;
        }
        if (tipoIntermediarioSeleccionado === 'TERCERO' && !intermediarioAprobacion.trim()) {
            setSubmitMessage('Ingrese el intermediario');
            return;
        }

        if (!cronogramaData || !ultimaConsulta) return;

        setIsApproving(true);
        try {
            console.log('✅ Aprobando cronograma con datos:', {
                emision: emisionAprobacion,
                tipoIntermediario: tipoIntermediarioSeleccionado,
                intermediario: intermediarioAprobacion
            });

            // Construir el payload según los requerimientos
            const payload = {
                codPatrim: ultimaConsulta.patrimonio,
                idCronograma: ultimaConsulta.idCronograma,
                nuevoEstado: 1, // 1 = Aprobado
                usuarioModificacion: userCode || 'USRWEB00',
                glsa02: emisionAprobacion,
                ttra02: tipoIntermediarioSeleccionado,
                terc02: tipoIntermediarioSeleccionado === 'TERCERO' ? intermediarioAprobacion : ''
            };

            console.log('📊 Payload para cambiar estado:', payload);

            await cambiarEstadoCronograma(payload);
            console.log('✅ Respuesta cambiar estado recibida');

            // Recargar el cronograma para obtener el estado actualizado
            console.log('🔄 Recargando datos del cronograma...');
            const updatedData = await consultarCronograma(ultimaConsulta.patrimonio, ultimaConsulta.idCronograma);
            console.log('📊 Datos recargados:', updatedData);

            setCronogramaData(updatedData);
            setSubmitMessage('¡Cronograma aprobado exitosamente!');
            setShowAprobacionModal(false);
            setEmisionAprobacion('');
            setTipoIntermediarioSeleccionado('');
            setIntermediarioAprobacion('');
        } catch (error: any) {
            console.error('❌ Error aprobando cronograma:', error);
            setSubmitMessage('Error al aprobar el cronograma. Intente nuevamente.');
        } finally {
            setIsApproving(false);
        }
    };

    // Función para exportar a Excel
    const onExportarExcel = async () => {
        if (!ultimaConsulta) return;

        setIsExportingExcel(true);
        try {
            console.log('📊 Exportando cronograma a Excel...');
            const blob = await exportarCronogramaExcel(ultimaConsulta.patrimonio, ultimaConsulta.idCronograma);

            // Crear enlace de descarga
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `cronograma_${ultimaConsulta.idCronograma}.xlsx`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);

            console.log('✅ Archivo Excel descargado exitosamente');
        } catch (error: any) {
            console.error('❌ Error exportando a Excel:', error);
            setSubmitMessage('Error al exportar a Excel. Intente nuevamente.');
        } finally {
            setIsExportingExcel(false);
        }
    };

    // Función para exportar a PDF
    const onExportarPDF = async () => {
        if (!ultimaConsulta) return;

        setIsExportingPDF(true);
        try {
            console.log('📄 Exportando cronograma a PDF...');
            const blob = await exportarCronogramaPDF(ultimaConsulta.patrimonio, ultimaConsulta.idCronograma);

            // Crear enlace de descarga
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `cronograma_${ultimaConsulta.idCronograma}.pdf`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);

            console.log('✅ Archivo PDF descargado exitosamente');
        } catch (error: any) {
            console.error('❌ Error exportando a PDF:', error);
            setSubmitMessage('Error al exportar a PDF. Intente nuevamente.');
        } finally {
            setIsExportingPDF(false);
        }
    };

    const formatDate = (dateString: string): string => {
        // Agregar tiempo para evitar problemas de zona horaria y obtener la fecha correcta
        const date = new Date(dateString + 'T12:00:00'); // Usar mediodía para evitar desfases
        return date.toLocaleDateString('es-PE', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    };

    const getTipoMonedaDisplay = (tipo: string): string => {
        return tipo === '01' ? 'S/' : 'US$';
    };

    // Función para obtener la fecha del período 0 (fecha de inicio)
    const getFechaInicio = (detalle: any[]): string => {
        const periodo0 = detalle?.find(item => item.periodo === 0);
        if (periodo0 && periodo0.fecha) {
            // Formatear fecha en formato dd/mm/yyyy
            const date = new Date(periodo0.fecha + 'T12:00:00');
            const day = date.getDate().toString().padStart(2, '0');
            const month = (date.getMonth() + 1).toString().padStart(2, '0');
            const year = date.getFullYear();
            return `${day}/${month}/${year}`;
        }
        return 'No disponible';
    };

    // Función para calcular totales de las columnas numéricas
    const calcularTotales = () => {
        if (!cronogramaData?.detalle) {
            return {
                amortizacion: 0,
                interes: 0,
                totalObligacion: 0,
                comisionAdministracion: 0,
                igv: 0,
                total: 0
            };
        }

        return cronogramaData.detalle.reduce((totales, item) => ({
            amortizacion: totales.amortizacion + Number(item.amortizacion || 0),
            interes: totales.interes + Number(item.interes || 0),
            totalObligacion: totales.totalObligacion + Number(item.totalObligacion || 0),
            comisionAdministracion: totales.comisionAdministracion + Number(item.comisionAdministracion || 0),
            igv: totales.igv + Number(item.igv || 0),
            total: totales.total + Number(item.total || 0)
        }), {
            amortizacion: 0,
            interes: 0,
            totalObligacion: 0,
            comisionAdministracion: 0,
            igv: 0,
            total: 0
        });
    };

    return (
        <div className="w-full min-h-screen bg-[#F3F3FA]">
            {/* <CronogramasNavigation /> */}
            <div className="w-full p-6">
                <div className="bg-white rounded-[10px] p-8 shadow-sm border border-[#E8E9EF]">
                    <div className="mb-6 flex justify-between items-start">
                        <div>
                            <h2 className="text-2xl font-bold text-[#14205B] mb-2">Consultar Cronograma</h2>
                            <p className="text-gray-500">Completa los datos para realizar la búsqueda</p>
                        </div>
                    </div>

                    {/* Formulario de consulta */}
                    <form onSubmit={handleSubmit(onSubmit)} className='bg-[#F8F9FA] p-6 rounded-lg'>
                        <div className='grid grid-cols-1 md:grid-cols-3 gap-4 items-end mb-6'>
                            {/* Patrimonio */}
                            <div>
                                <label className='block text-sm font-medium text-gray-700 mb-2'>Seleccione Patrimonio</label>
                                <Controller
                                    name='patrimonio'
                                    control={control}
                                    render={({ field }) => (
                                        <Select
                                            {...field}
                                            options={patrimonios}
                                            isLoading={isLoading}
                                            isSearchable={true}
                                            placeholder='-- Seleccione --'
                                            onChange={option => field.onChange(option?.value)}
                                            value={patrimonios.find(opt => opt.value === field.value) || null}
                                            styles={{
                                                menu: (provided) => ({ ...provided, zIndex: 20 }),
                                                control: (provided) => ({
                                                    ...provided,
                                                    minHeight: '42px',
                                                    borderRadius: '6px',
                                                    borderColor: '#D1D5DB'
                                                })
                                            }}
                                        />
                                    )}
                                />
                                {errors.patrimonio && (
                                    <span className="text-red-500 text-xs mt-1 block">{errors.patrimonio.message}</span>
                                )}
                            </div>

                            {/* ID Cronograma */}
                            <div>
                                <label className='block text-sm font-medium text-gray-700 mb-2'>Número de Cronograma</label>
                                <Controller
                                    name='idCronograma'
                                    control={control}
                                    render={({ field }) => (
                                        <Select
                                            {...field}
                                            placeholder='-- Seleccione --'
                                            options={cronogramaIds.map(id => ({ value: id.toString(), label: id.toString() }))}
                                            isLoading={loadingIds}
                                            isDisabled={loadingIds || !selectedPatrimonio}
                                            isSearchable={true}
                                            onChange={option => field.onChange(option?.value)}
                                            value={cronogramaIds.map(id => ({ value: id.toString(), label: id.toString() })).find(opt => opt.value === field.value) || null}
                                            styles={{
                                                menu: (provided) => ({ ...provided, zIndex: 20 }),
                                                control: (provided) => ({
                                                    ...provided,
                                                    minHeight: '42px',
                                                    borderRadius: '6px',
                                                    borderColor: '#D1D5DB'
                                                })
                                            }}
                                        />
                                    )}
                                />
                                {errors.idCronograma && (
                                    <span className="text-red-500 text-xs mt-1 block">{errors.idCronograma.message}</span>
                                )}
                            </div>

                            {/* Botón Consultar */}
                            <div>
                                <button
                                    type='submit'
                                    disabled={isSubmitting}
                                    className='w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200'
                                >
                                    {isSubmitting ? 'Consultando...' : 'Consultar'}
                                </button>
                            </div>
                        </div>
                    </form>

                    {/* Mensaje sin permisos de aprobación - estilo de la imagen */}
                    {cronogramaData?.cabecera?.estado === 0 && !hasApprovalPermission && (
                        <div className='mx-6 mb-4 bg-yellow-50 border border-yellow-200 rounded-md p-3'>
                            <div className='flex items-center'>
                                <div className='w-5 h-5 bg-yellow-400 rounded-full flex items-center justify-center mr-3'>
                                    <span className='text-yellow-800 text-xs font-bold'>!</span>
                                </div>
                                <span className='text-yellow-800 text-sm'>Sin permisos de aprobación</span>
                            </div>
                        </div>
                    )}

                    {/* Mensaje de resultado */}
                    {submitMessage && (
                        <div className='mx-6 mb-4'>
                            <div className={`p-3 rounded-md ${submitMessage.includes('exitosamente') || submitMessage.includes('aprobado')
                                ? 'bg-green-50 border border-green-200 text-green-700'
                                : 'bg-red-50 border border-red-200 text-red-700'
                                }`}>
                                <div className='flex items-center'>
                                    <span className='mr-2'>
                                        {submitMessage.includes('exitosamente') || submitMessage.includes('aprobado') ? '✅' : '❌'}
                                    </span>
                                    {submitMessage}
                                </div>
                            </div>
                        </div>
                    )}

                {/* Vista del cronograma consultado */}
                {cronogramaData && cronogramaData.exito && (
                    <div className='mt-6 border-t border-gray-200 pt-6'>
                        {/* Header con estado y botones de exportación - estilo de la imagen */}
                        <div className='py-4 flex justify-between items-center'>
                            <div className='flex items-center space-x-4'>
                                <div className='flex items-center space-x-2'>
                                    <span className='text-sm font-medium text-gray-700'>Estado del cronograma:</span>
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${cronogramaData.cabecera.estado === 1
                                        ? 'bg-green-100 text-green-800'
                                        : 'bg-yellow-100 text-yellow-800'
                                        }`}>
                                        {cronogramaData.cabecera.estado === 1 ? 'Aprobado' : 'Pendiente'}
                                    </span>
                                </div>

                                {/* Botón Aprobar - solo si está pendiente y tiene permisos */}
                                {cronogramaData.cabecera.estado === 0 && hasApprovalPermission && (
                                    <button
                                        type='button'
                                        onClick={handleAprobarCronograma}
                                        disabled={isApproving}
                                        className='px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:bg-gray-400 transition-colors duration-200 text-sm font-medium'
                                    >
                                        {isApproving ? 'Aprobando...' : 'APROBAR'}
                                    </button>
                                )}
                            </div>

                            <div className='flex space-x-2'>
                            <button
                                type='button'
                                onClick={onExportarPDF}
                                disabled={isExportingPDF}
                                className='flex items-center space-x-2 px-4 py-2 border border-blue-600 text-blue-600 rounded-md hover:bg-blue-50 transition-colors duration-200 disabled:opacity-50 text-sm'
                            >
                                <svg className='w-4 h-4' fill='currentColor' viewBox='0 0 20 20'>
                                    <path fillRule='evenodd' d='M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z' clipRule='evenodd' />
                                </svg>
                                <span>{isExportingPDF ? 'Exportando...' : 'Exportar PDF'}</span>
                            </button>

                            <button
                                type='button'
                                onClick={onExportarExcel}
                                disabled={isExportingExcel}
                                className='flex items-center space-x-2 px-4 py-2 border border-blue-600 text-blue-600 rounded-md hover:bg-blue-50 transition-colors duration-200 disabled:opacity-50 text-sm'
                            >
                                <svg className='w-4 h-4' fill='currentColor' viewBox='0 0 20 20'>
                                    <path fillRule='evenodd' d='M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z' clipRule='evenodd' />
                                </svg>
                                <span>{isExportingExcel ? 'Exportando...' : 'Exportar Excel'}</span>
                            </button>
                        </div>
                    </div>

                    {/* Título del cronograma - estilo de la imagen */}
                    <div className='px-6 py-4 text-center border-gray-100'>
                        <h3 className='text-xl font-bold text-blue-600 mb-2'>Cronograma de Pagos</h3>
                        <p className='text-gray-700 text-sm'>
                            {cronogramaData.cabecera.codigoPatrimonio} - {cronogramaData.cabecera.patrimonio} - D.LEG. N° {cronogramaData.cabecera.id}, no inscrito en la SMV, dirigido -{cronogramaData.cabecera.codigoCliente}
                        </p>
                        <p className='text-blue-600 text-sm font-medium mt-1'>
                            {cronogramaData.cabecera.codigoCliente} - {cronogramaData.cabecera.nombreCliente}
                        </p>
                    </div>

                    {/* Información de la cabecera - formato imagen 1 */}
                    <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6 max-w-7xl mx-auto">
                        <div className="max-w-5xl mx-auto">
                            <div className="grid grid-cols-[1fr_auto] gap-x-24">

                                <div className="space-y-3">
                                    <div className="flex gap-2">
                                        <span className="text-blue-800 font-medium">Monto de emisión:</span>
                                        <span className="font-semibold text-gray-900">
                                            {getTipoMonedaDisplay(cronogramaData.cabecera.tipoMoneda)} {cronogramaData.cabecera.montoEmision.toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                        </span>
                                    </div>

                                    <div className="flex gap-2">
                                        <span className="text-blue-800 font-medium">Valor Nominal:</span>
                                        <span className="font-semibold text-gray-900">
                                            {getTipoMonedaDisplay(cronogramaData.cabecera.tipoMoneda)} {cronogramaData.cabecera.valorNominal.toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                        </span>
                                    </div>

                                    <div className="flex gap-2">
                                        <span className="text-blue-800 font-medium">Cantidad de bonos:</span>
                                        <span className="font-semibold text-gray-900">
                                            {cronogramaData.cabecera.cantidadBonos}
                                        </span>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex gap-2">
                                        <span className="text-blue-800 font-medium">Plazo en períodos:</span>
                                        <span className="font-semibold text-gray-900">
                                            {cronogramaData.cabecera.numeroPeriodos}
                                        </span>
                                    </div>

                                    <div className="flex gap-2">
                                        <span className="text-blue-800 font-medium">{cronogramaData.cabecera.tipo}:</span>
                                        <span className="font-semibold text-gray-900">
                                            {cronogramaData.cabecera.porcentaje.toFixed(2)}%
                                        </span>
                                    </div>

                                    <div className="flex gap-2">
                                        <span className="text-blue-800 font-medium">Fecha Inicio:</span>
                                        <span className="font-semibold text-gray-900">
                                            {getFechaInicio(cronogramaData.detalle)}
                                        </span>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>



                    {/* Tabla del cronograma - colores claros y orden correcto */}
                    <div className='overflow-x-auto bg-white'>
                        <table className='w-full border-collapse rounded-xl overflow-hidden'>
                            <thead>
                                <tr className='border border-gray-100 rounded-xl bg-sky-50 text-blue-900 text-sm'>
                                    <th className='border-gray-100 px-3 py-2 text-center font-medium'>Período</th>
                                    <th className='border-gray-100 px-3 py-2 text-center font-medium'>Fecha</th>
                                    <th className='border-gray-100 px-3 py-2 text-center font-medium'>Capital</th>
                                    <th className='border-gray-100 px-3 py-2 text-center font-medium'>Amortización</th>
                                    <th className='border-gray-100 px-3 py-2 text-center font-medium'>Intereses</th>
                                    <th className='border-gray-100 px-3 py-2 text-center font-medium'>Total</th>
                                    {cronogramaData.detalle?.some(item => item.comisionAdministracion > 0) && (
                                        <>
                                            <th className='border-gray-100 px-3 py-2 text-center font-medium'>Comisión Adm</th>
                                            <th className='border-gray-100 px-3 py-2 text-center font-medium'>IGV</th>
                                            <th className='border-gray-100 px-3 py-2 text-center font-medium'>Total Comi</th>
                                        </>
                                    )}
                                </tr>
                            </thead>
                            <tbody className='text-sm bg-white'>
                                {cronogramaData.detalle?.map((item, index) => (
                                    <tr key={index} className='bg-white hover:bg-gray-50'>
                                        <td className='border border-gray-100 px-3 py-2 text-center font-medium text-blue-800'>
                                            {item.periodo}
                                        </td>
                                        <td className='border border-gray-100 px-3 py-2 text-center'>
                                            {formatDate(item.fecha)}
                                        </td>
                                        <td className='border border-gray-100 px-3 py-2 text-right'>
                                            {getTipoMonedaDisplay(cronogramaData.cabecera.tipoMoneda)} {item.montp.toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                        </td>
                                        <td className='border border-gray-100 px-3 py-2 text-right'>
                                            {getTipoMonedaDisplay(cronogramaData.cabecera.tipoMoneda)} {item.amortizacion.toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                        </td>
                                        <td className='border border-gray-100 px-3 py-2 text-right'>
                                            {getTipoMonedaDisplay(cronogramaData.cabecera.tipoMoneda)} {item.interes.toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                        </td>
                                        <td className='border border-gray-100 px-3 py-2 text-right font-medium'>
                                            {getTipoMonedaDisplay(cronogramaData.cabecera.tipoMoneda)} {(item.amortizacion + item.interes).toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                        </td>
                                        {cronogramaData.detalle?.some(item => item.comisionAdministracion > 0) && (
                                            <>
                                                <td className='border border-gray-100 px-3 py-2 text-right'>
                                                    {getTipoMonedaDisplay(cronogramaData.cabecera.tipoMonedaObligacion)} {item.comisionAdministracion.toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                                </td>
                                                <td className='border border-gray-100 px-3 py-2 text-right'>
                                                    {getTipoMonedaDisplay(cronogramaData.cabecera.tipoMonedaObligacion)} {item.igv.toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                                </td>
                                                <td className='border border-gray-100 px-3 py-2 text-right font-medium'>
                                                    {getTipoMonedaDisplay(cronogramaData.cabecera.tipoMonedaObligacion)} {(item.comisionAdministracion + item.igv).toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                                </td>
                                            </>
                                        )}
                                    </tr>
                                ))}

                                {/* Fila de totales */}
                                {cronogramaData.detalle && cronogramaData.detalle.length > 0 && (() => {
                                    const totales = calcularTotales();
                                    return (
                                        <tr className='bg-gray-100 font-semibold'>
                                            <td className='border border-gray-100 px-3 py-2 text-center' colSpan={2}>TOTALES</td>
                                            <td className='border border-gray-100 px-3 py-2 text-right'>-</td>
                                            <td className='border border-gray-100 px-3 py-2 text-right'>
                                                {getTipoMonedaDisplay(cronogramaData.cabecera.tipoMoneda)} {totales.amortizacion.toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                            </td>
                                            <td className='border border-gray-100 px-3 py-2 text-right'>
                                                {getTipoMonedaDisplay(cronogramaData.cabecera.tipoMoneda)} {totales.interes.toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                            </td>
                                            <td className='border border-gray-100 px-3 py-2 text-right'>
                                                {getTipoMonedaDisplay(cronogramaData.cabecera.tipoMoneda)} {(totales.amortizacion + totales.interes).toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                            </td>
                                            {cronogramaData.detalle?.some(item => item.comisionAdministracion > 0) && (
                                                <>
                                                    <td className='border border-gray-100 px-3 py-2 text-right'>
                                                        {getTipoMonedaDisplay(cronogramaData.cabecera.tipoMonedaObligacion)} {totales.comisionAdministracion.toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                                    </td>
                                                    <td className='border border-gray-100 px-3 py-2 text-right'>
                                                        {getTipoMonedaDisplay(cronogramaData.cabecera.tipoMonedaObligacion)} {totales.igv.toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                                    </td>
                                                    <td className='border border-gray-100 px-3 py-2 text-right'>
                                                        {getTipoMonedaDisplay(cronogramaData.cabecera.tipoMonedaObligacion)} {(totales.comisionAdministracion + totales.igv).toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                                    </td>
                                                </>
                                            )}
                                        </tr>
                                    );
                                })()}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Modal de Aprobación */}
            {showAprobacionModal && (
                <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4'>
                    <div className='bg-white rounded-lg shadow-lg max-w-md w-full'>
                        <div className='flex justify-between items-center p-6 border-b'>
                            <h3 className='text-xl font-semibold text-gray-800'>Datos de Patrimonio</h3>
                            <button
                                onClick={() => {
                                    setShowAprobacionModal(false);
                                    aprobacionForm.reset();
                                    setEmisionAprobacion('');
                                    setTipoIntermediarioSeleccionado('');
                                    setIntermediarioAprobacion('');
                                }}
                                className='text-gray-500 hover:text-gray-700 text-2xl'
                            >
                                ×
                            </button>
                        </div>

                        <div className='p-6 space-y-4'>
                            {/* Patrimonio - lectura */}
                            <div>
                                <label className='block text-sm font-medium text-gray-700 mb-1'>Patrimonio</label>
                                <input
                                    type="text"
                                    className='w-full border border-gray-300 rounded-md px-3 py-2 bg-gray-100 text-gray-700'
                                    value={cronogramaData?.cabecera?.patrimonio || ''}
                                    readOnly
                                />
                                <p className='text-xs text-gray-500 mt-1'>Requerido</p>
                            </div>

                            {/* Emisión */}
                            <div>
                                <label className='block text-sm font-medium text-gray-700 mb-1'>Emisión</label>
                                <input
                                    type="text"
                                    placeholder="Emisión"
                                    value={emisionAprobacion}
                                    onChange={(e) => setEmisionAprobacion(e.target.value)}
                                    className='w-full border border-gray-300 rounded-md px-3 py-2 text-gray-700 placeholder-gray-400'
                                />
                                {emisionAprobacion === '' && showAprobacionModal && (
                                    <p className='text-xs text-red-500 mt-1'>Requerido</p>
                                )}
                            </div>

                            {/* Tipo de Intermediario */}
                            <div>
                                <label className='block text-sm font-medium text-gray-700 mb-2'>Tipo de Intermediario</label>
                                <select
                                    autoComplete="off"
                                    value={tipoIntermediarioSeleccionado}
                                    onChange={(e) => setTipoIntermediarioSeleccionado(e.target.value)}
                                    className='w-full border border-gray-300 rounded-md px-3 py-2 text-gray-700 bg-white'
                                >
                                    <option value="">-- Seleccione --</option>
                                    <option value="SAB">SAB</option>
                                    <option value="TERCERO">TERCERO</option>
                                </select>
                                {tipoIntermediarioSeleccionado === '' && showAprobacionModal && (
                                    <p className='text-xs text-red-500 mt-1'>Requerido</p>
                                )}
                            </div>

                            {/* Intermediario - Solo si selecciona TERCERO */}
                            {tipoIntermediarioSeleccionado === 'TERCERO' && (
                                <div>
                                    <label className='block text-sm font-medium text-gray-700 mb-1'>Intermediario</label>
                                    <input
                                        type="text"
                                        placeholder="Intermediario"
                                        value={intermediarioAprobacion}
                                        onChange={(e) => setIntermediarioAprobacion(e.target.value)}
                                        className='w-full border border-gray-300 rounded-md px-3 py-2 text-gray-700 placeholder-gray-400'
                                    />
                                    {intermediarioAprobacion === '' && tipoIntermediarioSeleccionado === 'TERCERO' && (
                                        <p className='text-xs text-red-500 mt-1'>Requerido</p>
                                    )}
                                </div>
                            )}

                            {/* Botones */}
                            <div className='flex gap-3 justify-end pt-4'>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowAprobacionModal(false);
                                        setEmisionAprobacion('');
                                        setTipoIntermediarioSeleccionado('');
                                        setIntermediarioAprobacion('');
                                    }}
                                    className='px-4 py-2 text-gray-600 border border-gray-300 rounded hover:bg-gray-50'
                                >
                                    Cancelar
                                </button>
                                <button
                                    type="button"
                                    onClick={handleConfirmarAprobacion}
                                    disabled={isApproving}
                                    className='px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400'
                                >
                                    {isApproving ? 'Aprobando...' : 'Confirmar'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
                </div>
            </div>
        </div>
    );
};