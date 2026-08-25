'use client';

import { useState, useEffect } from 'react';
import { findEmpPatrim, listarEmisiones, obtenerCronograma, obtenerDetallePatrimonio, obtenerDetallePatrimonioWeb } from '../services/bonos.service';
import { PatrimonioItem, EmisionItem, EmisionesRequest, CronogramaRequest, CronogramaItem, DetallePatrimonioItem } from '../interfaces/bonos.interface';

export const BonosContainer = () => {
    const [companies, setCompanies] = useState<Array<{codlib: string, nomemp: string, codemp: string}>>([]);
    const [loading, setLoading] = useState(true);
    const [selectedCompany, setSelectedCompany] = useState('');
    const [selectedCodlib, setSelectedCodlib] = useState('');
    const [emisiones, setEmisiones] = useState<EmisionItem[]>([]);
    const [loadingEmisiones, setLoadingEmisiones] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [showDropdown, setShowDropdown] = useState(false);
    const [hasSearched, setHasSearched] = useState(false);
    
    // Estados para el modal de cronograma
    const [showCronogramaModal, setShowCronogramaModal] = useState(false);
    const [cronogramaData, setCronogramaData] = useState<any>(null);
    const [loadingCronograma, setLoadingCronograma] = useState(false);
    const [selectedEmision, setSelectedEmision] = useState<EmisionItem | null>(null);
    const [mostrarConsolidado, setMostrarConsolidado] = useState(false);
    const [showConsolidadoModal, setShowConsolidadoModal] = useState(false);
    const [detallePatrimonio, setDetallePatrimonio] = useState<DetallePatrimonioItem[]>([]);
    const [loadingDetallePatrimonio, setLoadingDetallePatrimonio] = useState(false);

    useEffect(() => {
        const fetchPatrimonios = async () => {
            try {
                setLoading(true);
                const response = await findEmpPatrim();
                console.log('Response from API:', response);
                
                const responseData = response as any;
                const patrimoniosData = responseData.body?.lista || responseData.lista || responseData || [];
                
                const patrimoniosFormateados = patrimoniosData.map((patr: any) => ({
                    codlib: patr.codlib || '',
                    nomemp: patr.nomemp || patr.nombre || '',
                    codemp: patr.codemp || patr.codigo || patr.id || ''
                }));
                
                console.log('Patrimonios formateados:', patrimoniosFormateados);
                setCompanies(patrimoniosFormateados);
            } catch (error) {
                console.error('Error fetching patrimonios:', error);
                // Fallback con datos de ejemplo
                setCompanies([
                    { codlib: "500", nomemp: "PATRIMONIO EJEMPLO 1", codemp: "001" },
                    { codlib: "501", nomemp: "PATRIMONIO EJEMPLO 2", codemp: "002" }
                ]);
            } finally {
                setLoading(false);
            }
        };

        fetchPatrimonios();
    }, []);

    // Cerrar dropdown cuando se hace clic fuera
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as Element;
            if (!target.closest('.patrimonio-search')) {
                setShowDropdown(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    // Filtrar patrimonios según el término de búsqueda
    const filteredCompanies = companies.filter(company => 
        company.nomemp.toLowerCase().includes(searchTerm.toLowerCase()) ||
        company.codlib.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Función para seleccionar patrimonio
    const handleSelectCompany = (patrimonio: {codlib: string, nomemp: string, codemp: string}) => {
        setSelectedCompany(patrimonio.codemp);
        setSelectedCodlib(patrimonio.codlib);
        setSearchTerm(`${patrimonio.codlib} - ${patrimonio.nomemp}`);
        setShowDropdown(false);
    };

    // Función para manejar el Enter en el input
    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && filteredCompanies.length > 0) {
            handleSelectCompany(filteredCompanies[0]);
        } else if (e.key === 'Escape') {
            setShowDropdown(false);
        }
    };

    // Función para buscar emisiones
    const handleBuscar = async () => {
        if (!selectedCodlib) {
            alert('Por favor seleccione un patrimonio');
            return;
        }

        setLoadingEmisiones(true);
        setHasSearched(true);

        try {
            const request: EmisionesRequest = {
                idfide: selectedCodlib,
                pageSize: 5,
                pageNumber: 1,
                orderColumn: "fechaEmision",
                orderDirection: "DESC"
            };

            console.log('🚀 Buscando emisiones con request:', request);
            const response = await listarEmisiones(request);
            console.log('✅ Emisiones obtenidas:', response);

            setEmisiones(response.data.content || []);
            // Mostrar automáticamente los totales consolidados cuando se obtienen emisiones
            setMostrarConsolidado(true);
        } catch (error) {
            console.error('❌ Error al buscar emisiones:', error);
            setEmisiones([]);
            setMostrarConsolidado(false);
        } finally {
            setLoadingEmisiones(false);
        }
    };

    // Función para abrir el modal de cronograma
    const handleVerCronograma = async (emision: EmisionItem) => {
        setSelectedEmision(emision);
        setShowCronogramaModal(true);
        setLoadingCronograma(true);

        try {
            const request: CronogramaRequest = {
                codPais: emision.codPais,
                codMone: emision.codMone,
                codEmi: emision.codEmi,
                codInve: emision.codInve,
                origen: emision.origen
            };

            console.log('🚀 Obteniendo cronograma para:', request);
            const cronograma = await obtenerCronograma(request);
            setCronogramaData(cronograma);
        } catch (error) {
            console.error('❌ Error al obtener cronograma:', error);
            setCronogramaData(null);
        } finally {
            setLoadingCronograma(false);
        }
    };

    // Función para mostrar modal consolidado y llamar API
    const handleVerConsolidado = async () => {
        if (!selectedCodlib) {
            console.error('No hay patrimonio seleccionado');
            return;
        }

        if (!emisiones || emisiones.length === 0) {
            console.error('No hay emisiones disponibles');
            return;
        }

        setShowConsolidadoModal(true);
        setLoadingDetallePatrimonio(true);

        try {
            // Obtener todos los codInve de las emisiones y concatenarlos con comas
            const codInves = emisiones.map(emision => emision.codInve).join(',');
            
            console.log('🚀 Obteniendo detalle de patrimonio web para:', {
                codPatrim: selectedCodlib,
                codInve: codInves
            });
            
            const detalle = await obtenerDetallePatrimonioWeb({
                codPatrim: selectedCodlib,
                codInve: codInves
            });
            
            setDetallePatrimonio(Array.isArray(detalle) ? detalle : []);
        } catch (error) {
            console.error('❌ Error al obtener detalle de patrimonio:', error);
            setDetallePatrimonio([]);
        } finally {
            setLoadingDetallePatrimonio(false);
        }
    };

    // Calcular totales consolidados
    const calcularTotales = () => {
        if (!emisiones || emisiones.length === 0) {
            return {
                totalNumValores: 0,
                totalMontoEmitido: 0,
                totalNominalPagar: 0
            };
        }

        return {
            totalNumValores: emisiones.reduce((sum, emision) => sum + (emision.numValores || 0), 0),
            totalMontoEmitido: emisiones.reduce((sum, emision) => sum + (emision.montoEmitido || 0), 0),
            totalNominalPagar: emisiones.reduce((sum, emision) => sum + (emision.nominalPagar || 0), 0)
        };
    };

    const totales = calcularTotales();

    return (
        <div className='w-full space-y-4 p-6'>
            <h1 className='text-2xl font-bold'>Bonos</h1>
            
            {/* Sección de búsqueda */}
            <div className='bg-white p-4 rounded-lg shadow'>
                <div className='grid grid-cols-2 gap-4'>
                    {/* Dropdown de patrimonio */}
                    <div className='relative patrimonio-search'>
                        <input
                            type="text"
                            placeholder="Seleccione patrimonio..."
                            className='border border-gray-300 p-2 rounded-lg w-full focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors duration-200'
                            value={searchTerm}
                            onChange={(e) => {
                                setSearchTerm(e.target.value);
                                setShowDropdown(true);
                                if (e.target.value === '') {
                                    setSelectedCompany('');
                                    setSelectedCodlib('');
                                }
                            }}
                            onFocus={() => setShowDropdown(true)}
                            onKeyDown={handleKeyDown}
                            disabled={loading}
                        />
                        {showDropdown && !loading && (
                            <div className='absolute z-10 w-full bg-white border border-gray-300 rounded-lg mt-1 max-h-60 overflow-y-auto shadow-lg'>
                                {filteredCompanies.length > 0 ? (
                                    filteredCompanies.map((patrimonio, index) => (
                                        <div
                                            key={index}
                                            className='p-2 hover:bg-blue-50 cursor-pointer border-b border-gray-100 last:border-b-0 first:rounded-t-lg last:rounded-b-lg transition-colors duration-150'
                                            onClick={() => handleSelectCompany(patrimonio)}
                                        >
                                            {patrimonio.codlib} - {patrimonio.nomemp}
                                        </div>
                                    ))
                                ) : (
                                    <div className='p-2 text-gray-500 italic'>
                                        No se encontraron resultados
                                    </div>
                                )}
                            </div>
                        )}
                        {loading && (
                            <div className='absolute right-2 top-2'>
                                <div className='animate-spin h-4 w-4 border-2 border-blue-500 border-t-transparent rounded-full'></div>
                            </div>
                        )}
                    </div>

                    {/* Botones */}
                    <div className='flex gap-3'>
                        <button 
                            className='bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 disabled:bg-gray-400 transition-colors duration-200 shadow-sm font-medium'
                            onClick={handleBuscar}
                            disabled={loadingEmisiones || !selectedCodlib}
                        >
                            {loadingEmisiones ? 'Buscando...' : 'Buscar'}
                        </button>
                        
                        <button 
                            className='bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 disabled:bg-gray-400 transition-colors duration-200 shadow-sm font-medium'
                            onClick={handleVerConsolidado}
                            disabled={!selectedCodlib || loadingEmisiones || !hasSearched || emisiones.length === 0}
                        >
                            Ver Consolidado
                        </button>
                    </div>
                </div>
            </div>

            {/* Tabla de resultados */}
            <div className='bg-white p-4 rounded-lg shadow'>
                {loadingEmisiones ? (
                    <div className='text-center py-8'>
                        <div className='animate-spin mx-auto h-8 w-8 border-2 border-blue-500 border-t-transparent rounded-full'></div>
                        <p className='mt-2'>Cargando emisiones de bonos...</p>
                    </div>
                ) : !hasSearched ? (
                    <div className='text-center py-8'>
                        <p className='text-gray-500'>No hay emisiones para mostrar. Seleccione un patrimonio y haga clic en Buscar.</p>
                    </div>
                ) : emisiones.length === 0 ? (
                    <div className='text-center py-8'>
                        <p className='text-gray-500'>No se encontraron emisiones para el patrimonio seleccionado.</p>
                    </div>
                ) : (
                    <div className='overflow-x-auto'>
                        <table className='w-full border-collapse border border-gray-200 rounded-lg overflow-hidden shadow-sm'>
                            <thead>
                                <tr className='bg-blue-500 border-b-2 border-blue-600' style={{ backgroundColor: '#3b82f6' }}>
                                    <th className='border-r border-blue-400 p-3 text-left text-sm font-medium text-white first:rounded-tl-lg last:rounded-tr-lg' style={{ backgroundColor: '#3b82f6', color: 'white' }}>Emisión</th>
                                    <th className='border-r border-blue-400 p-3 text-left text-sm font-medium text-white' style={{ backgroundColor: '#3b82f6', color: 'white' }}>N° valores</th>
                                    <th className='border-r border-blue-400 p-3 text-left text-sm font-medium text-white' style={{ backgroundColor: '#3b82f6', color: 'white' }}>Valor de cupón</th>
                                    <th className='border-r border-blue-400 p-3 text-left text-sm font-medium text-white' style={{ backgroundColor: '#3b82f6', color: 'white' }}>Monto emitido</th>
                                    <th className='border-r border-blue-400 p-3 text-left text-sm font-medium text-white' style={{ backgroundColor: '#3b82f6', color: 'white' }}>Nominal por pagar</th>
                                    <th className='border-r border-blue-400 p-3 text-left text-sm font-medium text-white' style={{ backgroundColor: '#3b82f6', color: 'white' }}>Fecha Emi.</th>
                                    <th className='border-r border-blue-400 p-3 text-left text-sm font-medium text-white' style={{ backgroundColor: '#3b82f6', color: 'white' }}>Fecha Venc.</th>
                                    <th className='border-r border-blue-400 p-3 text-left text-sm font-medium text-white' style={{ backgroundColor: '#3b82f6', color: 'white' }}>Tasa Cupón</th>
                                    <th className='p-3 text-left text-sm font-medium text-white last:rounded-tr-lg' style={{ backgroundColor: '#3b82f6', color: 'white' }}>Acción</th>
                                </tr>
                            </thead>
                            <tbody className='bg-white divide-y divide-gray-100'>
                                {emisiones.map((emision, index) => (
                                    <tr key={emision.codEmision || index} className='hover:bg-gray-50 transition-colors duration-200'>
                                        <td className='border-r border-gray-100 p-3 text-sm text-blue-600 font-medium'>{emision.codEmision}</td>
                                        <td className='border-r border-gray-100 p-3 text-sm'>{emision.numValores}</td>
                                        <td className='border-r border-gray-100 p-3 text-sm'>
                                            {new Intl.NumberFormat('es-PE', {
                                                style: 'decimal',
                                                minimumFractionDigits: 2
                                            }).format(emision.valorCupon)}
                                        </td>
                                        <td className='border-r border-gray-100 p-3 text-sm'>
                                            {new Intl.NumberFormat('es-PE', {
                                                style: 'decimal',
                                                minimumFractionDigits: 2
                                            }).format(emision.montoEmitido)}
                                        </td>
                                        <td className='border-r border-gray-100 p-3 text-sm'>
                                            {new Intl.NumberFormat('es-PE', {
                                                style: 'decimal',
                                                minimumFractionDigits: 2
                                            }).format(emision.nominalPagar)}
                                        </td>
                                        <td className='border-r border-gray-100 p-3 text-sm'>{emision.fechaEmision}</td>
                                        <td className='border-r border-gray-100 p-3 text-sm'>{emision.fechaVencimiento}</td>
                                        <td className='border-r border-gray-100 p-3 text-sm'>{emision.tasaCupon.toFixed(0)}% {emision.codMone === 'SOL' ? 'TEA' : 'TNA'}</td>
                                        <td className='p-3 text-sm'>
                                            <button 
                                                className='bg-blue-800 text-white px-3 py-1 rounded-lg text-xs hover:bg-blue-900 transition-colors duration-200 shadow-sm'
                                                onClick={() => handleVerCronograma(emision)}
                                            >
                                                Ver Cronograma
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                
                                {/* Fila de totales consolidados */}
                                {mostrarConsolidado && emisiones.length > 0 && (
                                    <tr className='bg-blue-50 border-t-2 border-blue-200 font-semibold'>
                                        <td className='border-r border-gray-100 p-3 text-sm text-blue-800 font-bold'>TOTAL CONSOLIDADO</td>
                                        <td className='border-r border-gray-100 p-3 text-sm text-blue-800 font-bold'>
                                            {totales.totalNumValores.toLocaleString('es-PE')}
                                        </td>
                                        <td className='border-r border-gray-100 p-3 text-sm'>-</td>
                                        <td className='border-r border-gray-100 p-3 text-sm text-blue-800 font-bold'>
                                            {new Intl.NumberFormat('es-PE', {
                                                style: 'decimal',
                                                minimumFractionDigits: 2
                                            }).format(totales.totalMontoEmitido)}
                                        </td>
                                        <td className='border-r border-gray-100 p-3 text-sm text-blue-800 font-bold'>
                                            {new Intl.NumberFormat('es-PE', {
                                                style: 'decimal',
                                                minimumFractionDigits: 2
                                            }).format(totales.totalNominalPagar)}
                                        </td>
                                        <td className='border-r border-gray-100 p-3 text-sm'>-</td>
                                        <td className='border-r border-gray-100 p-3 text-sm'>-</td>
                                        <td className='border-r border-gray-100 p-3 text-sm'>-</td>
                                        <td className='p-3 text-sm'>-</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>

                        {/* Paginación */}
                        <div className='flex items-center justify-between mt-4 px-3'>
                            <button 
                                className='flex items-center text-sm text-gray-600 hover:text-gray-800'
                                disabled={true}
                            >
                                <span className='mr-1'>←</span>
                                Atrás
                            </button>
                            
                            <div className='flex space-x-2'>
                                <button className='bg-blue-600 text-white px-3 py-1 rounded text-sm'>
                                    1
                                </button>
                            </div>
                            
                            <button 
                                className='flex items-center text-sm text-gray-600 hover:text-gray-800'
                                disabled={true}
                            >
                                Siguiente
                                <span className='ml-1'>→</span>
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Modal de Cronograma */}
            {showCronogramaModal && (
                <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4'>
                    <div className='bg-white rounded-[10px] shadow-lg w-full max-w-7xl h-[90vh] flex flex-col'>
                        {/* Header del modal */}
                        <div className='flex justify-between items-center p-6 border-b border-[#E4E7EC] bg-white rounded-t-[10px]'>
                            <div className='text-center flex-1'>
                                <h2 className='text-2xl font-bold text-[#14205B] mb-1'>
                                    {cronogramaData?.name
                                        ? cronogramaData.name.trim()
                                        : 'PAT.EN FID LIZZO-D.LEG'
                                    }
                                </h2>
                                <h3 className='text-lg text-[#667085]'>Cronograma de Bonos</h3>
                            </div>
                            <div className='flex items-center gap-4'>
                                <button className='border border-[#D0D5DD] text-[#344054] font-semibold px-4 py-2 rounded-lg text-sm hover:bg-[#F9FAFB] flex items-center gap-2 transition-colors duration-200'>
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z"/>
                                    </svg>
                                    Descargar
                                </button>
                                <button
                                    onClick={() => {
                                        setShowCronogramaModal(false);
                                        setCronogramaData([]);
                                        setSelectedEmision(null);
                                    }}
                                    className='text-[#667085] hover:text-[#344054] text-3xl font-light'
                                >
                                    ×
                                </button>
                            </div>
                        </div>

                        <div className='flex-1 overflow-hidden bg-[#F9FAFB] p-6'>
                            {loadingCronograma ? (
                                <div className='flex justify-center items-center h-32'>
                                    <div className='animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full'></div>
                                    <span className='ml-3'>Cargando cronograma...</span>
                                </div>
                            ) : (
                                <div className='h-full flex flex-col'>
                                    {/* Información de la emisión */}
                                    <div className='grid grid-cols-3 gap-6 mb-6'>
                                        <div className='space-y-4'>
                                            <div>
                                                <label className='text-sm text-[#56629C] mb-1 block'>Valor</label>
                                                <div className='bg-white border border-[#E4E7EC] rounded-[10px] p-3'>
                                                    <span className='text-sm text-[#14205B]'>
                                                        {cronogramaData?.valorIcp || selectedEmision?.codEmision || 'PESPFLZW00040001'}
                                                    </span>
                                                </div>
                                            </div>
                                            <div>
                                                <label className='text-sm text-[#56629C] mb-1 block'>Fecha de Emisión</label>
                                                <div className='bg-white border border-[#E4E7EC] rounded-[10px] p-3'>
                                                    <span className='text-sm text-[#14205B]'>
                                                        {cronogramaData?.fechaEmision || selectedEmision?.fechaEmision || '14/07/2025'}
                                                    </span>
                                                </div>
                                            </div>
                                            <div>
                                                <label className='text-sm text-[#56629C] mb-1 block'>Monto Emisión</label>
                                                <div className='bg-white border border-[#E4E7EC] rounded-[10px] p-3'>
                                                    <span className='text-sm text-[#14205B]'>
                                                        {cronogramaData?.simbMoneda || 'S/.'} {(cronogramaData?.monEmision || selectedEmision?.montoEmitido || 1812036.00).toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className='space-y-4'>
                                            <div>
                                                <label className='text-sm text-[#56629C] mb-1 block'>Tasa cupón</label>
                                                <div className='bg-white border border-[#E4E7EC] rounded-[10px] p-3'>
                                                    <span className='text-sm text-[#14205B]'>
                                                        {(cronogramaData?.tasaCupon || selectedEmision?.tasaCupon || 19.00).toFixed(2)} % TEA
                                                    </span>
                                                </div>
                                            </div>
                                            <div>
                                                <label className='text-sm text-[#56629C] mb-1 block'>Fecha Venc.</label>
                                                <div className='bg-white border border-[#E4E7EC] rounded-[10px] p-3'>
                                                    <span className='text-sm text-[#14205B]'>
                                                        {cronogramaData?.fechaVencimiento || selectedEmision?.fechaVencimiento || '26/07/2028'}
                                                    </span>
                                                </div>
                                            </div>
                                            <div>
                                                <label className='text-sm text-[#56629C] mb-1 block'>Moneda</label>
                                                <div className='bg-white border border-[#E4E7EC] rounded-[10px] p-3'>
                                                    <span className='text-sm text-[#14205B]'>
                                                        {cronogramaData?.desMoneda || selectedEmision?.codMone || 'SOL'}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className='space-y-4'>
                                            <div>
                                                <label className='text-sm text-[#56629C] mb-1 block'>Valor Cupón</label>
                                                <div className='bg-white border border-[#E4E7EC] rounded-[10px] p-3'>
                                                    <span className='text-sm text-[#14205B]'>
                                                        {cronogramaData?.simbMoneda || 'S/.'} {(cronogramaData?.valorCupon || selectedEmision?.valorCupon || 302006.00).toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                                    </span>
                                                </div>
                                            </div>
                                            <div>
                                                <label className='text-sm text-[#56629C] mb-1 block'>Cantidad de cupones</label>
                                                <div className='bg-white border border-[#E4E7EC] rounded-[10px] p-3'>
                                                    <span className='text-sm text-[#14205B]'>
                                                        {cronogramaData?.numCupones || selectedEmision?.numValores || '36'}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Tabla del cronograma */}
                                    <div className='flex-1 bg-white rounded-[10px] border border-[#E4E7EC] overflow-hidden'>
                                        <div className='overflow-x-auto h-full'>
                                            <table className='w-full border-collapse table-fixed'>
                                                <colgroup>
                                                    <col style={{ width: '70px' }} />
                                                    <col style={{ width: '100px' }} />
                                                    <col style={{ width: '110px' }} />
                                                    <col style={{ width: '150px' }} />
                                                    <col style={{ width: '110px' }} />
                                                    <col style={{ width: '100px' }} />
                                                    <col style={{ width: '110px' }} />
                                                    <col style={{ width: '80px' }} />
                                                    <col style={{ width: '90px' }} />
                                                    <col style={{ width: '110px' }} />
                                                </colgroup>
                                                <thead className='sticky top-0 z-10'>
                                                    <tr className='bg-[#EFF4FF] border-b border-[#E4E7EC]'>
                                                        <th className='border-r border-[#E4E7EC] px-4 py-3 text-left text-sm font-bold text-[#14205B]'>N° cuota</th>
                                                        <th className='border-r border-[#E4E7EC] px-4 py-3 text-left text-sm font-bold text-[#14205B]'>Fecha Vto.</th>
                                                        <th className='border-r border-[#E4E7EC] px-4 py-3 text-left text-sm font-bold text-[#14205B]'>Amortización</th>
                                                        <th className='border-r border-[#E4E7EC] px-4 py-3 text-left text-sm font-bold text-[#14205B]'>Intereses</th>
                                                        <th className='border-r border-[#E4E7EC] px-4 py-3 text-left text-sm font-bold text-[#14205B]'>Monto de Cuota</th>
                                                        <th className='border-r border-[#E4E7EC] px-4 py-3 text-left text-sm font-bold text-[#14205B]'>Estado</th>
                                                        <th className='border-r border-[#E4E7EC] px-4 py-3 text-left text-sm font-bold text-[#14205B]'>Total Obligación</th>
                                                        <th className='border-r border-[#E4E7EC] px-4 py-3 text-left text-sm font-bold text-[#14205B]'>Comisión de Admin.</th>
                                                        <th className='border-r border-[#E4E7EC] px-4 py-3 text-left text-sm font-bold text-[#14205B]'>IGV</th>
                                                        <th className='px-4 py-3 text-left text-sm font-bold text-[#14205B]'>Total Comisión</th>
                                                    </tr>
                                                </thead>
                                                <tbody className='bg-white'>
                                                    {!cronogramaData || cronogramaData.length === 0 ? (
                                                        // Datos de ejemplo basados en la imagen
                                                        <>
                                                            <tr className='border-b border-[#E4E7EC] hover:bg-[#F9FAFB]'>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-center text-sm text-[#344054]'>1</td>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-sm text-[#344054]'>26/08/2025</td>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-sm text-right text-[#344054]'>S/. 0.00</td>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-sm text-right text-[#344054]'>S/. 6,340.65</td>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-sm text-right font-medium text-[#344054]'>S/. 6,340.65</td>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-sm'>
                                                                    <span className='inline-block px-2 py-1 text-xs font-bold rounded-[4px] bg-[#ECFDF3] text-[#027A48]'>Pagado</span>
                                                                </td>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-sm text-right text-[#344054]'>S/. 0.00</td>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-sm text-right text-[#344054]'>S/. 0.00</td>
                                                                <td className='px-4 py-3 text-sm text-right font-medium text-[#344054]'>S/. 0.00</td>
                                                            </tr>
                                                            <tr className='border-b border-[#E4E7EC] hover:bg-[#F9FAFB]'>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-center text-sm text-[#344054]'>2</td>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-sm text-[#344054]'>26/09/2025</td>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-sm text-right text-[#344054]'>S/. 0.00</td>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-sm text-right text-[#344054]'>S/. 4,557.89</td>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-sm text-right font-medium text-[#344054]'>S/. 4,557.89</td>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-sm'>
                                                                    <span className='inline-block px-2 py-1 text-xs font-bold rounded-[4px] bg-[#ECFDF3] text-[#027A48]'>Pagado</span>
                                                                </td>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-sm text-right text-[#344054]'>S/. 0.00</td>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-sm text-right text-[#344054]'>S/. 0.00</td>
                                                                <td className='px-4 py-3 text-sm text-right font-medium text-[#344054]'>S/. 0.00</td>
                                                            </tr>
                                                            <tr className='border-b border-[#E4E7EC] hover:bg-[#F9FAFB]'>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-center text-sm text-[#344054]'>3</td>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-sm text-[#344054]'>26/10/2025</td>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-sm text-right text-[#344054]'>S/. 0.00</td>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-sm text-right text-[#344054]'>S/. 4,409.80</td>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-sm text-right font-medium text-[#344054]'>S/. 4,409.80</td>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-sm'>
                                                                    <span className='inline-block px-2 py-1 text-xs font-bold rounded-[4px] bg-[#ECFDF3] text-[#027A48]'>Pagado</span>
                                                                </td>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-sm text-right text-[#344054]'>S/. 0.00</td>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-sm text-right text-[#344054]'>S/. 0.00</td>
                                                                <td className='px-4 py-3 text-sm text-right font-medium text-[#344054]'>S/. 0.00</td>
                                                            </tr>
                                                            <tr className='border-b border-[#E4E7EC] hover:bg-[#F9FAFB]'>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-center text-sm text-[#344054]'>4</td>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-sm text-[#344054]'>26/11/2025</td>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-sm text-right text-[#344054]'>S/. 0.00</td>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-sm text-right text-[#344054]'>S/. 4,557.89</td>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-sm text-right font-medium text-[#344054]'>S/. 4,557.89</td>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-sm'>
                                                                    <span className='inline-block px-2 py-1 text-xs font-bold rounded-[4px] bg-[#FFFAEB] text-[#B54708]'>Pendiente</span>
                                                                </td>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-sm text-right text-[#344054]'>S/. 0.00</td>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-sm text-right text-[#344054]'>S/. 0.00</td>
                                                                <td className='px-4 py-3 text-sm text-right font-medium text-[#344054]'>S/. 0.00</td>
                                                            </tr>
                                                        </>
                                                    ) : (
                                                        cronogramaData?.detail?.map((item, index) => (
                                                            <tr key={index} className='border-b border-[#E4E7EC] hover:bg-[#F9FAFB]'>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-center text-sm font-medium text-[#344054]'>
                                                                    {item.numCuota || index + 1}
                                                                </td>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-sm text-[#344054]'>
                                                                    {item.fechaVencimiento}
                                                                </td>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-sm text-right text-[#344054]'>
                                                                    {cronogramaData.simbMoneda || 'S/.'} {(item.montoAmortizacion || 0).toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                                                </td>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-sm text-right text-[#344054]'>
                                                                    {cronogramaData.simbMoneda || 'S/.'} {(item.montoInteres || 0).toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                                                </td>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-sm text-right font-medium text-[#344054]'>
                                                                    {cronogramaData.simbMoneda || 'S/.'} {(item.montoCuota || 0).toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                                                </td>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-sm'>
                                                                    <span className={`inline-block px-2 py-1 text-xs font-bold rounded-[4px] ${
                                                                        item.estado === 'PAGADO' || item.estado === 'Pagado'
                                                                            ? 'bg-[#ECFDF3] text-[#027A48]'
                                                                            : 'bg-[#FFFAEB] text-[#B54708]'
                                                                    }`}>
                                                                        {item.estado || 'Pendiente'}
                                                                    </span>
                                                                </td>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-sm text-right text-[#344054]'>
                                                                    {cronogramaData.simbMoneda || 'S/.'} {(item.subComision || 0).toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                                                </td>
                                                                <td className='border-r border-[#E4E7EC] px-4 py-3 text-sm text-right text-[#344054]'>
                                                                    {cronogramaData.simbMoneda || 'S/.'} {(item.igv || 0).toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                                                </td>
                                                                <td className='px-4 py-3 text-sm text-right font-medium text-[#344054]'>
                                                                    {cronogramaData.simbMoneda || 'S/.'} {(item.totalComision || 0).toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                                                </td>
                                                            </tr>
                                                        ))
                                                    )}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Modal Detalle Patrimonio Consolidado */}
            {showConsolidadoModal && (
                <div className='fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4'>
                    <div className='bg-white rounded-lg shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden'>
                        <div className='bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 flex items-center justify-between'>
                            <h2 className='text-xl font-bold'>Detalle de Patrimonio Consolidado</h2>
                            <button 
                                onClick={() => setShowConsolidadoModal(false)}
                                className='text-white hover:bg-white hover:bg-opacity-20 rounded-lg p-2 transition-colors duration-200'
                            >
                                <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
                                </svg>
                            </button>
                        </div>
                        
                        <div className='p-6 overflow-y-auto max-h-[calc(90vh-80px)]'>
                            {loadingDetallePatrimonio ? (
                                <div className='flex items-center justify-center py-12'>
                                    <div className='animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full'></div>
                                    <span className='ml-3 text-gray-600'>Cargando detalle de patrimonio...</span>
                                </div>
                            ) : (
                                <div className='overflow-x-auto'>
                                    <table className='min-w-full bg-white rounded-lg overflow-hidden shadow-sm'>
                                        <thead>
                                            <tr>
                                                <th className='border-r border-blue-400 p-3 text-left text-sm font-medium text-white' style={{ backgroundColor: '#3b82f6', color: 'white' }}>
                                                    Cod de Cliente
                                                </th>
                                                <th className='border-r border-blue-400 p-3 text-left text-sm font-medium text-white' style={{ backgroundColor: '#3b82f6', color: 'white' }}>
                                                    Nombre Cliente
                                                </th>
                                                <th className='border-r border-blue-400 p-3 text-left text-sm font-medium text-white' style={{ backgroundColor: '#3b82f6', color: 'white' }}>
                                                    Nro de Cupones
                                                </th>
                                                <th className='border-r border-blue-400 p-3 text-left text-sm font-medium text-white' style={{ backgroundColor: '#3b82f6', color: 'white' }}>
                                                    Moneda
                                                </th>
                                                <th className='border-r border-blue-400 p-3 text-left text-sm font-medium text-white' style={{ backgroundColor: '#3b82f6', color: 'white' }}>
                                                    Nominal a Pagar
                                                </th>
                                                <th className='p-3 text-left text-sm font-medium text-white' style={{ backgroundColor: '#3b82f6', color: 'white' }}>
                                                    Porcentaje
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {detallePatrimonio && detallePatrimonio.length > 0 ? (
                                                detallePatrimonio.map((item, index) => (
                                                    <tr key={index} className='border-b border-gray-200 hover:bg-gray-50 transition-colors duration-200 bg-white'>
                                                        <td className='border-r border-gray-100 p-3 text-sm font-medium text-gray-900'>
                                                            {item.codCli}
                                                        </td>
                                                        <td className='border-r border-gray-100 p-3 text-sm text-gray-900'>
                                                            {item.nomCli}
                                                        </td>
                                                        <td className='border-r border-gray-100 p-3 text-sm text-center text-gray-900'>
                                                            {item.nroCupones.toLocaleString('es-PE')}
                                                        </td>
                                                        <td className='border-r border-gray-100 p-3 text-sm text-center text-gray-900'>
                                                            {item.moneda}
                                                        </td>
                                                        <td className='border-r border-gray-100 p-3 text-sm text-right text-gray-900'>
                                                            {item.moneda} {item.monPagar.toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                                        </td>
                                                        <td className='p-3 text-sm text-right text-gray-900'>
                                                            {item.porcentaje.toFixed(2)}%
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan={6} className='p-8 text-center text-gray-500'>
                                                        No hay datos de detalle de patrimonio disponibles
                                                    </td>
                                                </tr>
                                            )}
                                            
                                            {/* Fila de totales consolidados para inversionistas */}
                                            {detallePatrimonio && detallePatrimonio.length > 0 && (
                                                <tr className='bg-blue-50 border-t-2 border-blue-200 font-semibold'>
                                                    <td className='border-r border-gray-100 p-3 text-sm text-blue-800 font-bold' colSpan={2}>
                                                        TOTAL CONSOLIDADO PARA INVERSIONISTAS
                                                    </td>
                                                    <td className='border-r border-gray-100 p-3 text-sm text-center text-blue-800 font-bold'>
                                                        {detallePatrimonio.reduce((sum, item) => sum + (item.nroCupones || 0), 0).toLocaleString('es-PE')}
                                                    </td>
                                                    <td className='border-r border-gray-100 p-3 text-sm text-center'>-</td>
                                                    <td className='border-r border-gray-100 p-3 text-sm text-right text-blue-800 font-bold'>
                                                        {detallePatrimonio.reduce((sum, item) => sum + (item.monPagar || 0), 0).toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                                    </td>
                                                    <td className='p-3 text-sm text-right text-blue-800 font-bold'>
                                                        {detallePatrimonio.reduce((sum, item) => sum + (item.porcentaje || 0), 0).toFixed(2)}%
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};