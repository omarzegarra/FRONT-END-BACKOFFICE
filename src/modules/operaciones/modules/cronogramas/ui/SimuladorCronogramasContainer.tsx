'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { simularAmortizacionExtraordinaria } from '../../../services/cronogramas.service';
import { 
    SimulacionFormData,
    SimulacionAmortizacionResponse,
    CronogramaSimulacion
} from '../../../interfaces/cronogramas.interface';

// Schema de validación para simulación
const simulacionSchema = yup.object({
    idCronograma: yup.string().required('Ingrese el ID del cronograma'),
    montoAmortizacion: yup.string().required('Ingrese el monto de amortización').test('positive', 'El monto debe ser mayor a 0', (value) => parseFloat(value || '0') > 0)
});

type SimulacionSchemaType = yup.InferType<typeof simulacionSchema>;

export const SimuladorCronogramasContainer = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitMessage, setSubmitMessage] = useState<string>('');
    const [simulacionData, setSimulacionData] = useState<SimulacionAmortizacionResponse | null>(null);

    // Formulario para simulación
    const simulacionForm = useForm<SimulacionSchemaType>({
        resolver: yupResolver(simulacionSchema),
        defaultValues: {
            idCronograma: '',
            montoAmortizacion: ''
        }
    });

    const onSimularAmortizacion = async (data: SimulacionSchemaType) => {
        console.log('🎯 Simulando amortización con datos:', data);
        setIsSubmitting(true);
        setSubmitMessage('');
        setSimulacionData(null);

        try {
            const response = await simularAmortizacionExtraordinaria(data);
            console.log('✅ Simulación completada:', response);
            
            if (response.exito) {
                setSimulacionData(response);
                setSubmitMessage('¡Simulación realizada exitosamente!');
            } else {
                setSubmitMessage(response.mensaje || 'Error al realizar la simulación.');
            }
        } catch (error: any) {
            console.error('❌ Error en simulación:', error);
            setSubmitMessage(error?.mensaje || 'Error al realizar la simulación. Intente nuevamente.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const formatCurrency = (value: number): string => {
        return value.toLocaleString('es-PE', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    };

    const formatDate = (fecha: string): string => {
        return new Date(fecha + 'T00:00:00').toLocaleDateString('es-PE', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const renderCronogramaComparativo = (cronograma: CronogramaSimulacion, tipo: 'actual' | 'opcion1' | 'opcion2') => {
        const colores = {
            actual: { bg: 'bg-blue-50', header: 'bg-blue-200 text-blue-800', border: 'border-blue-300' },
            opcion1: { bg: 'bg-green-50', header: 'bg-green-200 text-green-800', border: 'border-green-300' },
            opcion2: { bg: 'bg-yellow-50', header: 'bg-yellow-200 text-yellow-800', border: 'border-yellow-300' }
        };

        const color = colores[tipo];

        return (
            <div className={`${color.bg} p-6 rounded-lg border-2 ${color.border} mb-6`}>
                <h3 className={`text-lg font-bold ${color.header.includes('blue') ? 'text-blue-800' : color.header.includes('green') ? 'text-green-800' : 'text-yellow-800'} mb-4`}>
                    {cronograma.descripcion}
                </h3>
                
                {/* Resumen estadístico */}
                <div className='grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4 bg-white p-4 rounded-lg shadow-sm'>
                    <div className='space-y-1'>
                        <p><strong>Periodos Total:</strong></p>
                        <p className='text-blue-600 font-medium'>{cronograma.periodosTotal}</p>
                    </div>
                    <div className='space-y-1'>
                        <p><strong>Periodos Restantes:</strong></p>
                        <p className='text-blue-600 font-medium'>{cronograma.periodosRestantes}</p>
                    </div>
                    <div className='space-y-1'>
                        <p><strong>Saldo Pendiente:</strong></p>
                        <p className='text-blue-600 font-medium'>S/. {formatCurrency(cronograma.saldoPendiente)}</p>
                    </div>
                    <div className='space-y-1'>
                        <p><strong>Cuota Promedio:</strong></p>
                        <p className='text-blue-600 font-medium'>S/. {formatCurrency(cronograma.cuotaPromedio)}</p>
                    </div>
                    <div className='space-y-1'>
                        <p><strong>Total Intereses:</strong></p>
                        <p className='text-red-600 font-medium'>S/. {formatCurrency(cronograma.totalIntereses)}</p>
                    </div>
                    <div className='space-y-1'>
                        <p><strong>Total A Pagar:</strong></p>
                        <p className='text-blue-600 font-medium'>S/. {formatCurrency(cronograma.totalAPagar)}</p>
                    </div>
                    {tipo !== 'actual' && (
                        <div className='space-y-1'>
                            <p><strong>Ahorro Intereses:</strong></p>
                            <p className={`font-medium ${cronograma.ahorroIntereses >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                S/. {formatCurrency(Math.abs(cronograma.ahorroIntereses))}
                                {cronograma.ahorroIntereses >= 0 ? ' (Ahorro)' : ' (Incremento)'}
                            </p>
                        </div>
                    )}
                </div>

                {/* Tabla de cronograma */}
                <div className='overflow-x-auto'>
                    <table className='w-full border border-gray-300 bg-white'>
                        <thead>
                            <tr className={color.header}>
                                <th className='border border-gray-300 px-2 py-2 text-xs font-medium'>Periodo</th>
                                <th className='border border-gray-300 px-2 py-2 text-xs font-medium'>Fecha</th>
                                <th className='border border-gray-300 px-2 py-2 text-xs font-medium'>Principal</th>
                                <th className='border border-gray-300 px-2 py-2 text-xs font-medium'>Amortización</th>
                                <th className='border border-gray-300 px-2 py-2 text-xs font-medium'>Interés</th>
                                <th className='border border-gray-300 px-2 py-2 text-xs font-medium'>Com. Adm.</th>
                                <th className='border border-gray-300 px-2 py-2 text-xs font-medium'>IGV</th>
                                <th className='border border-gray-300 px-2 py-2 text-xs font-medium'>Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {cronograma.detallePeriodos.map((periodo, index) => (
                                <tr key={index} className={`hover:bg-gray-50 ${periodo.periodo === 0 ? 'bg-gray-100 font-semibold' : ''}`}>
                                    <td className='border border-gray-300 px-2 py-2 text-center text-xs'>
                                        {periodo.periodo === 0 ? 'Prepago' : periodo.periodo}
                                    </td>
                                    <td className='border border-gray-300 px-2 py-2 text-xs'>
                                        {formatDate(periodo.fecha)}
                                    </td>
                                    <td className='border border-gray-300 px-2 py-2 text-right text-xs'>
                                        {formatCurrency(periodo.montp)}
                                    </td>
                                    <td className={`border border-gray-300 px-2 py-2 text-right text-xs ${periodo.amortizacion < 0 ? 'text-red-600' : ''}`}>
                                        {formatCurrency(periodo.amortizacion)}
                                    </td>
                                    <td className='border border-gray-300 px-2 py-2 text-right text-xs'>
                                        {formatCurrency(periodo.interes)}
                                    </td>
                                    <td className='border border-gray-300 px-2 py-2 text-right text-xs'>
                                        {formatCurrency(periodo.comisionAdministracion)}
                                    </td>
                                    <td className='border border-gray-300 px-2 py-2 text-right text-xs'>
                                        {formatCurrency(periodo.igv)}
                                    </td>
                                    <td className='border border-gray-300 px-2 py-2 text-right text-xs font-medium'>
                                        {formatCurrency(periodo.total)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        );
    };

    return (
        <div className='space-y-6'>
            <div className='bg-white p-6 rounded-lg shadow-lg'>
                <h1 className='text-2xl font-bold text-gray-900 mb-6'>Simulador de Amortización Extraordinaria</h1>

                {/* Formulario de simulación */}
                <div className='bg-[#F8F9FA] p-6 rounded-lg mb-6'>
                    <h2 className='text-lg font-semibold text-blue-400 mb-4'>Datos para Simulación</h2>
                    <form onSubmit={simulacionForm.handleSubmit(onSimularAmortizacion)} className='space-y-6'>
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                            <div>
                                <CustomInput
                                    name='idCronograma'
                                    control={simulacionForm.control}
                                    label='ID del Cronograma'
                                    placeholder='Ingrese el ID del cronograma'
                                    type='number'
                                />
                                {simulacionForm.formState.errors.idCronograma && (
                                    <span className="text-red-500 text-xs mt-1 block">{simulacionForm.formState.errors.idCronograma.message}</span>
                                )}
                            </div>

                            <div>
                                <CustomInput
                                    name='montoAmortizacion'
                                    control={simulacionForm.control}
                                    label='Monto de Amortización'
                                    placeholder='Ingrese el monto de amortización'
                                    type='number'
                                    currencySymbol='S/.'
                                />
                                {simulacionForm.formState.errors.montoAmortizacion && (
                                    <span className="text-red-500 text-xs mt-1 block">{simulacionForm.formState.errors.montoAmortizacion.message}</span>
                                )}
                            </div>
                        </div>

                        <div className='flex justify-end'>
                            <button
                                type='submit'
                                disabled={isSubmitting}
                                className='bg-[#3498DB] hover:bg-[#2980B9] disabled:bg-gray-400 text-white font-medium py-3 px-8 rounded-lg transition-colors duration-200'
                            >
                                {isSubmitting ? 'Simulando...' : 'Simular Amortización'}
                            </button>
                        </div>
                    </form>
                </div>

                {/* Mensaje de resultado */}
                {submitMessage && (
                    <div className='mb-6'>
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
                        </div>
                    </div>
                )}

                {/* Resultados de la simulación */}
                {simulacionData && (
                    <div className='space-y-6'>
                        <h2 className='text-xl font-bold text-gray-900 border-b-2 border-blue-500 pb-2'>
                            Resultados de la Simulación
                        </h2>

                        {/* Cronograma Actual */}
                        {renderCronogramaComparativo(simulacionData.cronogramaActual, 'actual')}

                        {/* Opción 1: Reducir Periodos */}
                        {renderCronogramaComparativo(simulacionData.simulacionReducirPeriodos, 'opcion1')}

                        {/* Opción 2: Reducir Cuota */}
                        {renderCronogramaComparativo(simulacionData.simulacionReducirCuota, 'opcion2')}

                        {/* Resumen comparativo */}
                        <div className='bg-gray-50 p-6 rounded-lg'>
                            <h3 className='text-lg font-bold text-gray-900 mb-4'>📊 Resumen Comparativo</h3>
                            <div className='grid grid-cols-1 md:grid-cols-3 gap-4 text-sm'>
                                <div className='bg-blue-100 p-4 rounded-lg'>
                                    <h4 className='font-medium text-blue-800 mb-2'>Cronograma Actual</h4>
                                    <p>Total a Pagar: <span className='font-bold'>S/. {formatCurrency(simulacionData.cronogramaActual.totalAPagar)}</span></p>
                                    <p>Intereses: <span className='font-bold'>S/. {formatCurrency(simulacionData.cronogramaActual.totalIntereses)}</span></p>
                                </div>
                                
                                <div className='bg-green-100 p-4 rounded-lg'>
                                    <h4 className='font-medium text-green-800 mb-2'>Opción 1: Reducir Periodos</h4>
                                    <p>Total a Pagar: <span className='font-bold'>S/. {formatCurrency(simulacionData.simulacionReducirPeriodos.totalAPagar)}</span></p>
                                    <p className={`${simulacionData.simulacionReducirPeriodos.ahorroIntereses >= 0 ? 'text-green-600' : 'text-red-600'} font-bold`}>
                                        {simulacionData.simulacionReducirPeriodos.ahorroIntereses >= 0 ? 'Ahorro' : 'Incremento'}: S/. {formatCurrency(Math.abs(simulacionData.simulacionReducirPeriodos.ahorroIntereses))}
                                    </p>
                                </div>
                                
                                <div className='bg-yellow-100 p-4 rounded-lg'>
                                    <h4 className='font-medium text-yellow-800 mb-2'>Opción 2: Reducir Cuota</h4>
                                    <p>Total a Pagar: <span className='font-bold'>S/. {formatCurrency(simulacionData.simulacionReducirCuota.totalAPagar)}</span></p>
                                    <p className={`${simulacionData.simulacionReducirCuota.ahorroIntereses >= 0 ? 'text-green-600' : 'text-red-600'} font-bold`}>
                                        {simulacionData.simulacionReducirCuota.ahorroIntereses >= 0 ? 'Ahorro' : 'Incremento'}: S/. {formatCurrency(Math.abs(simulacionData.simulacionReducirCuota.ahorroIntereses))}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SimuladorCronogramasContainer;