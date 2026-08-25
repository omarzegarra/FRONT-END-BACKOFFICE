'use client';

import { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import Select from 'react-select';
import { getPatrimonios, consultarCronograma, modificarFechaPeriodo, amortizacionPrepago, amortizarPeriodo, getCronogramaIdsByPatrimonio } from '../../../services/cronogramas.service';
import {
    PatrimonioOption,
    ConsultaCronogramaResponse,
    CronogramaDetalle
} from '../../../interfaces/cronogramas.interface';
import { useAuthStore } from '@global/store/auth/useAuthStore';
import { CronogramasNavigation } from './CronogramasNavigation';
import { CalendarIcon } from '@heroicons/react/24/outline';

// Schema de validación para modificar fecha
const modificarFechaSchema = yup.object({
    patrimonio: yup.string().required('Seleccione un patrimonio'),
    idCronograma: yup.string().required('Ingrese el número de cronograma'),
    periodoModificar: yup.number().required('Seleccione el periodo a modificar').min(1, 'Debe seleccionar un periodo válido'),
    nuevaFecha: yup.string().required('Ingrese la nueva fecha')
});

// Schema de validación para amortización prepago
const amortizacionSchema = yup.object({
    patrimonio: yup.string().required('Seleccione un patrimonio'),
    idCronograma: yup.string().required('Ingrese el número de cronograma'),
    montoPrepago: yup.number().required('Ingrese el monto del prepago').min(1, 'El monto debe ser mayor a 0'),
    tipoReprogramacion: yup.string().required('Seleccione el tipo de reprogramación').oneOf(['mantener_cuota', 'mantener_tiempo'], 'Tipo de reprogramación inválido')
});

// Schema de validación para amortización por periodo
const amortizacionPeriodoSchema = yup.object({
    monedaAmortizacion: yup.string().required('Seleccione la moneda'),
    montoAmortizacion: yup.number().required('Ingrese el monto').min(1, 'El monto debe ser mayor a 0'),
    tipoReduccion: yup.number().required('Seleccione el tipo de reducción').oneOf([1, 2], 'Tipo inválido')
});

// Schema específico para el modal de modificar fecha
const modalModificarFechaSchema = yup.object({
    nuevaFecha: yup.string().required('Ingrese la nueva fecha')
});

// Interface para el formulario del modal
interface ModalModificarFechaForm {
    nuevaFecha: string;
}

type ModificarFechaSchema = yup.InferType<typeof modificarFechaSchema>;
type AmortizacionSchema = yup.InferType<typeof amortizacionSchema>;
type AmortizacionPeriodoSchema = yup.InferType<typeof amortizacionPeriodoSchema>;
type ModalModificarFechaSchema = yup.InferType<typeof modalModificarFechaSchema>;

// Opciones de tipos de reprogramación
const tiposReprogramacion = [
    { value: 'mantener_cuota', label: 'Mantener Cuota (Reducir Tiempo)' },
    //{ value: 'mantener_tiempo', label: 'Mantener Tiempo (Reducir Cuota)' }
];

// Opciones de tipos de reducción
const tiposReduccion = [
    { value: 1, label: 'Reducir Capital' },
    //{ value: 2, label: 'Reducir Cuota' }
];

// Tipos de moneda para amortización
const tiposMoneda = [
    { value: '01', label: 'PEN - Soles' },
    { value: '02', label: 'USD - Dólares' }
];

export const ModificarCronogramasContainer = () => {
    const [patrimonios, setPatrimonios] = useState<PatrimonioOption[]>([]);
    const [cronogramaIds, setCronogramaIds] = useState<number[]>([]);
    const [loadingIds, setLoadingIds] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitMessage, setSubmitMessage] = useState<string>('');
    const [cronogramaData, setCronogramaData] = useState<ConsultaCronogramaResponse | null>(null);
    const [periodosOptions, setPeriodosOptions] = useState<{ value: number; label: string }[]>([]);
    const [cronogramaOriginal, setCronogramaOriginal] = useState<CronogramaDetalle[]>([]);
    const [cronogramaModificado, setCronogramaModificado] = useState<CronogramaDetalle[]>([]);
    const [tipoModificacion, setTipoModificacion] = useState<'fecha' | 'prepago'>('fecha');
    const [showAmortizacionModal, setShowAmortizacionModal] = useState(false);
    const [periodoSeleccionado, setPeriodoSeleccionado] = useState<number | null>(null);
    const [showModificarModal, setShowModificarModal] = useState(false);
    const [periodoAModificar, setPeriodoAModificar] = useState<number | null>(null);

    // Obtener usuario logueado
    const userCode = useAuthStore((state) => state.code);

    // Formulario para modificar fecha
    const fechaForm = useForm<ModificarFechaSchema>({
        resolver: yupResolver(modificarFechaSchema),
        defaultValues: {
            patrimonio: '',
            idCronograma: '',
            periodoModificar: 0,
            nuevaFecha: ''
        }
    });

    // Formulario para amortización prepago
    const prepagoForm = useForm<AmortizacionSchema>({
        resolver: yupResolver(amortizacionSchema),
        defaultValues: {
            patrimonio: '',
            idCronograma: '',
            montoPrepago: 0,
            tipoReprogramacion: ''
        }
    });

    // Formulario para el modal de modificar fecha
    const modalModificarForm = useForm<ModalModificarFechaSchema>({
        resolver: yupResolver(modalModificarFechaSchema),
        defaultValues: {
            nuevaFecha: ''
        }
    });

    // Formulario para amortización por periodo
    const amortizacionPeriodoForm = useForm<AmortizacionPeriodoSchema>({
        resolver: yupResolver(amortizacionPeriodoSchema),
        defaultValues: {
            monedaAmortizacion: '',
            montoAmortizacion: 0,
            tipoReduccion: 1
        }
    });

    const selectedPeriodo = fechaForm.watch('periodoModificar');
    const selectedPatrimonio = fechaForm.watch('patrimonio');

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
                fechaForm.setValue('idCronograma', '');
                return;
            }

            try {
                setLoadingIds(true);
                console.log('🔍 Cargando IDs para patrimonio:', selectedPatrimonio);
                const ids = await getCronogramaIdsByPatrimonio(parseInt(selectedPatrimonio));
                console.log('✅ IDs cargados:', ids);
                setCronogramaIds(ids);
                // Limpiar el ID seleccionado cuando cambia el patrimonio
                fechaForm.setValue('idCronograma', '');
            } catch (error) {
                console.error('❌ Error cargando IDs:', error);
                setCronogramaIds([]);
            } finally {
                setLoadingIds(false);
            }
        };

        loadCronogramaIds();
    }, [selectedPatrimonio]);

    // Sincronizar el patrimonio entre formularios
    useEffect(() => {
        const subscription = fechaForm.watch((value, { name }) => {
            if (name === 'patrimonio' && value.patrimonio) {
                prepagoForm.setValue('patrimonio', value.patrimonio);
            }
        });
        return () => subscription.unsubscribe();
    }, [fechaForm, prepagoForm]);

    const onBuscarCronograma = async () => {
        const patrimonio = fechaForm.getValues('patrimonio');
        const idCronograma = fechaForm.getValues('idCronograma');

        // Validar solo los campos necesarios para la búsqueda
        if (!patrimonio) {
            setSubmitMessage('Por favor seleccione un patrimonio.');
            return;
        }

        if (!idCronograma) {
            setSubmitMessage('Por favor ingrese el número de cronograma.');
            return;
        }

        console.log('🔍 Buscando cronograma para modificar:', { patrimonio, idCronograma });
        setIsSubmitting(true);
        setSubmitMessage('');
        setCronogramaData(null);
        setPeriodosOptions([]);

        try {
            const codigoPatrimonio = parseInt(patrimonio);
            const idCronogramaInt = parseInt(idCronograma);

            const response = await consultarCronograma(codigoPatrimonio, idCronogramaInt);
            console.log('✅ Cronograma encontrado:', response);

            if (response.exito) {
                setCronogramaData(response);
                setCronogramaOriginal([...response.detalle]);
                setCronogramaModificado([...response.detalle]);

                // Crear opciones de periodos
                const periodos = response.detalle.map(item => ({
                    value: item.periodo,
                    label: `Periodo ${item.periodo} - ${formatDate(item.fecha)}`
                }));
                setPeriodosOptions(periodos);

                // Sincronizar valores en ambos formularios
                prepagoForm.setValue('patrimonio', patrimonio);
                prepagoForm.setValue('idCronograma', idCronograma);

                // Limpiar mensaje (solo mostrar errores)
                setSubmitMessage('');
            } else {
                setSubmitMessage(response.mensaje || 'Cronograma no encontrado.');
            }
        } catch (error: any) {
            console.error('❌ Error buscando cronograma:', error);
            setSubmitMessage(error?.mensaje || 'Error al buscar el cronograma. Intente nuevamente.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const onModificarFecha = async (data: ModificarFechaSchema) => {
        console.log('📅 Modificando fecha del cronograma:', data);

        if (!cronogramaData || !cronogramaOriginal.length) {
            setSubmitMessage('No hay cronograma cargado para modificar.');
            return;
        }

        try {
            setIsSubmitting(true);
            setSubmitMessage('');

            // Verificar que tengamos los datos necesarios
            if (!cronogramaData?.cabecera?.codigoPatrimonio) {
                setSubmitMessage('Error: No se encontraron los datos del patrimonio. Consulte el cronograma primero.');
                return;
            }

            if (!userCode) {
                setSubmitMessage('Error: No se encontraron los datos del usuario.');
                return;
            }

            const response = await modificarFechaPeriodo({
                codigoPatrimonio: cronogramaData.cabecera.codigoPatrimonio,
                idCronograma: parseInt(data.idCronograma),
                periodo: data.periodoModificar,
                nuevaFecha: data.nuevaFecha,
                usuarioModificacion: userCode
            });

            if (response.exito) {
                setCronogramaModificado(response.detalle);
                setSubmitMessage('¡Fecha modificada exitosamente!');
            } else {
                setSubmitMessage(response.mensaje || 'Error al modificar la fecha.');
            }
        } catch (error: any) {
            console.error('❌ Error modificando fecha:', error);
            setSubmitMessage(error?.mensaje || 'Error al modificar la fecha. Intente nuevamente.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const onAmortizacionPrepago = async (data: AmortizacionSchema) => {
        console.log('💰 Procesando amortización prepago:', data);

        if (!cronogramaData || !cronogramaOriginal.length) {
            setSubmitMessage('No hay cronograma cargado para procesar.');
            return;
        }

        try {
            setIsSubmitting(true);
            setSubmitMessage('');

            const response = await amortizacionPrepago({
                idCronograma: parseInt(data.idCronograma),
                montoPrepago: data.montoPrepago,
                tipoReprogramacion: data.tipoReprogramacion as 'mantener_cuota' | 'mantener_tiempo'
            });

            if (response.exito) {
                setCronogramaModificado(response.detalle);
                setSubmitMessage('¡Amortización prepago procesada exitosamente!');
            } else {
                setSubmitMessage(response.mensaje || 'Error al procesar la amortización.');
            }
        } catch (error: any) {
            console.error('❌ Error procesando amortización prepago:', error);
            setSubmitMessage(error?.mensaje || 'Error al procesar la amortización. Intente nuevamente.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const onAbrirModificarModal = (periodo: number) => {
        setPeriodoAModificar(periodo);
        setShowModificarModal(true);
        modalModificarForm.reset({ nuevaFecha: '' });
    };

    const onCerrarModificarModal = () => {
        setShowModificarModal(false);
        setPeriodoAModificar(null);
        modalModificarForm.reset();
    };

    const onProcesarModificarFecha = async (data: ModalModificarFechaSchema) => {
        if (!cronogramaData || periodoAModificar === null) {
            setSubmitMessage('No hay período seleccionado para modificar.');
            return;
        }

        try {
            setIsSubmitting(true);
            setSubmitMessage('');

            // Verificar que tengamos los datos necesarios
            if (!cronogramaData?.cabecera?.codigoPatrimonio) {
                setSubmitMessage('Error: No se encontraron los datos del patrimonio. Consulte el cronograma primero.');
                return;
            }

            if (!userCode) {
                setSubmitMessage('Error: No se encontraron los datos del usuario.');
                return;
            }

            const response = await modificarFechaPeriodo({
                codigoPatrimonio: cronogramaData.cabecera.codigoPatrimonio,
                idCronograma: parseInt(fechaForm.getValues('idCronograma')),
                periodo: periodoAModificar,
                nuevaFecha: data.nuevaFecha,
                usuarioModificacion: userCode
            });

            if (response.exito) {
                setCronogramaModificado(response.detalle);
                setSubmitMessage('¡Fecha modificada exitosamente!');
                onCerrarModificarModal();
            } else {
                setSubmitMessage(response.mensaje || 'Error al modificar la fecha.');
            }
        } catch (error: any) {
            console.error('❌ Error modificando fecha:', error);
            setSubmitMessage(error?.mensaje || 'Error al modificar la fecha. Intente nuevamente.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const onAbrirAmortizacion = (periodo: number) => {
        setPeriodoSeleccionado(periodo);
        setShowAmortizacionModal(true);

        // Obtener la moneda de emisión del cronograma y configurarla por defecto
        const monedaEmision = cronogramaData?.cabecera?.tipoMoneda || '';

        // Reset form con la moneda de emisión pre-seleccionada
        amortizacionPeriodoForm.reset({
            monedaAmortizacion: monedaEmision,
            montoAmortizacion: 0,
            tipoReduccion: 1
        });
    };

    const onCerrarAmortizacion = () => {
        setShowAmortizacionModal(false);
        setPeriodoSeleccionado(null);
    };

    const onProcesarAmortizacionPeriodo = async (data: AmortizacionPeriodoSchema) => {
        if (!cronogramaData || periodoSeleccionado === null) {
            setSubmitMessage('No hay periodo seleccionado para amortizar.');
            return;
        }

        try {
            setIsSubmitting(true);
            setSubmitMessage('');

            // Llamar API para amortizar periodo específico
            const response = await amortizarPeriodo({
                codPatrim: cronogramaData.cabecera.codigoPatrimonio,
                idCronograma: parseInt(cronogramaData.cabecera.id.toString()),
                periodo: periodoSeleccionado,
                moneda: data.monedaAmortizacion,
                monto: data.montoAmortizacion,
                tipoReduccion: data.tipoReduccion,
                usuarioModificacion: userCode || 'USRWEB00'
            });

            if (response.exito) {
                setCronogramaModificado(response.detalle);
                setSubmitMessage('¡Amortización procesada exitosamente!');
                onCerrarAmortizacion();
            } else {
                setSubmitMessage(response.mensaje || 'Error al procesar la amortización.');
            }
        } catch (error: any) {
            console.error('❌ Error procesando amortización:', error);
            setSubmitMessage(error?.mensaje || 'Error al procesar la amortización. Intente nuevamente.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const getTipoMonedaDisplay = (codigo: string): string => {
        return codigo === '01' ? 'S/' : codigo === '02' ? '$' : codigo;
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

    const formatCurrency = (amount: number): string => {
        return new Intl.NumberFormat('es-PE', {
            style: 'currency',
            currency: 'PEN',
            minimumFractionDigits: 2
        }).format(amount);
    };

    // Función para calcular totales de las columnas numéricas - igual a ConsultarCronogramasContainer
    const calcularTotales = () => {
        const currentDetalle = cronogramaModificado.length > 0 ? cronogramaModificado : cronogramaData?.detalle;
        if (!currentDetalle) {
            return {
                amortizacion: 0,
                interes: 0,
                totalObligacion: 0,
                comisionAdministracion: 0,
                igv: 0,
                total: 0
            };
        }

        return currentDetalle.reduce((totales, item) => ({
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
        <div className='w-full min-h-screen bg-[#F3F3FA]'>
            {/* <CronogramasNavigation /> */}
            
            <div className='w-full p-6'>
                <div className='bg-white rounded-[10px] p-8 shadow-sm border border-[#E8E9EF]'>
                    <div className='mb-6'>
                        <h1 className='text-2xl font-bold text-[#14205B] mb-2'>Modificar Cronogramas</h1>
                        <p className='text-gray-500'>Seleccione el cronograma a modificar</p>
                    </div>

                {/* Formulario de búsqueda */}
                <div className='bg-[#F8F9FA] p-6 rounded-lg mb-6'>
                    <h2 className='text-lg font-semibold text-[#14205B] mb-4'>Buscar Cronograma</h2>
                    <div className='grid grid-cols-1 md:grid-cols-3 gap-6 items-end'>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Patrimonio</label>
                            <Controller
                                name='patrimonio'
                                control={fechaForm.control}
                                render={({ field }) => (
                                    <Select
                                        {...field}
                                        options={patrimonios}
                                        isLoading={isLoading}
                                        isSearchable={true}
                                        placeholder='-- Seleccione Patrimonio --'
                                        onChange={option => field.onChange(option?.value)}
                                        value={patrimonios.find(opt => opt.value === field.value) || null}
                                        styles={{
                                            menu: (provided) => ({ ...provided, zIndex: 20 }),
                                            control: (provided) => ({ ...provided, minHeight: '48px' })
                                        }}
                                    />
                                )}
                            />
                            {fechaForm.formState.errors.patrimonio && (
                                <span className="text-red-500 text-xs mt-1 block">{fechaForm.formState.errors.patrimonio.message}</span>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Número de Cronograma</label>
                            <Controller
                                name='idCronograma'
                                control={fechaForm.control}
                                render={({ field }) => (
                                    <Select
                                        {...field}
                                        options={cronogramaIds.map(id => ({ value: id.toString(), label: id.toString() }))}
                                        isLoading={loadingIds}
                                        isSearchable={true}
                                        placeholder={selectedPatrimonio ? 'Seleccione ID' : 'Seleccione patrimonio primero'}
                                        isDisabled={!selectedPatrimonio || loadingIds}
                                        onChange={option => field.onChange(option?.value)}
                                        value={cronogramaIds.map(id => ({ value: id.toString(), label: id.toString() })).find(opt => opt.value === field.value) || null}
                                        styles={{
                                            menu: (provided) => ({ ...provided, zIndex: 20 }),
                                            control: (provided) => ({ ...provided, minHeight: '48px' })
                                        }}
                                    />
                                )}
                            />
                            {fechaForm.formState.errors.idCronograma && (
                                <span className="text-red-500 text-xs mt-1 block">{fechaForm.formState.errors.idCronograma.message}</span>
                            )}
                        </div>

                        <div>
                            <button
                                type='button'
                                onClick={onBuscarCronograma}
                                disabled={isSubmitting}
                                className='w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200'
                            >
                                {isSubmitting ? 'Buscando...' : 'Buscar Cronograma'}
                            </button>
                        </div>
                    </div>
                </div>
                </div>

                {/* Selector de tipo de modificación */}
                {/*{cronogramaData && (
                    <div className='bg-[#F8F9FA] p-4 rounded-lg mb-4'>
                        <h2 className='text-lg font-semibold text-blue-400 mb-3'>Tipo de Modificación</h2>
                        <div className='flex space-x-4'>
                            <button
                                type='button'
                                onClick={() => setTipoModificacion('fecha')}
                                className={`px-6 py-3 rounded-lg font-medium transition-colors duration-200 ${tipoModificacion === 'fecha'
                                        ? 'bg-[#3498DB] text-white'
                                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                    }`}
                            >
                                📅 Modificar Fecha de Período
                            </button>
                            {/* Botón de Amortización Prepago oculto temporalmente
                            <button
                                type='button'
                                onClick={() => setTipoModificacion('prepago')}
                                className={`px-6 py-3 rounded-lg font-medium transition-colors duration-200 ${
                                    tipoModificacion === 'prepago'
                                        ? 'bg-[#3498DB] text-white'
                                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                }`}
                            >
                                💰 Amortización Prepago
                            </button>
                            
                        </div>
                    </div>
                )}*/}

                {/* Formulario de modificación de fecha */}
                {/*{cronogramaData && tipoModificacion === 'fecha' && (
                    <div id='modificar-fecha-form' className='bg-[#F8F9FA] p-6 rounded-lg mb-6 items-end'>
                        <h2 className='text-lg font-semibold text-blue-400 mb-4'>Modificar Fecha de Período</h2>
                        <form onSubmit={fechaForm.handleSubmit(onModificarFecha)} className='space-y-6'>
                            <div className='grid grid-cols-1 md:grid-cols-3 gap-6 items-end'>
                                <div className='flex items-end'>
                                    <div className='w-full'>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Período a Modificar</label>
                                        <Controller
                                            name='periodoModificar'
                                            control={fechaForm.control}
                                            render={({ field }) => (
                                                <Select
                                                    options={periodosOptions}
                                                    isSearchable={true}
                                                    placeholder='-- Seleccione Periodo --'
                                                    onChange={option => field.onChange(option?.value)}
                                                    value={periodosOptions.find(opt => opt.value === field.value) || null}
                                                    styles={{
                                                        menu: (provided) => ({ ...provided, zIndex: 20 }),
                                                        control: (provided) => ({ ...provided, minHeight: '48px' })
                                                    }}
                                                />
                                            )}
                                        />
                                        {fechaForm.formState.errors.periodoModificar && (
                                            <span className="text-red-500 text-xs mt-1 block">{fechaForm.formState.errors.periodoModificar.message}</span>
                                        )}
                                    </div>
                                </div>

                                <div className='flex items-end'>
                                    <div className='w-full'>
                                        <CustomDatePicker
                                            name='nuevaFecha'
                                            control={fechaForm.control}
                                            label='Nueva Fecha'
                                            width='100%'
                                            hasValidation
                                            errorMessage={fechaForm.formState.errors.nuevaFecha?.message}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <button
                                        type='submit'
                                        disabled={isSubmitting || !selectedPeriodo}
                                        className='w-full bg-[#2ECC71] hover:bg-[#27AE60] disabled:bg-gray-400 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200'
                                    >
                                        {isSubmitting ? 'Modificando...' : 'Modificar Fecha'}
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                )}*/}

                {/* Formulario de amortización prepago */}
                {cronogramaData && tipoModificacion === 'prepago' && (
                    <div className='bg-[#F8F9FA] p-6 rounded-lg mb-6'>
                        <h2 className='text-lg font-semibold text-blue-400 mb-4'>Amortización Prepago</h2>
                        <form onSubmit={prepagoForm.handleSubmit(onAmortizacionPrepago)} className='space-y-6'>
                            <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
                                <div>
                                    <CustomInput
                                        name='montoPrepago'
                                        control={prepagoForm.control}
                                        label='Monto del Prepago'
                                        placeholder='Ingrese monto del prepago'
                                        type='number'
                                        currencySymbol='S/.'
                                    />
                                    {prepagoForm.formState.errors.montoPrepago && (
                                        <span className="text-red-500 text-xs mt-1 block">{prepagoForm.formState.errors.montoPrepago.message}</span>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de Reprogramación</label>
                                    <Controller
                                        name='tipoReprogramacion'
                                        control={prepagoForm.control}
                                        render={({ field }) => (
                                            <Select
                                                options={tiposReprogramacion}
                                                isSearchable={false}
                                                placeholder='-- Seleccione Tipo --'
                                                onChange={option => field.onChange(option?.value)}
                                                value={tiposReprogramacion.find(opt => opt.value === field.value) || null}
                                                styles={{
                                                    menu: (provided) => ({ ...provided, zIndex: 20 }),
                                                    control: (provided) => ({ ...provided, minHeight: '48px' })
                                                }}
                                            />
                                        )}
                                    />
                                    {prepagoForm.formState.errors.tipoReprogramacion && (
                                        <span className="text-red-500 text-xs mt-1 block">{prepagoForm.formState.errors.tipoReprogramacion.message}</span>
                                    )}
                                </div>

                                <div className='flex items-end'>
                                    <button
                                        type='submit'
                                        disabled={isSubmitting}
                                        className='w-full bg-[#E67E22] hover:bg-[#D35400] disabled:bg-gray-400 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200'
                                    >
                                        {isSubmitting ? 'Procesando...' : 'Procesar Prepago'}
                                    </button>
                                </div>
                            </div>

                            {/* Información adicional sobre tipos de reprogramación */}
                            <div className='bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400'>
                                <h4 className='font-medium text-blue-800 mb-2'>Opciones de Reprogramación:</h4>
                                <ul className='text-sm text-blue-700 space-y-1'>
                                    <li>• <strong>Mantener Cuota (Reducir Tiempo):</strong> Se mantiene el valor de la cuota mensual, pero se reduce el número total de periodos.</li>
                                    <li>• <strong>Mantener Tiempo (Reducir Cuota):</strong> Se mantiene el número total de periodos, pero se reduce el valor de la cuota mensual.</li>
                                </ul>
                            </div>
                        </form>
                    </div>
                )}

                {/* Mensaje de resultado */}
                {submitMessage && (
                    <div className='mb-6'>
                        <div className={`p-4 rounded-lg border-l-4 ${submitMessage.includes('exitosamente')
                                ? 'bg-green-50 border-green-400 text-green-700'
                                : 'bg-red-50 border-red-400 text-red-700'
                            }`}>
                            <div className='flex items-center'>
                                <span className='font-medium'>
                                    {submitMessage.includes('exitosamente') ? '✅ ' : '❌ '}
                                    {submitMessage}
                                </span>
                            </div>
                        </div>
                    </div>
                )}

                {/* Información del Cronograma - Diseño idéntico a ConsultarCronogramasContainer */}
                {cronogramaData && (
                    <div className='bg-white rounded-[10px] border border-[#E8E9EF] shadow-sm overflow-hidden'>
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
                                        {(cronogramaModificado.length > 0 ? cronogramaModificado : cronogramaData.detalle)?.some(item => item.comisionAdministracion > 0) && (
                                            <>
                                                <th className='border-gray-100 px-3 py-2 text-center font-medium'>Comisión Adm</th>
                                                <th className='border-gray-100 px-3 py-2 text-center font-medium'>IGV</th>
                                                <th className='border-gray-100 px-3 py-2 text-center font-medium'>Total Comi</th>
                                            </>
                                        )}
                                        <th className='border-gray-100 px-3 py-2 text-center font-medium'>Acción</th>
                                    </tr>
                                </thead>
                                <tbody className='text-sm bg-white'>
                                    {(cronogramaModificado.length > 0 ? cronogramaModificado : cronogramaData.detalle)?.map((item, index) => (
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
                                            {(cronogramaModificado.length > 0 ? cronogramaModificado : cronogramaData.detalle)?.some(item => item.comisionAdministracion > 0) && (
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
                                            <td className='border border-gray-100 px-2 py-2 text-center'>
                                                {item.periodo > 0 && (
                                                    <div className='flex gap-1 justify-center'>
                                                        <button
                                                            onClick={() => onAbrirAmortizacion(item.periodo)}
                                                            className='px-2 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
                                                        >
                                                            Amortizar
                                                        </button>
                                                        <button
                                                            onClick={() => onAbrirModificarModal(item.periodo)}
                                                            className='flex items-center px-2 py-2 border border-blue-400 text-blue-400 rounded-lg hover:bg-blue-50 transition-colors disabled:opacity-50'
                                                        >
                                                            <CalendarIcon className="w-4 h-4" />
                                                            <span>Modificar</span>
                                                        </button>
                                                    </div>
                                                )}
                                            </td>
                                        </tr>
                                    ))}

                                    {/* Fila de totales */}
                                    {cronogramaData.detalle && cronogramaData.detalle.length > 0 && (() => {
                                        const totales = calcularTotales();
                                        const currentDetalle = cronogramaModificado.length > 0 ? cronogramaModificado : cronogramaData.detalle;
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
                                                {currentDetalle?.some(item => item.comisionAdministracion > 0) && (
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
                                                <td className='border border-gray-100 px-3 py-2 text-center'>
                                                    {/* Celda vacía para la columna de Acción */}
                                                </td>
                                            </tr>
                                        );
                                    })()}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Modal de Amortización */}
                {showAmortizacionModal && (
                    <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4'>
                        <div className='bg-white rounded-lg shadow-lg w-full max-w-md'>
                            <div className='p-6'>
                                <div className='flex justify-between items-center mb-4'>
                                    <h3 className='text-lg font-semibold text-gray-900'>
                                        Amortizar Período {periodoSeleccionado}
                                    </h3>
                                    <button
                                        onClick={onCerrarAmortizacion}
                                        className='text-gray-400 hover:text-gray-600 text-xl'
                                    >
                                        ×
                                    </button>
                                </div>

                                <form onSubmit={amortizacionPeriodoForm.handleSubmit(onProcesarAmortizacionPeriodo)} className='space-y-4'>
                                    {/* Moneda */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Moneda</label>
                                        <Controller
                                            name='monedaAmortizacion'
                                            control={amortizacionPeriodoForm.control}
                                            render={({ field }) => (
                                                <Select
                                                    options={tiposMoneda}
                                                    isSearchable={false}
                                                    isDisabled={true}
                                                    placeholder='-- Seleccione Moneda --'
                                                    onChange={option => field.onChange(option?.value)}
                                                    value={tiposMoneda.find(opt => opt.value === field.value) || null}
                                                    styles={{
                                                        menu: (provided) => ({ ...provided, zIndex: 50 }),
                                                        control: (provided) => ({ ...provided, minHeight: '40px' })
                                                    }}
                                                />
                                            )}
                                        />
                                        {amortizacionPeriodoForm.formState.errors.monedaAmortizacion && (
                                            <span className="text-red-500 text-xs mt-1 block">{amortizacionPeriodoForm.formState.errors.monedaAmortizacion.message}</span>
                                        )}
                                    </div>

                                    {/* Monto */}
                                    <div>
                                        <CustomInput
                                            name='montoAmortizacion'
                                            control={amortizacionPeriodoForm.control}
                                            label='Monto'
                                            placeholder='Ingrese el monto a amortizar'
                                            type='number'
                                            currencySymbol={amortizacionPeriodoForm.watch('monedaAmortizacion') === '01' ? 'S/.' : amortizacionPeriodoForm.watch('monedaAmortizacion') === '02' ? '$' : ''}
                                        />
                                        {amortizacionPeriodoForm.formState.errors.montoAmortizacion && (
                                            <span className="text-red-500 text-xs mt-1 block">{amortizacionPeriodoForm.formState.errors.montoAmortizacion.message}</span>
                                        )}
                                    </div>

                                    {/* Tipo de Reducción */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Tipo de Reducción</label>
                                        <div className='space-y-2'>
                                            {tiposReduccion.map(tipo => (
                                                <label key={tipo.value} className='flex items-center'>
                                                    <Controller
                                                        name='tipoReduccion'
                                                        control={amortizacionPeriodoForm.control}
                                                        render={({ field }) => (
                                                            <input
                                                                type='radio'
                                                                value={tipo.value}
                                                                checked={field.value === tipo.value}
                                                                onChange={() => field.onChange(tipo.value)}
                                                                className='mr-2'
                                                            />
                                                        )}
                                                    />
                                                    <span className='text-sm text-gray-700'>{tipo.label}</span>
                                                </label>
                                            ))}
                                        </div>
                                        {amortizacionPeriodoForm.formState.errors.tipoReduccion && (
                                            <span className="text-red-500 text-xs mt-1 block">{amortizacionPeriodoForm.formState.errors.tipoReduccion.message}</span>
                                        )}
                                    </div>

                                    {/* Botones */}
                                    <div className='flex justify-center space-x-4 pt-4'>
                                        <button
                                            type='button'
                                            onClick={onCerrarAmortizacion}
                                            className='px-10 py-3 border border-blue-400 text-blue-400 rounded-lg hover:bg-blue-50 transition-colors disabled:opacity-50'
                                        >
                                            Cancelar
                                        </button>
                                        <button
                                            type='submit'
                                            disabled={isSubmitting}
                                            className='px-10 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
                                        >
                                            {isSubmitting ? 'Procesando...' : 'Amortizar'}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                )}

                {/* Modal de Modificar Fecha */}
                {showModificarModal && (
                    <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4'>
                        <div className='bg-white rounded-lg shadow-lg w-full max-w-md'>
                            <div className='p-6'>
                                <div className='flex justify-between items-center mb-4'>
                                    <h3 className='text-lg font-semibold text-gray-900'>
                                        Modificar Fecha de Período {periodoAModificar}
                                    </h3>
                                    <button
                                        onClick={onCerrarModificarModal}
                                        className='text-gray-400 hover:text-gray-600 text-xl'
                                    >
                                        ×
                                    </button>
                                </div>

                                <form onSubmit={modalModificarForm.handleSubmit(onProcesarModificarFecha)} className='space-y-4'>
                                    {/* Período a Modificar - Solo lectura */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Período a Modificar</label>
                                        <input
                                            type="text"
                                            className='w-full border border-gray-300 rounded-md px-3 py-2 bg-gray-100 text-gray-700'
                                            value={`Periodo ${periodoAModificar} - ${cronogramaData?.detalle?.find(item => item.periodo === periodoAModificar) ? formatDate(cronogramaData.detalle.find(item => item.periodo === periodoAModificar)!.fecha) : ''}`}
                                            readOnly
                                        />
                                    </div>

                                    {/* Nueva Fecha */}
                                    <div>
                                        <CustomDatePicker
                                            name='nuevaFecha'
                                            control={modalModificarForm.control}
                                            label='Nueva Fecha'
                                            width='100%'
                                            hasValidation
                                            errorMessage={modalModificarForm.formState.errors.nuevaFecha?.message}
                                        />
                                    </div>

                                    {/* Botones */}
                                    <div className='flex justify-center space-x-4 pt-4'>
                                        <button
                                            type='button'
                                            onClick={onCerrarModificarModal}
                                            className='px-10 py-3 border border-blue-400 text-blue-400 rounded-lg hover:bg-blue-50 transition-colors disabled:opacity-50'
                                        >
                                            Cancelar
                                        </button>
                                        <button
                                            type='submit'
                                            disabled={isSubmitting}
                                            className='px-10 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
                                        >
                                            {isSubmitting ? 'Modificando...' : 'Modificar Fecha'}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ModificarCronogramasContainer;