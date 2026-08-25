'use client';

import { useState, useEffect } from 'react';
import { useForm, useWatch, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { CustomSearchAutocomplete } from '../../../../asset-management/modules/transaction-maintenance/ui/components/ModalTransaction/CustomSearchAutocomplete';
import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import { cronogramaSchema, CronogramaSchema } from '../../../schemas/cronograma.schema';
import { TIPOS_PORCENTAJE, TIPOS_MONEDA, OPCIONES_PERIODICIDAD, TIPOS_CRONOGRAMAS, TIPOS_FECHAS } from '../../../constants/cronogramas.constants';
import { generarCronograma, getPatrimonios, getClientes, simularCronograma, generarPDFSimulacion } from '../../../services/cronogramas.service';
import { formatDateToDDMMYYYY } from '../../../utils/format.utils';
import { PatrimonioOption, ClienteOption } from '../../../interfaces/cronogramas.interface';
import { useAuthStore } from '@global/store/auth/useAuthStore';
import { CronogramasNavigation } from './CronogramasNavigation';

export const SimuladorCronoContainer = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitMessage, setSubmitMessage] = useState<string>('');
    const [patrimonios, setPatrimonios] = useState<PatrimonioOption[]>([]);
    const [clientes, setClientes] = useState<ClienteOption[]>([]);
    const [loadingPatrimonios, setLoadingPatrimonios] = useState(true);
    const [loadingClientes, setLoadingClientes] = useState(false);
    const [showSimulacionModal, setShowSimulacionModal] = useState(false);
    const [simulacionData, setSimulacionData] = useState<any>(null);
    const [isSimulating, setIsSimulating] = useState(false);
    
    // Obtener usuario logueado
    const userCode = useAuthStore((state) => state.code);

    const { control, handleSubmit, formState: { errors, isValid }, reset, watch, setValue, register } = useForm<CronogramaSchema>({
        resolver: yupResolver(cronogramaSchema),
        mode: 'onChange',
        defaultValues: {
            patrimonio: '',
            cliente: '',
            moneda: '',
            monedaObligacion: 'USD',
            numCronograma: '',
            nroBonos: '',
            tipoPorcentaje: '',
            fechaInicio: '',
            porcentaje: '',
            plazo: '',
            montoEmision: '',
            comisionAdministracion: '0',
            montoAmortizacion: '',
            periodoInicioAmortizacion: '',
            periodicidad: '',
            opcionFecha: '',
            tipoCronograma: '',
            diaFijo: '',
            incluirGracia: false,
            cantidadPeriodosGracia: '0',
            habilitarMontoFijo: false,
            // Nuevos campos para anexos
            incluirAnexos: false,
            monedaAnexos: 'USD',
            netoDesembolsar: '',
            gb: '',
            comFinan: '',
            comFinanPlat: '',
            comNotaria: '',
            comCbSi: '',
            comEstruc: '',
            igvAnexos: '',
            comOtros: '',
            // Campos para tipo Coril
            amortizacionConstante: false,
            interesConstante: false,
            cuotaConstante: false
        }
    });

    // Observar valores del formulario
    const selectedCurrency = useWatch({ control, name: 'moneda' });
    const selectedObligationCurrency = useWatch({ control, name: 'monedaObligacion' });
    const selectedPeriodicity = useWatch({ control, name: 'periodicidad' });
    const selectedOptionFecha = useWatch({ control, name: 'opcionFecha' });
    const selectedCronogramaType = useWatch({ control, name: 'tipoCronograma' });
    const selectedClient = useWatch({ control, name: 'cliente' });
    const fechaInicio = watch('fechaInicio');

    // Determinar el símbolo de moneda
    const currencySymbol = selectedCurrency === 'USD' ? '$' : selectedCurrency === 'PEN' ? 'S/.' : '';

    // Determinar el símbolo de moneda de obligación
    const obligationCurrencySymbol = selectedObligationCurrency === 'USD' ? '$' : selectedObligationCurrency === 'PEN' ? 'S/.' : '';

    // Determinar si las monedas son diferentes (para habilitar/deshabilitar montoAmortizacion)
    // También se habilita cuando el tipo de cronograma es "Coril" o cuando "Habilitar Monto Fijo" está marcado
    const sonMonedasDiferentes = (selectedCurrency && selectedObligationCurrency && selectedCurrency !== selectedObligationCurrency) || selectedCronogramaType === 'Coril' || watch('habilitarMontoFijo');

    // Determinar el valor numérico de la periodicidad
    const periodicityValue = selectedPeriodicity === 'Mensual' ? 1 : selectedPeriodicity === 'Bimestral' ? 2 : selectedPeriodicity === 'Trimestral' ? 3 : selectedPeriodicity === 'Cuatrimestral' ? 4 : selectedPeriodicity === 'Semestral' ? 5 : selectedPeriodicity === 'Anual' ? 6 : 1; // Valor por defecto si no hay coincidencias

    // Determinar el valor numérico de opcionfecha
    const optionFechaValue = selectedOptionFecha === 'Fijo' ? 1 : selectedOptionFecha === 'Nro_Dias' ? 2 : selectedOptionFecha === 'Dias_Habiles' ? 3 : 1; // Valor por defecto si no hay coincidencias

    // Determinar el tipo de cronograma seleccionado
    const cronogramaTypeValue = selectedCronogramaType === 'Frances' ? 1 : selectedCronogramaType === 'Aleman' ? 2 : selectedCronogramaType === 'Americano' ? 3 : selectedCronogramaType === 'Coril' ? 4 : 1; // Valor por defecto si no hay coincidencias


    // Cargar patrimonios al montar el componente
    useEffect(() => {
        const loadPatrimonios = async () => {
            console.log('🔄 Iniciando carga de patrimonios en componente...');
            setLoadingPatrimonios(true);
            try {
                const patrimoniosData = await getPatrimonios();
                console.log('📝 Patrimonios recibidos en componente:', patrimoniosData);
                console.log('📊 Cantidad de patrimonios:', patrimoniosData.length);
                setPatrimonios(patrimoniosData);
            } catch (error) {
                console.error('❌ Error loading patrimonios:', error);
            } finally {
                setLoadingPatrimonios(false);
            }
        };

        loadPatrimonios();
    }, []);

    // Cargar clientes
    useEffect(() => {
        const loadClientes = async () => {
            console.log('🔄 Iniciando carga de clientes en componente...');
            setLoadingClientes(true);
            try {
                const clientesData = await getClientes();
                console.log('👥 Clientes recibidos en componente:', clientesData);
                console.log('📊 Cantidad de clientes:', clientesData.length);
                setClientes(clientesData);
            } catch (error) {
                console.error('❌ Error loading clientes:', error);
            } finally {
                setLoadingClientes(false);
            }
        };

        loadClientes();
    }, []);

    // Efecto para calcular automáticamente el IGV cuando cambie la comisión de estructuración
    useEffect(() => {
        const comEstruc = watch('comEstruc');
        if (comEstruc && !isNaN(parseFloat(comEstruc))) {
            const igvCalculado = parseFloat(comEstruc) * 0.18;
            setValue('igvAnexos', igvCalculado.toFixed(2));
        } else {
            setValue('igvAnexos', '');
        }
    }, [watch('comEstruc'), setValue]);

    // Establecer montoAmortizacion a 0 cuando las monedas son iguales
    useEffect(() => {
        if (!sonMonedasDiferentes) {
            // Si las monedas son iguales, establecer el monto a 0
            setValue('montoAmortizacion', '0');
        }
    }, [sonMonedasDiferentes, setValue]);

    const construirPayload = (data: CronogramaSchema) => {
        // Mapear tipoPorcentaje a valor numérico para opcionesInteres
        let opcionesInteresNum = 1;
        if (data.tipoPorcentaje === 'TEA') opcionesInteresNum = 1;
        else if (data.tipoPorcentaje === 'TNA') opcionesInteresNum = 2;
        else if (data.tipoPorcentaje === 'TEM') opcionesInteresNum = 3;
        else if (data.tipoPorcentaje === 'TNM') opcionesInteresNum = 4;

        // Determinar valores de periodos de gracia
        const incluirGracia = data.incluirGracia;
        const cantidadPeriodosGracia = parseInt(data.cantidadPeriodosGracia) || 0;
        const amortizacionCero = !!incluirGracia;
        const periodoGracia = amortizacionCero ? cantidadPeriodosGracia : 0;

        // Construir el payload incluyendo opcionesInteres, lógica de gracia y usuario
        const payload = {
            ...data,
            opcionesInteres: opcionesInteresNum,
            amortizacionCero,
            periodoGracia,
            usuarioRegistro: userCode || 'USRWEB00',
            // Campos específicos para tipo Coril - Forzar incluir siempre
            amortizacionConstante: data.amortizacionConstante === true,
            interesConstante: data.interesConstante === true,
            cuotaConstante: data.cuotaConstante === true
        };
        
        console.log('🔧 Payload completo construido:', payload);
        console.log('📊 Campos Coril:', {
            amortizacionConstante: data.amortizacionConstante,
            interesConstante: data.interesConstante,
            cuotaConstante: data.cuotaConstante
        });
        
        return payload;
    };

    const onSimular = async (data: CronogramaSchema) => {
        console.log('🔄 Iniciando simulación de cronograma:', data);
        console.log('🔍 Campos Coril específicos en simulación:', {
            amortizacionConstante: data.amortizacionConstante,
            interesConstante: data.interesConstante,
            cuotaConstante: data.cuotaConstante
        });
        console.log('📝 Tipo cronograma seleccionado:', selectedCronogramaType);
        
        setIsSimulating(true);

        try {
            const payload = construirPayload(data);
            const response = await simularCronograma(payload as any);
            
            console.log('✅ Respuesta de simulación:', response);
            
            if (response) {
                setSimulacionData(response);
                setShowSimulacionModal(true);
            }
        } catch (error: any) {
            console.error('❌ Error en simulación:', error);
            setSubmitMessage('Error al simular el cronograma. Intente nuevamente.');
        } finally {
            setIsSimulating(false);
        }
    };

    const generarSimulacionPDF = async () => {
        if (!simulacionData) return;

        try {
            const formData = watch();
            
            // Mapear monedas a códigos
            const tipoMoneda = formData.moneda === 'PEN' ? '01' : formData.moneda === 'USD' ? '02' : '01';
            const tipoMonedaObligacion = formData.monedaObligacion === 'PEN' ? '01' : formData.monedaObligacion === 'USD' ? '02' : '01';
            
            // Mapear periodicidad
            const periodicidad = selectedPeriodicity === 'Mensual' ? 1 : selectedPeriodicity === 'Bimestral' ? 2 : selectedPeriodicity === 'Trimestral' ? 3 : selectedPeriodicity === 'Cuatrimestral' ? 4 : selectedPeriodicity === 'Semestral' ? 5 : selectedPeriodicity === 'Anual' ? 6 : 1;
            
            // Mapear opción de fecha
            const opcionFecha = selectedOptionFecha === 'Fijo' ? 1 : selectedOptionFecha === 'Nro_Dias' ? 2 : selectedOptionFecha === 'Dias_Habiles' ? 3 : 1;
            
            // Mapear tipo de cronograma
            const tipoCronograma = selectedCronogramaType === 'Frances' ? 1 : selectedCronogramaType === 'Aleman' ? 2 : selectedCronogramaType === 'Americano' ? 3 : selectedCronogramaType === 'Coril' ? 4 : 1;
            
            // Mapear tipo de interés
            let opcionInteres = 1;
            if (formData.tipoPorcentaje === 'TEA') opcionInteres = 1;
            else if (formData.tipoPorcentaje === 'TNA') opcionInteres = 2;
            else if (formData.tipoPorcentaje === 'TEM') opcionInteres = 3;
            else if (formData.tipoPorcentaje === 'TNM') opcionInteres = 4;

            // Calcular IGV automáticamente (18% de comisión estructuración)
            const comisionEstructuracion = parseFloat(formData.comEstruc) || 0;
            const igvCalculado = comisionEstructuracion * 0.18;

            // Construir payload base
            const pdfPayload: any = {
                numeroEmision: parseInt(formData.numCronograma) || 0,
                diaFijo: parseInt(formData.diaFijo) || 1,
                tipoMoneda,
                tipoMonedaObligacion,
                montoEmision: parseFloat(formData.montoEmision) || 0,
                cantidadBonos: parseInt(formData.nroBonos) || 0,
                numeroPeriodos: parseInt(formData.plazo) || 0,
                tipo: formData.tipoPorcentaje || 'TEM',
                porcentaje: parseFloat(formData.porcentaje) || 0,
                fechaInicio: formData.fechaInicio || '',
                periodoInicioAmortizacion: parseInt(formData.periodoInicioAmortizacion) || 1,
                montoAmortizacion: parseFloat(formData.montoAmortizacion) || 0,
                comisionAdministracion: parseFloat(formData.comisionAdministracion) || 0,
                periodicidad,
                opcionFecha,
                tipoCronograma,
                opcionInteres,
                periodoGracia: parseInt(formData.cantidadPeriodosGracia) || 0,
                amortizacionCero: !!formData.incluirGracia,
                usuarioRegistro: userCode || '382'
            };

            // Si está marcado "Incluir Anexos", agregar los campos de anexos
            if (formData.incluirAnexos) {
                const monedaAnexosCode = formData.monedaAnexos === 'PEN' ? '01' : formData.monedaAnexos === 'USD' ? '02' : '01';
                
                pdfPayload.monedaAnexos = monedaAnexosCode;
                pdfPayload.netoADesembolsar = parseFloat(formData.netoDesembolsar) || 0;
                pdfPayload.comisionFinanciera = parseFloat(formData.comFinan) || 0;
                pdfPayload.comisionNotaria = parseFloat(formData.comNotaria) || 0;
                pdfPayload.comisionEstructuracion = comisionEstructuracion;
                pdfPayload.comisionOtros = parseFloat(formData.comOtros) || 0;
                pdfPayload.gb = parseFloat(formData.gb) || 0;
                pdfPayload.comisionFinancieraPlataforma = parseFloat(formData.comFinanPlat) || 0;
                pdfPayload.comisionCBSI = parseFloat(formData.comCbSi) || 0;
                pdfPayload.igvAnexos = igvCalculado; // IGV calculado automáticamente
            }

            console.log('📄 Generando PDF con payload:', pdfPayload);

            const blob = await generarPDFSimulacion(pdfPayload);
            
            // Crear enlace de descarga (igual que en ConsultarCronogramasContainer)
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `simulacion_cronograma_${new Date().toISOString().split('T')[0]}.pdf`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
            
            console.log('✅ Archivo PDF descargado exitosamente');
        } catch (error) {
            console.error('Error al generar PDF:', error);
            alert('Error al generar el PDF. Por favor, inténtelo nuevamente.');
        }
    };

    const formatearFechaCompleta = (fecha: string): string => {
        const date = new Date(fecha + 'T00:00:00');
        const opciones: Intl.DateTimeFormatOptions = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        return date.toLocaleDateString('es-ES', opciones);
    };

    // Función para determinar si debe mostrarse la columna "Total Obligación"
    const debeVerTotalObligacion = (): boolean => {
        if (!simulacionData || !simulacionData.detalle) return false;
        return simulacionData.detalle.some((item: any) => Number(item.totalObligacion) > 0);
    };

    // Función para calcular totales de las columnas numéricas
    const calcularTotales = () => {
        if (!simulacionData || !simulacionData.detalle) {
            return {
                amortizacion: 0,
                interes: 0,
                totalObligacion: 0,
                comisionAdministracion: 0,
                igv: 0,
                total: 0
            };
        }

        return simulacionData.detalle.reduce((totales: any, item: any) => ({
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

    const exportarSimulacionExcel = () => {
        if (!simulacionData || !simulacionData.detalle) return;

        // Importar dinámicamente la biblioteca xlsx
        import('xlsx').then((XLSX) => {
            // Preparar datos con formato de fecha larga
            const datos = simulacionData.detalle.map((item: any) => ({
                'Periodo': item.periodo,
                'Fecha': formatearFechaCompleta(item.fecha),
                'Monto P.': Number(item.montp).toFixed(2),
                'Amortización': Number(item.amortizacion).toFixed(2),
                'Interés': Number(item.interes).toFixed(2),
                'Total Obligación': Number(item.totalObligacion).toFixed(2),
                'Comisión Adm.': Number(item.comisionAdministracion).toFixed(2),
                'IGV': Number(item.igv).toFixed(2),
                'Total': Number(item.total).toFixed(2)
            }));

            // Crear libro de trabajo y hoja
            const ws = XLSX.utils.json_to_sheet(datos);
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, 'Simulación');

            // Ajustar ancho de columnas
            const columnWidths = [
                { wch: 10 },  // Periodo
                { wch: 35 },  // Fecha
                { wch: 15 },  // Monto P.
                { wch: 15 },  // Amortización
                { wch: 15 },  // Interés
                { wch: 18 },  // Total Obligación
                { wch: 15 },  // Comisión Adm.
                { wch: 12 },  // IGV
                { wch: 15 }   // Total
            ];
            ws['!cols'] = columnWidths;

            // Descargar archivo
            XLSX.writeFile(wb, `simulacion_cronograma_${new Date().toISOString().split('T')[0]}.xlsx`);
        }).catch(err => {
            console.error('Error al cargar la biblioteca XLSX:', err);
            alert('Error al generar el archivo Excel. Por favor, inténtelo nuevamente.');
        });
    };

    const onSubmit = async (data: CronogramaSchema) => {
        console.log('🚀 Iniciando generación de cronograma:', data);
        console.log('🔍 Campos Coril específicos:', {
            amortizacionConstante: data.amortizacionConstante,
            interesConstante: data.interesConstante,
            cuotaConstante: data.cuotaConstante
        });
        console.log('📝 Tipo cronograma seleccionado:', selectedCronogramaType);
        
        setIsSubmitting(true);
        setSubmitMessage('');

        const payload = construirPayload(data);

        try {
            const response = await generarCronograma(payload as any);
            console.log('✅ Respuesta de la API:', response);
            
            if (response.success) {
                setSubmitMessage('¡Cronograma generado exitosamente!');
                reset();
            } else {
                setSubmitMessage(response.message || 'Error al generar el cronograma. Intente nuevamente.');
            }
        } catch (error: any) {
            console.error('❌ Error al generar cronograma:', error);
            setSubmitMessage(error?.message || 'Error al generar el cronograma. Intente nuevamente.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className='w-full min-h-screen bg-[#F3F3FA]'>
            {/* <CronogramasNavigation /> */}
            
            <div className='w-full p-6'>
                <div className='bg-white rounded-[10px] p-8 shadow-sm border border-[#E8E9EF]'>
                    <div className='mb-6'>
                        <h1 className='text-2xl font-bold text-[#14205B] mb-2'>Simulador de cronograma</h1>
                        <p className='text-gray-500'>Complete los datos para generar un programa personalizado</p>
                    </div>
                
                <form onSubmit={handleSubmit(onSubmit)} className='space-y-6'>
                    {/* Información del Cliente */}
                    <div className='bg-[#F8F9FA] p-6 rounded-lg'>
                        <h2 className='text-lg font-semibold text-[#14205B] mb-4'>Información</h2>
                        <div className='grid grid-cols-1 md:grid-cols-4 gap-6'>
                            {/*<div>
                                <CustomSearchAutocomplete
                                    name='patrimonio'
                                    label='Seleccione Patrimonio'
                                    control={control}
                                    width='100%'
                                    options={patrimonios}
                                    isLoading={loadingPatrimonios}
                                    placeholder='Buscar patrimonio...'
                                />
                                {errors.patrimonio && (
                                    <span className="text-red-500 text-xs mt-1 block">{errors.patrimonio.message}</span>
                                )}
                            </div>

                            <div>
                                <CustomSearchAutocomplete
                                    name='cliente'
                                    label='Seleccione Inversionista'
                                    control={control}
                                    width='100%'
                                    options={clientes}
                                    isLoading={loadingClientes}
                                    placeholder='Buscar inversionista...'
                                />
                                {errors.cliente && (
                                    <span className="text-red-500 text-xs mt-1 block">{errors.cliente.message}</span>
                                )}
                            </div>*/}

                            <div>
                                <CustomSelectForms
                                    name='moneda'
                                    label='Moneda Emisión'
                                    control={control}
                                    width='100%'
                                    options={TIPOS_MONEDA}
                                />
                                {errors.moneda && (
                                    <span className="text-red-500 text-xs mt-1 block">{errors.moneda.message}</span>
                                )}
                                {/*{selectedCurrency && (
                                    <div className='mt-2 p-2 bg-blue-50 rounded text-xs text-blue-600'>
                                        Símbolo: <strong>{currencySymbol}</strong>
                                    </div>
                                )}*/}
                            </div>

                            <div>
                                <CustomSelectForms
                                    name='monedaObligacion'
                                    label='Moneda Comisión'
                                    control={control}
                                    width='100%'
                                    options={TIPOS_MONEDA}
                                />
                                {errors.monedaObligacion && (
                                    <span className="text-red-500 text-xs mt-1 block">{errors.monedaObligacion.message}</span>
                                )}
                                {/*{selectedObligationCurrency && (
                                    <div className='mt-2 p-2 bg-blue-50 rounded text-xs text-blue-600'>
                                        Símbolo Obligación: <strong>{obligationCurrencySymbol}</strong>
                                    </div>
                                )}*/}
                            </div>

                            <div>
                                <CustomSelectForms
                                    name='opcionFecha'
                                    label='Opción de Fecha'
                                    control={control}
                                    width='100%'
                                    options={TIPOS_FECHAS}
                                />
                                {errors.opcionFecha && (
                                    <span className="text-red-500 text-xs mt-1 block">{errors.opcionFecha.message}</span>
                                )}
                            </div>
                            
                            {selectedOptionFecha === 'Nro_Dias' && (
                                <CustomInput
                                    name='numCronograma'
                                    label='Nro. de Días'
                                    control={control}
                                    width='100%'
                                    placeholder='Digite número de días'
                                    type='number'
                                    hasValidation
                                    errorMessage={errors.numCronograma?.message}
                                />
                            )}
                            {selectedOptionFecha === 'Fijo' && (
                                <CustomInput
                                    name='diaFijo'
                                    label='Día Fijo'
                                    control={control}
                                    width='100%'
                                    placeholder='Digite el día fijo'
                                    type='number'
                                    hasValidation
                                    errorMessage={errors.diaFijo?.message}
                                />
                            )}
                            <CustomInput
                                name='nroBonos'
                                label='Nro.de Bonos'
                                control={control}
                                width='100%'
                                placeholder='Indique número de bonos'
                                type='number'
                                hasValidation
                                errorMessage={errors.nroBonos?.message}
                            />
                            <div>
                                <CustomSelectForms
                                    name='periodicidad'
                                    label='Periodicidad'
                                    control={control}
                                    width='100%'
                                    options={OPCIONES_PERIODICIDAD}
                                />
                                {errors.periodicidad && (
                                    <span className="text-red-500 text-xs mt-1 block">{errors.periodicidad.message}</span>
                                )}
                                {/*{selectedPeriodicity && (
                                    <div className='mt-2 p-2 bg-blue-50 rounded text-xs text-blue-600'>
                                        Símbolo Periodicidad: <strong>{periodicityValue}</strong>
                                    </div>
                                )}*/}
                            </div>
                            
                            <div>
                                <CustomSelectForms
                                    name='tipoCronograma'
                                    label='Tipo de Cronograma'
                                    control={control}
                                    width='100%'
                                    options={TIPOS_CRONOGRAMAS}
                                />
                                {errors.tipoCronograma && (
                                    <span className="text-red-500 text-xs mt-1 block">{errors.tipoCronograma.message}</span>
                                )}
                                {/*{selectedCronogramaType && (
                                    <div className='mt-2 p-2 bg-blue-50 rounded text-xs text-blue-600'>
                                        Opción Seleccionada: <strong>{cronogramaTypeValue}</strong>
                                    </div>
                                )}*/}
                            </div>
                            
                            {/* Opciones específicas para tipo Coril */}
                            {selectedCronogramaType === 'Coril' && (
                                <div className='col-span-3 bg-blue-50 p-4 rounded-lg border border-blue-200'>
                                    <h4 className='text-sm font-medium text-blue-800 mb-3'>Configuración Tipo Coril - Seleccione solo una opción</h4>
                                    <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
                                        <div className='flex items-center'>
                                            <Controller
                                                name='amortizacionConstante'
                                                control={control}
                                                render={({ field }) => {
                                                    const isChecked = field.value;
                                                    const otherChecked = watch('interesConstante') || watch('cuotaConstante');
                                                    return (
                                                        <label className={`flex items-center cursor-pointer ${otherChecked && !isChecked ? 'opacity-50' : ''}`}>
                                                            <input
                                                                type='checkbox'
                                                                checked={isChecked}
                                                                disabled={otherChecked && !isChecked}
                                                                onChange={(e) => {
                                                                    if (e.target.checked) {
                                                                        // Desmarcar los otros
                                                                        setValue('interesConstante', false);
                                                                        setValue('cuotaConstante', false);
                                                                    }
                                                                    field.onChange(e.target.checked);
                                                                }}
                                                                className='mr-2 h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed'
                                                            />
                                                            <span className='text-sm text-gray-700'>¿Amortización Constante?</span>
                                                        </label>
                                                    );
                                                }}
                                            />
                                        </div>
                                        <div className='flex items-center'>
                                            <Controller
                                                name='interesConstante'
                                                control={control}
                                                render={({ field }) => {
                                                    const isChecked = field.value;
                                                    const otherChecked = watch('amortizacionConstante') || watch('cuotaConstante');
                                                    return (
                                                        <label className={`flex items-center cursor-pointer ${otherChecked && !isChecked ? 'opacity-50' : ''}`}>
                                                            <input
                                                                type='checkbox'
                                                                checked={isChecked}
                                                                disabled={otherChecked && !isChecked}
                                                                onChange={(e) => {
                                                                    if (e.target.checked) {
                                                                        // Desmarcar los otros
                                                                        setValue('amortizacionConstante', false);
                                                                        setValue('cuotaConstante', false);
                                                                    }
                                                                    field.onChange(e.target.checked);
                                                                }}
                                                                className='mr-2 h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed'
                                                            />
                                                            <span className='text-sm text-gray-700'>¿Interés Constante?</span>
                                                        </label>
                                                    );
                                                }}
                                            />
                                        </div>
                                        <div className='flex items-center'>
                                            <Controller
                                                name='cuotaConstante'
                                                control={control}
                                                render={({ field }) => {
                                                    const isChecked = field.value;
                                                    const otherChecked = watch('amortizacionConstante') || watch('interesConstante');
                                                    return (
                                                        <label className={`flex items-center cursor-pointer ${otherChecked && !isChecked ? 'opacity-50' : ''}`}>
                                                            <input
                                                                type='checkbox'
                                                                checked={isChecked}
                                                                disabled={otherChecked && !isChecked}
                                                                onChange={(e) => {
                                                                    if (e.target.checked) {
                                                                        // Desmarcar los otros
                                                                        setValue('amortizacionConstante', false);
                                                                        setValue('interesConstante', false);
                                                                    }
                                                                    field.onChange(e.target.checked);
                                                                }}
                                                                className='mr-2 h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed'
                                                            />
                                                            <span className='text-sm text-gray-700'>¿Cuota Constante?</span>
                                                        </label>
                                                    );
                                                }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                        
                    </div>

                    {/* Configuración del Cronograma */}
                    <div className='bg-[#F8F9FA] p-6 rounded-lg'>
                        <h2 className='text-lg font-semibold text-[#14205B] mb-4'>Configuración del Cronograma</h2>
                        <div className='grid grid-cols-1 md:grid-cols-4 gap-6'>
                            <div>
                                <CustomSelectForms
                                    name='tipoPorcentaje'
                                    label='Tipo de Porcentaje'
                                    control={control}
                                    width='100%'
                                    options={TIPOS_PORCENTAJE}
                                />
                                {errors.tipoPorcentaje && (
                                    <span className="text-red-500 text-xs mt-1 block">{errors.tipoPorcentaje.message}</span>
                                )}
                            </div>

                            <div>
                                <CustomDatePicker
                                    name='fechaInicio'
                                    control={control}
                                    label='Fecha inicio Cronograma'
                                    width='100%'
                                    hasValidation
                                    errorMessage={errors.fechaInicio?.message}
                                />
                                {/*{fechaInicio && (
                                    <div className='mt-1 text-xs text-green-600'>
                                        Formato: {formatDateToDDMMYYYY(fechaInicio)}
                                    </div>
                                )}*/}
                            </div>

                            <CustomInput
                                name='porcentaje'
                                label='Porcentaje (%)'
                                control={control}
                                width='100%'
                                placeholder='Ej: 15.50'
                                type='number'
                                hasValidation
                                errorMessage={errors.porcentaje?.message}
                            />

                            <CustomInput
                                name='plazo'
                                label='Plazo (Períodos)'
                                control={control}
                                width='100%'
                                placeholder='Ej: 36'
                                type='number'
                                hasValidation
                                errorMessage={errors.plazo?.message}
                            />
                        </div>
                    </div>

                    {/* Montos y Comisiones */}
                    <div className='bg-[#F8F9FA] p-6 rounded-lg'>
                        <h2 className='text-lg font-semibold text-[#14205B] mb-4'>Montos y Comisiones</h2>
                        <div className='grid grid-cols-1 md:grid-cols-4 gap-6'>
                            <CustomInput
                                name='montoEmision'
                                label='Monto de emisión'
                                control={control}
                                width='100%'
                                placeholder={selectedCurrency ? `Ingrese monto en ${selectedCurrency}` : 'Digite monto'}
                                type='number'
                                currencySymbol={currencySymbol}
                                hasValidation
                                errorMessage={errors.montoEmision?.message}
                            />

                            <CustomInput
                                name='comisionAdministracion'
                                label='Comisión de administración (sin IGV)'
                                control={control}
                                width='100%'
                                placeholder={selectedObligationCurrency ? `Ingrese comisión en ${selectedObligationCurrency}` : 'Digite comisión'}
                                type='number'
                                currencySymbol={obligationCurrencySymbol}
                                hasValidation
                                errorMessage={errors.comisionAdministracion?.message}
                            />

                            <CustomInput
                                name='montoAmortizacion'
                                label='Monto Fijo'
                                control={control}
                                width='100%'
                                placeholder={selectedObligationCurrency ? `Ingrese monto en ${selectedObligationCurrency}` : 'Digite monto'}
                                type='number'
                                currencySymbol={obligationCurrencySymbol}
                                hasValidation
                                disabled={!sonMonedasDiferentes}
                                errorMessage={errors.montoAmortizacion?.message}
                            />

                            <CustomInput
                                name='periodoInicioAmortizacion'
                                label='Período inicio (amortización ó interés)'
                                control={control}
                                width='100%'
                                placeholder='Ej: 1, 2, 3...'
                                type='number'
                                hasValidation
                                errorMessage={errors.periodoInicioAmortizacion?.message}
                            />
                        </div>

                        {/* Checkbox para periodos de gracia */}
                        <div className='mt-6 flex items-center gap-4'>
                            <input
                                type='checkbox'
                                id='incluirGracia'
                                {...register('incluirGracia')}
                                className='w-4 h-4 cursor-pointer'
                            />
                            <label htmlFor='incluirGracia' className='text-blue-600 font-medium cursor-pointer'>¿Incluir períodos de gracia?</label>
                            {/* Input para cantidad de periodos de gracia */}
                            {watch('incluirGracia') && (
                                <div className='flex flex-col'>
                                    <label className='text-sm font-medium text-gray-600 mb-1'>Cantidad de períodos</label>
                                    <Controller
                                        name='cantidadPeriodosGracia'
                                        control={control}
                                        render={({ field }) => (
                                            <input
                                                {...field}
                                                type='number'
                                                min='0'
                                                className='w-32 px-3 py-2 border border-blue-400 rounded-lg focus:outline-none focus:border-blue-200'
                                                placeholder='0'
                                            />
                                        )}
                                    />
                                </div>
                            )}
                        </div>

                        {/* Checkbox para habilitar monto fijo */}
                        <div className='mt-4 flex items-center gap-4'>
                            <input
                                type='checkbox'
                                id='habilitarMontoFijo'
                                {...register('habilitarMontoFijo')}
                                className='w-4 h-4 cursor-pointer'
                            />
                            <label htmlFor='habilitarMontoFijo' className='text-blue-600 font-medium cursor-pointer'>¿Habilitar Monto Fijo?</label>
                        </div>

                        {/* Checkbox para incluir anexos */}
                        <div className='mt-6 flex items-center gap-4'>
                            <input
                                type='checkbox'
                                id='incluirAnexos'
                                {...register('incluirAnexos')}
                                className='w-4 h-4 cursor-pointer'
                            />
                            <label htmlFor='incluirAnexos' className='text-blue-600 font-medium cursor-pointer'>¿Incluir Anexos?</label>
                        </div>

                        {/* Sección de Anexos */}
                        {watch('incluirAnexos') && (
                            <div className='mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200'>
                                <h4 className='text-lg font-semibold text-blue-800 mb-4'>Anexos</h4>
                                
                                {/* Primera fila: Moneda Anexos y Com. Otros */}
                                <div className='grid grid-cols-2 gap-4 mb-4'>
                                    <div className='flex flex-col'>
                                        <label className='block text-sm font-medium text-gray-700 mb-2'>Moneda Anexos</label>
                                        <select
                                            {...register('monedaAnexos')}
                                            className='w-full px-3 py-2 border border-blue-400 rounded-lg focus:outline-none focus:border-blue-200'
                                        >
                                            <option value="">Seleccione moneda</option>
                                            <option value="PEN">PEN - Soles</option>
                                            <option value="USD">USD - Dólares</option>
                                        </select>
                                    </div>
                                    <div className='flex flex-col'>
                                        <label className='text-sm font-medium text-gray-700 mb-2'>
                                            {watch('monedaAnexos') === 'USD' ? '$' : watch('monedaAnexos') === 'PEN' ? 'S/.' : ''} Com. Otros
                                        </label>
                                        <input
                                            {...register('comOtros')}
                                            type='number'
                                            step='0.01'
                                            min='0'
                                            placeholder='0.00'
                                            className='px-3 py-2 border border-blue-400 rounded-lg focus:outline-none focus:border-blue-200'
                                        />
                                    </div>
                                </div>

                                {/* Grid de campos de anexos */}
                                <div className='grid grid-cols-2 gap-4'>
                                    <div className='flex flex-col'>
                                        <label className='text-sm font-medium text-gray-700 mb-1'>
                                            {watch('monedaAnexos') === 'USD' ? '$' : watch('monedaAnexos') === 'PEN' ? 'S/.' : ''} Neto a desembolsar
                                        </label>
                                        <input
                                            {...register('netoDesembolsar')}
                                            type='number'
                                            step='0.01'
                                            min='0'
                                            placeholder='0.00'
                                            className='px-3 py-2 border border-blue-400 rounded-lg focus:outline-none focus:border-blue-200'
                                        />
                                    </div>
                                    <div className='flex flex-col'>
                                        <label className='text-sm font-medium text-gray-700 mb-1'>
                                            {watch('monedaAnexos') === 'USD' ? '$' : watch('monedaAnexos') === 'PEN' ? 'S/.' : ''} GB
                                        </label>
                                        <input
                                            {...register('gb')}
                                            type='number'
                                            step='0.01'
                                            min='0'
                                            placeholder='0.00'
                                            className='px-3 py-2 border border-blue-400 rounded-lg focus:outline-none focus:border-blue-200'
                                        />
                                    </div>
                                    <div className='flex flex-col'>
                                        <label className='text-sm font-medium text-gray-700 mb-1'>
                                            {watch('monedaAnexos') === 'USD' ? '$' : watch('monedaAnexos') === 'PEN' ? 'S/.' : ''} Com. Finan.
                                        </label>
                                        <input
                                            {...register('comFinan')}
                                            type='number'
                                            step='0.01'
                                            min='0'
                                            placeholder='0.00'
                                            className='px-3 py-2 border border-blue-400 rounded-lg focus:outline-none focus:border-blue-200'
                                        />
                                    </div>
                                    <div className='flex flex-col'>
                                        <label className='text-sm font-medium text-gray-700 mb-1'>
                                            {watch('monedaAnexos') === 'USD' ? '$' : watch('monedaAnexos') === 'PEN' ? 'S/.' : ''} Com. Finan. Plat.
                                        </label>
                                        <input
                                            {...register('comFinanPlat')}
                                            type='number'
                                            step='0.01'
                                            min='0'
                                            placeholder='0.00'
                                            className='px-3 py-2 border border-blue-400 rounded-lg focus:outline-none focus:border-blue-200'
                                        />
                                    </div>
                                    <div className='flex flex-col'>
                                        <label className='text-sm font-medium text-gray-700 mb-1'>
                                            {watch('monedaAnexos') === 'USD' ? '$' : watch('monedaAnexos') === 'PEN' ? 'S/.' : ''} Com. Notaria
                                        </label>
                                        <input
                                            {...register('comNotaria')}
                                            type='number'
                                            step='0.01'
                                            min='0'
                                            placeholder='0.00'
                                            className='px-3 py-2 border border-blue-400 rounded-lg focus:outline-none focus:border-blue-200'
                                        />
                                    </div>
                                    <div className='flex flex-col'>
                                        <label className='text-sm font-medium text-gray-700 mb-1'>
                                            {watch('monedaAnexos') === 'USD' ? '$' : watch('monedaAnexos') === 'PEN' ? 'S/.' : ''} Com. CB SI
                                        </label>
                                        <input
                                            {...register('comCbSi')}
                                            type='number'
                                            step='0.01'
                                            min='0'
                                            placeholder='0.00'
                                            className='px-3 py-2 border border-blue-400 rounded-lg focus:outline-none focus:border-blue-200'
                                        />
                                    </div>
                                    <div className='flex flex-col'>
                                        <label className='text-sm font-medium text-gray-700 mb-1'>
                                            {watch('monedaAnexos') === 'USD' ? '$' : watch('monedaAnexos') === 'PEN' ? 'S/.' : ''} Com. Estruc.
                                        </label>
                                        <input
                                            {...register('comEstruc')}
                                            type='number'
                                            step='0.01'
                                            min='0'
                                            placeholder='0.00'
                                            className='px-3 py-2 border border-blue-400 rounded-lg focus:outline-none focus:border-blue-200'
                                        />
                                    </div>
                                    <div className='flex flex-col'>
                                        <label className='text-sm font-medium text-gray-700 mb-1'>
                                            {watch('monedaAnexos') === 'USD' ? '$' : watch('monedaAnexos') === 'PEN' ? 'S/.' : ''} IGV (18% automático)
                                        </label>
                                        <input
                                            {...register('igvAnexos')}
                                            type='number'
                                            step='0.01'
                                            min='0'
                                            placeholder='0.00'
                                            readOnly
                                            className='px-3 py-2 border border-blue-400 rounded-lg focus:outline-none focus:border-blue-200 bg-gray-100 cursor-not-allowed'
                                        />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Botones de Acción */}
                    <div className='flex justify-center space-x-4 pt-6 border-t border-[#E8E9EF]'>
                        <button
                            type='button'
                            className='px-8 py-3 border border-blue-400 text-blue-400 rounded-lg hover:bg-blue-50 transition-colors disabled:opacity-50'
                            onClick={() => {
                                reset();
                                setSubmitMessage('');
                            }}
                            disabled={isSubmitting || isSimulating}
                        >
                            Limpiar Formulario
                        </button>

                        <button
                            type='button'
                            className='px-8 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
                            onClick={() => {
                                const formData = watch();
                                onSimular(formData as CronogramaSchema);
                            }}
                            disabled={isSubmitting || isSimulating}
                        >
                            {isSimulating ? 'Simulando...' : 'Simulador'}
                        </button>
                    </div>

                    {/* Mensaje de Respuesta */}
                    {submitMessage && (
                        <div className={`p-4 rounded-lg border-l-4 ${
                            submitMessage.includes('exitosamente') 
                                ? 'bg-green-50 border-green-400 text-green-700' 
                                : 'bg-red-50 border-red-400 text-red-700'
                        }`}>
                            <div className='flex items-center'>
                                <span className='font-medium'>
                                    {submitMessage.includes('exitosamente') ? '✅ ' : '❌ '}
                                    {submitMessage}
                                </span>
                            </div>
                            {submitMessage.includes('exitosamente') && (
                                <p className='text-sm mt-1'>
                                    El cronograma se ha generado correctamente con los parámetros especificados.
                                </p>
                            )}
                        </div>
                    )}

                    {/* Modal de Simulación */}
                    {showSimulacionModal && simulacionData && (
                        <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4'>
                            <div className='bg-white rounded-lg shadow-lg w-full max-w-6xl max-h-[85vh] overflow-hidden flex flex-col'>
                                <div className='p-6 border-b border-gray-200 flex-shrink-0'>
                                    <div className='flex justify-between items-center'>
                                        <div>
                                            <h3 className='text-2xl font-bold text-blue-400'>Vista Previa - Simulación de Cronograma</h3>
                                            <p className='text-sm text-gray-500 mt-1'>{simulacionData.mensaje}</p>
                                        </div>
                                        <button
                                            onClick={() => setShowSimulacionModal(false)}
                                            className='text-gray-400 hover:text-gray-600 text-3xl font-bold'
                                        >
                                            ×
                                        </button>
                                    </div>
                                    <div className='flex justify-between items-center mt-4'>
                                        <p className='text-sm font-semibold text-blue-600'>Moneda Emisión: {selectedCurrency === 'PEN' ? 'Soles (S/.)' : selectedCurrency === 'USD' ? 'Dólares ($)' : selectedCurrency}</p>
                                        <button
                                            onClick={generarSimulacionPDF}
                                            className='px-6 py-2 border border-blue-400 text-blue-400 rounded-lg hover:bg-blue-50 transition-colors disabled:opacity-50 flex items-center gap-2'
                                        >
                                            <span>📄</span>
                                            Descargar PDF
                                        </button>
                                    </div>
                                </div>

                                <div className='flex-1 rounded-xl overflow-y-auto p-6 min-h-0'>
                                    {(() => {
                                        // Verificar si la comisión de administración es mayor a 0
                                        const showComisionColumns = Number(watch('comisionAdministracion') || 0) > 0;
                                        
                                        return (
                                    <div className='overflow-x-auto rounded-xl border border-gray-200'>
                                        <table className='w-full border-collapse'>
                                            <thead>
                                                <tr className='bg-sky-50 text-blue-900 text-sm'>
                                                    <th className='px-4 py-3 text-left text-sm font-semibold border-r border-blue-300 first:rounded-tl-xl'>Periodo</th>
                                                    <th className='px-4 py-3 text-left text-sm font-semibold border-r border-blue-300'>Fecha</th>
                                                    <th className='px-4 py-3 text-right text-sm font-semibold border-r border-blue-300'>Monto P.</th>
                                                    <th className='px-4 py-3 text-right text-sm font-semibold border-r border-blue-300'>Amortización</th>
                                                    <th className='px-4 py-3 text-right text-sm font-semibold border-r border-blue-300'>Interés</th>
                                                    <th className={`px-4 py-3 text-right text-sm font-semibold ${showComisionColumns ? 'border-r border-blue-300' : 'last:rounded-tr-xl'}`}>Total</th>
                                                    {showComisionColumns && (
                                                        <>
                                                            <th className='px-4 py-3 text-right text-sm font-semibold border-r border-blue-300'>Comisión Adm.</th>
                                                            <th className='px-4 py-3 text-right text-sm font-semibold border-r border-blue-300'>IGV</th>
                                                            <th className='px-4 py-3 text-right text-sm font-semibold last:rounded-tr-xl'>Total Comisión</th>
                                                        </>
                                                    )}
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {simulacionData.detalle?.map((item: any, index: number) => {
                                                    const totalAmortInteres = Number(item.amortizacion || 0) + Number(item.interes || 0);
                                                    const totalObligacion = Number(item.comisionAdministracion || 0) + Number(item.igv || 0);
                                                    
                                                    return (
                                                        <tr key={index} className='bg-white border-b border-gray-200'>
                                                            <td className='px-4 py-3 text-sm border-r border-gray-200'>{item.periodo}</td>
                                                            <td className='px-4 py-3 text-sm border-r border-gray-200'>{formatearFechaCompleta(item.fecha)}</td>
                                                            <td className='px-4 py-3 text-sm text-right border-r border-gray-200'>{Number(item.montp).toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                                                            <td className='px-4 py-3 text-sm text-right border-r border-gray-200'>{Number(item.amortizacion).toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                                                            <td className='px-4 py-3 text-sm text-right border-r border-gray-200'>{Number(item.interes).toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                                                            <td className={`px-4 py-3 text-sm text-right font-semibold ${showComisionColumns ? 'border-r border-gray-200' : ''}`}>{currencySymbol} {totalAmortInteres.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                                                            {showComisionColumns && (
                                                                <>
                                                                    <td className='px-4 py-3 text-sm text-right border-r border-gray-200'>{Number(item.comisionAdministracion).toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                                                                    <td className='px-4 py-3 text-sm text-right border-r border-gray-200'>{Number(item.igv).toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                                                                    <td className='px-4 py-3 text-sm text-right font-semibold'>{obligationCurrencySymbol} {totalObligacion.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                                                                </>
                                                            )}
                                                        </tr>
                                                    );
                                                })}
                                                
                                                {/* Fila de totales */}
                                                {simulacionData.detalle && simulacionData.detalle.length > 0 && (() => {
                                                    const totales = calcularTotales();
                                                    const totalAmortInteres = totales.amortizacion + totales.interes;
                                                    const totalObligacionCalc = totales.comisionAdministracion + totales.igv;
                                                    
                                                    return (
                                                        <tr className='bg-blue-50 border-t-2 border-blue-400'>
                                                            <td className={`px-4 py-3 text-sm font-bold border-r border-gray-200 ${!showComisionColumns ? 'rounded-bl-xl' : ''}`} colSpan={3}>TOTALES</td>
                                                            <td className='px-4 py-3 text-sm text-right font-bold border-r border-gray-200'>{totales.amortizacion.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                                                            <td className='px-4 py-3 text-sm text-right font-bold border-r border-gray-200'>{totales.interes.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                                                            <td className={`px-4 py-3 text-sm text-right font-bold bg-blue-100 ${showComisionColumns ? 'border-r border-gray-200' : 'rounded-br-xl'}`}>{currencySymbol} {totalAmortInteres.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                                                            {showComisionColumns && (
                                                                <>
                                                                    <td className='px-4 py-3 text-sm text-right font-bold border-r border-gray-200'>{totales.comisionAdministracion.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                                                                    <td className='px-4 py-3 text-sm text-right font-bold border-r border-gray-200'>{totales.igv.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                                                                    <td className='px-4 py-3 text-sm text-right font-bold bg-blue-100 rounded-br-xl'>{obligationCurrencySymbol} {totalObligacionCalc.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                                                                </>
                                                            )}
                                                        </tr>
                                                    );
                                                })()}
                                            </tbody>
                                        </table>
                                    </div>
                                        );
                                    })()
                                    }
                                </div>
                                <div className='p-4 border-t border-gray-200 flex justify-center gap-4 flex-shrink-0'>
                                    <button
                                        onClick={() => setShowSimulacionModal(false)}
                                        className='px-10 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
                                    >
                                        Cerrar
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </form>
                </div>
            </div>
        </div>
    );
};