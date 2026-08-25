'use client';

import { useState, useEffect } from 'react';
import {
    findEmpPatrim,
    findObligacionesByCodemp,
    findCronogramas,
    registrarObligacion,
    uploadSt,
    importObligacion,
    saveAprobacion,
    actualizarEstadoDetalle
} from '../services/obligaciones.service';
import { useOperacionesPermissions } from 'modules/operaciones/hooks/useOperacionesPermissions';

interface ObligacionItem {
    patrimonio: string;
    referencia: string; // glsa02
    tipo: string; // timp02Desc
    estado: string; // est02Desc
    codlib: string;
    nomemp: string;
    codemp: string;
    cobl02: string; // ID para cronogramas
}

interface ObligacionResponse {
    glsa02: string;
    timp02Desc: string;
    est02Desc: string;
    codlib: string;
    nomemp: string;
    codemp: string;
    cobl02: string; // Agregamos el ID para cronogramas
}

interface CronogramaItem {
    nroCuota: number;
    fechaPago: string;
    moneda: string;
    saldoCapital: number;
    amortizacion: number;
    intereses: number;
    totalCuota: number;
    referencia: string;
    monedaCa: string;
    comAdm: number;
    igv: number;
    totalComAdm: number;
    estado: string;
    estadoNumerico: number | string; // 0=Programado, 1=Pendiente, 3=Pagado
}

export const ObligacionesContainerSimple = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [companies, setCompanies] = useState<Array<{libreria: string, nomemp: string, codemp: string}>>([]);
    const [selectedObligacion, setSelectedObligacion] = useState<ObligacionItem | null>(null);
    const [loading, setLoading] = useState(true);
    const [selectedCompany, setSelectedCompany] = useState('');
    const [selectedStatus, setSelectedStatus] = useState(''); // Iniciar con Todos los estados
    const [obligaciones, setObligaciones] = useState<ObligacionItem[]>([]);
    const [loadingObligaciones, setLoadingObligaciones] = useState(false);
    const [showNewObligacionModal, setShowNewObligacionModal] = useState(false);
    const [tipoIntermediario, setTipoIntermediario] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [showDropdown, setShowDropdown] = useState(false);
    const [hasSearched, setHasSearched] = useState(false); // Nuevo estado para rastrear si se ha buscado
    const [showCronogramaModal, setShowCronogramaModal] = useState(false);
    const [cronogramaData, setCronogramaData] = useState<CronogramaItem[]>([]);
    const [loadingCronograma, setLoadingCronograma] = useState(false);
    const [selectedCobl02, setSelectedCobl02] = useState('');
    
    // Estados para el formulario de nueva obligación
    const [formData, setFormData] = useState({
        emision: '',
        intermediario: '',
        archivo: null as File | null
    });
    const [savingObligacion, setSavingObligacion] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [editingObligacion, setEditingObligacion] = useState<ObligacionItem | null>(null);
    
    // Estados para el modal de aprobación
    const [showAprobacionModal, setShowAprobacionModal] = useState(false);
    const [aprobacionObligacion, setAprobacionObligacion] = useState<ObligacionItem | null>(null);
    const [comentarios, setComentarios] = useState('');
    const [savingAprobacion, setSavingAprobacion] = useState(false);
    
    // Estados para actualizar estado de detalle de cronograma
    const [updatingEstadoDetailId, setUpdatingEstadoDetailId] = useState<string | null>(null);
    const [updatingEstadoLoading, setUpdatingEstadoLoading] = useState(false);

    // Verificar permisos de aprobación desde la API
    const { hasApprovalPermission, isLoading: isLoadingPermissions } = useOperacionesPermissions();

    useEffect(() => {
        const fetchEmpresas = async () => {
            try {
                const response = await findEmpPatrim();
                console.log('Response from API:', response); // Para debug
                
                // Asumiendo que la respuesta tiene una estructura similar al otro endpoint
                const responseData = response as any;
                const empresasData = responseData.body?.lista || responseData.lista || responseData || [];
                
                const empresasFormateadas = empresasData.map((emp: any) => ({
                    libreria: emp.libreria || emp.codigo || '',
                    nomemp: emp.nomemp || emp.nombre || '',
                    codemp: emp.codemp || emp.codigo || emp.id || ''
                }));
                
                setCompanies(empresasFormateadas);
            } catch (error) {
                console.error('Error fetching empresas:', error);
                // En caso de error, usar datos mock
                setCompanies([
                    { libreria: 'PATRIM518', nomemp: 'PATRIMONIO EN FIDEICOMISO SPM 2-D.LEG. N° 861', codemp: '754' },
                    { libreria: 'PATRIM002', nomemp: 'Empresa Demo 2', codemp: '755' }
                ]);
            } finally {
                setLoading(false);
            }
        };

        fetchEmpresas();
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

    // Filtrar empresas según el término de búsqueda
    const filteredCompanies = companies.filter(empresa => {
        const displayText = `${empresa.libreria?.replace('PATRIM', '') || ''} - ${empresa.nomemp || ''}`;
        return displayText.toLowerCase().includes(searchTerm.toLowerCase());
    });

    // Manejar selección de empresa
    const handleSelectCompany = (empresa: any) => {
        setSelectedCompany(empresa.codemp);
        setSearchTerm(`${empresa.libreria?.replace('PATRIM', '') || ''} - ${empresa.nomemp || ''}`);
        setShowDropdown(false);
    };

    // Manejar teclas de navegación
    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Escape') {
            setShowDropdown(false);
        }
    };

    // Función para formatear fecha de YYYYMMDD a DD/MM/YYYY
    const formatDate = (dateString: string) => {
        if (!dateString || dateString.length !== 8) return dateString;
        
        const year = dateString.substring(0, 4);
        const month = dateString.substring(4, 6);
        const day = dateString.substring(6, 8);
        
        return `${day}/${month}/${year}`;
    };

    // Función para calcular totales de las columnas numéricas
    const calcularTotalesCronograma = () => {
        if (!cronogramaData || cronogramaData.length === 0) {
            return {
                amortizacion: 0,
                intereses: 0,
                totalCuota: 0,
                comAdm: 0,
                igv: 0,
                totalComAdm: 0
            };
        }

        return cronogramaData.reduce((totales, item) => ({
            amortizacion: totales.amortizacion + Number(item.amortizacion || 0),
            intereses: totales.intereses + Number(item.intereses || 0),
            totalCuota: totales.totalCuota + Number(item.totalCuota || 0),
            comAdm: totales.comAdm + Number(item.comAdm || 0),
            igv: totales.igv + Number(item.igv || 0),
            totalComAdm: totales.totalComAdm + Number(item.totalComAdm || 0)
        }), {
            amortizacion: 0,
            intereses: 0,
            totalCuota: 0,
            comAdm: 0,
            igv: 0,
            totalComAdm: 0
        });
    };

    // Función para abrir cronograma
    const handleOpenCronograma = async (cobl02: string) => {
        setSelectedCobl02(cobl02);
        setShowCronogramaModal(true);
        setLoadingCronograma(true);

        try {
            const response = await findCronogramas(cobl02);
            console.log('Response cronograma:', response);
            
            // Procesar la respuesta
            const responseData = response as any;
            const cronogramaData = responseData.body?.lista || responseData.lista || responseData || [];
            
            const cronogramaProcesado = cronogramaData.map((item: any) => {
                const estadoNum = Number(item.est05) || 0; // Asegurar que es un número
                console.log('Item procesado:', {
                    nroCuota: item.ncuo05,
                    est05: item.est05,
                    estadoNumerico: estadoNum,
                    tipo: typeof estadoNum
                });
                return {
                    nroCuota: item.ncuo05 || item.nroCuota || item.numCuota || 0,
                    fechaPago: formatDate(item.fece05 || item.fecPago || ''),
                    moneda: item.mon105Desc || item.moneda || '',
                    saldoCapital: item.scap05 || item.sldCapital || 0,
                    amortizacion: item.amor05 || item.amort || 0,
                    intereses: item.inte05 || item.int || 0,
                    totalCuota: item.tamor05 || item.totCuota || 0,
                    referencia: item.referencia || item.ref || '',
                    monedaCa: item.mon205Desc || item.monCA || '',
                    comAdm: item.comad05 || item.comisionAdm || 0,
                    igv: item.igv05 || item.IGV || 0,
                    totalComAdm: item.tcomad05 || item.totComAdm || 0,
                    estado: item.est05Desc || item.est || '',
                    estadoNumerico: estadoNum
                };
            });

            setCronogramaData(cronogramaProcesado);
        } catch (error) {
            console.error('Error fetching cronograma:', error);
            // Datos mock para testing
            setCronogramaData([
                {
                    nroCuota: 1,
                    fechaPago: '30/12/2024',
                    moneda: 'PEN',
                    saldoCapital: 100000.00,
                    amortizacion: 25000.00,
                    intereses: 5000.00,
                    totalCuota: 30000.00,
                    referencia: 'CUO001',
                    monedaCa: 'PEN',
                    comAdm: 500.00,
                    igv: 90.00,
                    totalComAdm: 590.00,
                    estado: 'PENDIENTE',
                    estadoNumerico: 1
                }
            ]);
        } finally {
            setLoadingCronograma(false);
        }
    };

    // Función para guardar obligación (crear nueva o actualizar existente)
    const handleGuardarObligacion = async () => {
        // Validaciones básicas
        if (!selectedCompany || !formData.emision) {
            alert('Por favor complete todos los campos requeridos');
            return;
        }

        // En modo creación, el archivo es obligatorio
        // En modo edición, el archivo es opcional (para actualizar cronograma)
        if (!editMode && !formData.archivo) {
            alert('Por favor seleccione un archivo Excel para crear la obligación');
            return;
        }

        if (tipoIntermediario === 'TERCERO' && !formData.intermediario) {
            alert('Por favor ingrese el intermediario');
            return;
        }

        setSavingObligacion(true);
        
        try {
            // Usar la misma API para crear y actualizar
            const obligacionData = {
                coblp02: 0,
                cobl02: editMode && editingObligacion ? editingObligacion.cobl02 : 0, // Usar cobl02 existente en modo edición
                cobl08: 0,
                codemp: selectedCompany,
                tobl02: "5",
                glsa02: formData.emision,
                timp02: tipoIntermediario === 'TERCERO' ? "N" : "S",
                mon02: "01",
                impte02: "0.00",
                perd02: "A",
                fecu02: "",
                frec02: "0",
                fecd02: "",
                fech02: "",
                tcar02: "2002",
                ccar02: "0",
                tabr02: "2002",
                cabr02: "0",
                cond02: "",
                obsv02: "",
                ureg02: "USERWEB",
                ttra02: tipoIntermediario || "SAB",
                terc02: tipoIntermediario === 'TERCERO' ? formData.intermediario : ""
            };
            
            const modoTexto = editMode ? '🔄 MODO EDICIÓN' : '✨ MODO CREACIÓN';
            console.log(`${modoTexto}: Procesando obligación:`, obligacionData);

            console.log('Registrando obligación:', obligacionData);
            const registroResponse = await registrarObligacion(obligacionData) as any;
            console.log('Respuesta registro COMPLETA:', JSON.stringify(registroResponse, null, 2));
            console.log('Tipo de respuesta:', typeof registroResponse);
            console.log('Propiedades de la respuesta:', Object.keys(registroResponse || {}));
            
            // Validar respuesta más robusta - buscar cobl02 en diferentes ubicaciones
            let cobl02Generated = null;
            
            // Intentar múltiples formas de extraer cobl02
            if (registroResponse?.cobl02) {
                cobl02Generated = registroResponse.cobl02;
                console.log('cobl02 encontrado en registroResponse.cobl02:', cobl02Generated);
            } else if (registroResponse?.body?.cobl02) {
                cobl02Generated = registroResponse.body.cobl02;
                console.log('cobl02 encontrado en registroResponse.body.cobl02:', cobl02Generated);
            } else if (registroResponse?.data?.cobl02) {
                cobl02Generated = registroResponse.data.cobl02;
                console.log('cobl02 encontrado en registroResponse.data.cobl02:', cobl02Generated);
            } else if (registroResponse?.result?.cobl02) {
                cobl02Generated = registroResponse.result.cobl02;
                console.log('cobl02 encontrado en registroResponse.result.cobl02:', cobl02Generated);
            } else if (registroResponse?.response?.cobl02) {
                cobl02Generated = registroResponse.response.cobl02;
                console.log('cobl02 encontrado en registroResponse.response.cobl02:', cobl02Generated);
            } else {
                // Buscar cobl02 en cualquier propiedad anidada
                const searchCobl02 = (obj: any, path: string = ''): any => {
                    if (obj && typeof obj === 'object') {
                        for (const [key, value] of Object.entries(obj)) {
                            const currentPath = path ? `${path}.${key}` : key;
                            if (key === 'cobl02' && value !== null && value !== undefined) {
                                console.log(`cobl02 encontrado en ${currentPath}:`, value);
                                return value;
                            }
                            if (typeof value === 'object') {
                                const result = searchCobl02(value, currentPath);
                                if (result !== null) return result;
                            }
                        }
                    }
                    return null;
                };
                cobl02Generated = searchCobl02(registroResponse);
                if (cobl02Generated) {
                    console.log('cobl02 encontrado mediante búsqueda recursiva:', cobl02Generated);
                }
            }
            
            console.log('cobl02 final extraído:', cobl02Generated);
            
            if (cobl02Generated) {
                console.log('cobl02 generado exitosamente:', cobl02Generated);
                
                // 2. Subir archivo (si hay archivo seleccionado)
                if (formData.archivo) {
                    const formDataFile = new FormData();
                    formDataFile.append('file', formData.archivo);
                    formDataFile.append('name', `crono${cobl02Generated}.xlsx`);
                    formDataFile.append('codemp', selectedCompany);
                    formDataFile.append('cobl02', cobl02Generated.toString());
                
                console.log('Subiendo archivo con cobl02:', cobl02Generated);
                const uploadResponse = await uploadSt(formDataFile);
                console.log('Respuesta upload:', uploadResponse.status, uploadResponse.statusText);
                
                if (uploadResponse.ok) {
                    // 3. Importar obligación
                    const importData = {
                        cobl02: cobl02Generated,
                        codemp: selectedCompany,
                        tobl02: "5",
                        glsa02: formData.emision,
                        timp02: tipoIntermediario === 'TERCERO' ? "N" : "S",
                        mon02: "01",
                        impte02: 0,
                        perd02: "A",
                        fecu02: "",
                        frec02: "0",
                        fecd02: "",
                        fech02: "",
                        ccar02: "0",
                        cabr02: "0",
                        cond02: "",
                        obsv02: "",
                        est02: "0",
                        ureg02: "USERWEB",
                        tcar02: "2002",
                        tabr02: "2002",
                        coblp02: 0,
                        cobl08: 0,
                        ttra02: tipoIntermediario || "SAB",
                        terc02: tipoIntermediario === 'TERCERO' ? formData.intermediario : "",
                        nomemp: null,
                        codlib: null,
                        timp02Desc: null,
                        mon02Desc: null,
                        strimpte02: "",
                        est02Desc: null,
                        freg02: null,
                        hreg02: null,
                        tcar02Desc: null,
                        tabr02Desc: null,
                        auth: null,
                        eapr04: null,
                        erec04: null,
                        edev04: null,
                        asuntoCorreo: null,
                        emisorCorreo: null,
                        bodyCorreo: null
                    };

                    console.log('Importando obligación:', importData);
                    const importResponse = await importObligacion(importData);
                    
                    if (importResponse) {
                        const successMessage = editMode ? 'Obligación actualizada exitosamente' : 'Obligación creada exitosamente';
                        alert(successMessage);
                        // Cerrar modal y limpiar formulario
                        setShowNewObligacionModal(false);
                        setFormData({ emision: '', intermediario: '', archivo: null });
                        setTipoIntermediario('');
                        setEditMode(false);
                        setEditingObligacion(null);
                        // Actualizar la lista de obligaciones
                        if (selectedCompany) {
                            handleBuscar();
                        }
                    } else {
                        throw new Error('Error en la importación');
                    }
                    } else {
                        const errorText = await uploadResponse.text();
                        console.error('Error upload response:', errorText);
                        throw new Error(`Error al subir el archivo: ${uploadResponse.status} - ${errorText}`);
                    }
                } else {
                    // Sin archivo - en modo edición solo actualiza datos, en modo creación es error
                    if (editMode) {
                        const successMessage = 'Obligación actualizada exitosamente (sin cambio de cronograma)';
                        alert(successMessage);
                        setShowNewObligacionModal(false);
                        setFormData({ emision: '', intermediario: '', archivo: null });
                        setTipoIntermediario('');
                        setEditMode(false);
                        setEditingObligacion(null);
                        if (selectedCompany) {
                            handleBuscar();
                        }
                        return;
                    } else {
                        alert('⚠️ Por favor seleccione un archivo Excel para crear la obligación');
                        return;
                    }
                }
            } else {
                console.error('❌ No se pudo extraer cobl02 de la respuesta.');
                console.error('Estructura completa de la respuesta:', registroResponse);
                console.error('Propiedades disponibles:', Object.keys(registroResponse || {}));
                
                // Verificar si la obligación se registró de alguna manera
                if (registroResponse && Object.keys(registroResponse).length > 0) {
                    console.warn('⚠️ La obligación parece haberse registrado, pero no se puede extraer el cobl02');
                    console.warn('La obligación debería aparecer en la siguiente búsqueda');
                    
                    // Actualizar la lista para mostrar la obligación registrada
                    alert('La obligación se registró pero no se pudo procesar el archivo Excel. Verifique en la lista de obligaciones.');
                    setShowNewObligacionModal(false);
                    setFormData({ emision: '', intermediario: '', archivo: null });
                    setTipoIntermediario('');
                    setEditMode(false);
                    setEditingObligacion(null);
                    if (selectedCompany) {
                        handleBuscar();
                    }
                    return; // Salir sin error
                }
                
                throw new Error('Error al registrar la obligación: No se recibió el ID de la obligación (cobl02)');
            }
        } catch (error) {
            console.error('Error guardando obligación:', error);
            alert('Error al guardar la obligación. Por favor intente nuevamente.');
        } finally {
            setSavingObligacion(false);
        }
    };

    // Función para abrir modal en modo edición
    const handleEditObligacion = (obligacion: ObligacionItem) => {
        setEditMode(true);
        setEditingObligacion(obligacion);
        setSelectedCompany(obligacion.codemp);
        
        // Buscar la empresa correspondiente para mostrar el texto completo
        const empresaEncontrada = companies.find(emp => emp.codemp === obligacion.codemp);
        if (empresaEncontrada) {
            setSearchTerm(`${empresaEncontrada.libreria?.replace('PATRIM', '') || ''} - ${empresaEncontrada.nomemp || ''}`);
        } else {
            // Fallback usando los datos de la obligación
            setSearchTerm(`${obligacion.codlib?.replace('PATRIM', '') || ''} - ${obligacion.nomemp || ''}`);
        }
        
        // Precargar datos del formulario
        setFormData({
            emision: obligacion.referencia || '',
            intermediario: '',
            archivo: null
        });
        
        setTipoIntermediario('SAB');
        setShowNewObligacionModal(true);
    };

    // Función para abrir modal de aprobación
    const handleAprobarObligacion = (obligacion: ObligacionItem) => {
        setAprobacionObligacion(obligacion);
        setComentarios('');
        setShowAprobacionModal(true);
    };

    // Función para guardar aprobación
    const handleSaveAprobacion = async () => {
        if (!aprobacionObligacion) return;

        setSavingAprobacion(true);
        try {
            const aprobacionData = {
                cobl02: parseInt(aprobacionObligacion.cobl02),
                text03: comentarios,
                est03: "1",
                nvl03: "2",
                uapr03: "USERWEB"
            };

            console.log('💾 Guardando aprobación:', aprobacionData);
            const response = await saveAprobacion(aprobacionData);
            
            if (response) {
                alert('Obligación aprobada exitosamente');
                setShowAprobacionModal(false);
                setAprobacionObligacion(null);
                setComentarios('');
                // Actualizar la lista de obligaciones
                if (selectedCompany) {
                    handleBuscar();
                }
            } else {
                throw new Error('Error al aprobar la obligación');
            }
        } catch (error) {
            console.error('Error aprobando obligación:', error);
            alert('Error al aprobar la obligación. Por favor intente nuevamente.');
        } finally {
            setSavingAprobacion(false);
        }
    };

    // Función para rechazar obligación
    const handleRechazarObligacion = async () => {
        if (!aprobacionObligacion) return;

        setSavingAprobacion(true);
        try {
            const rechazoData = {
                cobl02: parseInt(aprobacionObligacion.cobl02),
                text03: comentarios,
                est03: "2",
                nvl03: "2", 
                uapr03: "CGONZALES"
            };

            console.log('❌ Rechazando obligación:', rechazoData);
            const response = await saveAprobacion(rechazoData);
            
            if (response) {
                alert('Obligación rechazada exitosamente');
                setShowAprobacionModal(false);
                setAprobacionObligacion(null);
                setComentarios('');
                // Actualizar la lista de obligaciones
                if (selectedCompany) {
                    handleBuscar();
                }
            } else {
                throw new Error('Error al rechazar la obligación');
            }
        } catch (error) {
            console.error('Error rechazando obligación:', error);
            alert('Error al rechazar la obligación. Por favor intente nuevamente.');
        } finally {
            setSavingAprobacion(false);
        }
    };

    const handleBuscar = async () => {
        if (!selectedCompany) {
            alert('Por favor seleccione un patrimonio');
            return;
        }

        setLoadingObligaciones(true);
        setHasSearched(true); // Marcar que se ha realizado una búsqueda
        try {
            const searchParams = {
                codemp: selectedCompany,
                codusu: '21',
                ccli01: '0',
                idestado: selectedStatus || '', // Usar cadena vacía si no hay estado seleccionado
                codsubfun: '150',
                codapp: '27'
            };
            
            console.log('🔍 Parámetros de búsqueda:', searchParams);
            console.log('Estado seleccionado:', selectedStatus);
            
            const response = await findObligacionesByCodemp(searchParams);

            console.log('Response obligaciones:', response);
            
            // Procesar la respuesta
            const responseData = response as any;
            const obligacionesData = responseData.body?.lista || responseData.lista || responseData || [];
            
            const obligacionesProcesadas = obligacionesData.map((item: ObligacionResponse) => ({
                patrimonio: `${item.codlib?.replace('PATRIM', '') || item.codlib} - ${item.nomemp}`,
                referencia: item.glsa02,
                tipo: item.timp02Desc,
                estado: item.est02Desc,
                codlib: item.codlib,
                nomemp: item.nomemp,
                codemp: item.codemp,
                cobl02: item.cobl02
            }));

            setObligaciones(obligacionesProcesadas);
        } catch (error) {
            console.error('Error fetching obligaciones:', error);
            // En caso de error, usar datos mock
            setObligaciones([
                {
                    patrimonio: '518 - PATRIMONIO EN FIDEICOMISO SPM 2-D.LEG. N° 861',
                    referencia: 'EMISION SOLES prueba',
                    tipo: 'Pago contractual',
                    estado: 'Pendiente',
                    codlib: '518',
                    nomemp: 'PATRIMONIO EN FIDEICOMISO SPM 2-D.LEG. N° 861',
                    codemp: '754',
                    cobl02: '1040'
                }
            ]);
        } finally {
            setLoadingObligaciones(false);
        }
    };

    const handleUpdateEstadoDetalle = async (cobl02: string, nroCuota: number, newEstado: number) => {
        try {
            setUpdatingEstadoLoading(true);
            setUpdatingEstadoDetailId(`${cobl02}-${nroCuota}`);
            
            await actualizarEstadoDetalle({
                cobl02,
                ncuo05: nroCuota,
                est05: newEstado.toString()
            });
            
            // Actualizar el estado local inmediatamente
            setCronogramaData(prevData =>
                prevData.map(item =>
                    item.nroCuota === nroCuota
                        ? {
                            ...item,
                            estado: newEstado === 0 ? 'Programado' : newEstado === 1 ? 'Pendiente' : 'Pagado',
                            estadoNumerico: newEstado
                        }
                        : item
                )
            );
        } catch (error) {
            console.error('Error actualizando estado detalle:', error);
            alert('Error al actualizar el estado. Por favor intente nuevamente.');
        } finally {
            setUpdatingEstadoLoading(false);
            setUpdatingEstadoDetailId(null);
        }
    };

    // Helper function para obtener el texto del estado
    const getEstadoText = (estadoNum: number | string) => {
        const num = Number(estadoNum);
        if (num === 0) return 'Programado';
        if (num === 1) return 'Pendiente';
        if (num === 3) return 'Pagado';
        return 'Programado';
    };

    return (
        <div className='w-full space-y-4 p-6'>
            <h1 className='text-2xl font-bold'>Obligaciones por Patrimonio</h1>
            
            <div className='bg-white p-4 rounded-lg shadow'>
                <div className='grid grid-cols-3 gap-4'>
                    <div className='relative patrimonio-search'>
                        <input
                            type="text"
                            placeholder="Seleccione patrimonio..."
                            className='border p-2 rounded w-full'
                            value={searchTerm}
                            onChange={(e) => {
                                setSearchTerm(e.target.value);
                                setShowDropdown(true);
                                if (e.target.value === '') {
                                    setSelectedCompany('');
                                }
                            }}
                            onFocus={() => setShowDropdown(true)}
                            onKeyDown={handleKeyDown}
                            disabled={loading}
                        />
                        {showDropdown && !loading && (
                            <div className='absolute z-10 w-full bg-white border border-gray-300 rounded-md mt-1 max-h-60 overflow-y-auto shadow-lg'>
                                {filteredCompanies.length > 0 ? (
                                    filteredCompanies.map((empresa, index) => (
                                        <div
                                            key={index}
                                            className='p-2 hover:bg-blue-50 cursor-pointer border-b border-gray-100 last:border-b-0'
                                            onClick={() => handleSelectCompany(empresa)}
                                        >
                                            {empresa.libreria?.replace('PATRIM', '')} - {empresa.nomemp}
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
                    <select 
                        className='border p-2 rounded'
                        value={selectedStatus}
                        onChange={(e) => setSelectedStatus(e.target.value)}
                    >
                        <option value="">Todos los estados</option>
                        <option value="0">Pendiente</option>
                        <option value="1">Vigente</option>
                        <option value="2">Anulado</option>
                        <option value="6">Reemplazado</option>
                    </select>
                    <button 
                        className='bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:bg-gray-400'
                        onClick={handleBuscar}
                        disabled={loadingObligaciones || !selectedCompany}
                    >
                        {loadingObligaciones ? 'Buscando...' : 'Buscar'}
                    </button>
                </div>
            </div>

            <div className='bg-white p-4 rounded-lg shadow'>
                {loadingObligaciones ? (
                    <div className='text-center py-8'>
                        <p>Cargando obligaciones...</p>
                    </div>
                ) : !hasSearched ? (
                    <div className='text-center py-8'>
                        <p className='text-gray-500'>No hay obligaciones para mostrar. Seleccione un patrimonio y haga clic en Buscar.</p>
                    </div>
                ) : (
                    <table className='w-full border'>
                        <thead>
                            <tr className='bg-gray-100'>
                                <th className='border p-2 w-12 text-center'>
                                    <button 
                                        onClick={() => setShowNewObligacionModal(true)}
                                        className='w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors'
                                        title="Agregar nueva obligación"
                                    >
                                        +
                                    </button>
                                </th>
                                <th className='border p-2'>Patrimonio</th>
                                <th className='border p-2'>Referencia</th>
                                <th className='border p-2'>Tipo</th>
                                <th className='border p-2'>Estado</th>
                                <th className='border p-2'>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {obligaciones.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className='border p-4 text-center text-gray-500'>
                                        No hay obligaciones para el patrimonio seleccionado. Puede agregar una nueva usando el botón "+" en la cabecera.
                                    </td>
                                </tr>
                            ) : (
                                obligaciones.map((item, index) => {
                                console.log('Estado de obligación:', item.estado, 'Tipo:', typeof item.estado);
                                return (
                                <tr key={index} className='hover:bg-gray-50'>
                                    <td className='border p-2 text-center'>
                                        <button 
                                            onClick={() => handleOpenCronograma(item.cobl02)}
                                            className='w-8 h-8 bg-blue-500 text-white rounded flex items-center justify-center hover:bg-blue-600 transition-colors'
                                            title="Ver cronograma"
                                        >
                                            <svg 
                                                className="w-4 h-4" 
                                                fill="currentColor" 
                                                viewBox="0 0 20 20"
                                            >
                                                <path d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" />
                                            </svg>
                                        </button>
                                    </td>
                                    <td className='border p-2'>{item.patrimonio}</td>
                                    <td className='border p-2'>{item.referencia}</td>
                                    <td className='border p-2'>{item.tipo}</td>
                                    <td className='border p-2'>
                                        <span className={`px-2 py-1 text-xs rounded-full ${
                                            item.estado === 'Pagada' || item.estado === 'PAGADA'
                                                ? 'bg-green-100 text-green-800' 
                                                : item.estado === 'Pendiente' || item.estado === 'PENDIENTE'
                                                ? 'bg-yellow-100 text-yellow-800'
                                                : item.estado === 'Vencida' || item.estado === 'VENCIDA'
                                                ? 'bg-red-100 text-red-800'
                                                : 'bg-blue-100 text-blue-800'
                                        }`}>
                                            {item.estado}
                                        </span>
                                    </td>
                                    <td className='border p-2 text-center'>
                                        {(() => {
                                            const estado = item.estado?.toString().toUpperCase().trim();
                                            console.log('Estado procesado:', `"${estado}"`);
                                            
                                            // PENDIENTE: Editar + Aprobar (con permisos)
                                            if (estado === 'PENDIENTE' || estado.includes('PENDIENTE')) {
                                                return (
                                                    <>
                                                        <button 
                                                            className='text-blue-600 hover:text-blue-800 mx-1'
                                                            onClick={() => handleEditObligacion(item)}
                                                            title="Editar obligación"
                                                        >
                                                            ✏️
                                                        </button>
                                                        <button 
                                                            className={`mx-1 ${
                                                                !hasApprovalPermission
                                                                    ? 'text-gray-400 cursor-not-allowed'
                                                                    : 'text-green-600 hover:text-green-800'
                                                            }`}
                                                            onClick={() => hasApprovalPermission && handleAprobarObligacion(item)}
                                                            title={
                                                                !hasApprovalPermission
                                                                    ? "Sin permisos de aprobación"
                                                                    : "Aprobar obligación"
                                                            }
                                                            disabled={!hasApprovalPermission}
                                                        >
                                                            ✓
                                                        </button>
                                                    </>
                                                );
                                            }
                                            
                                            // VIGENTE: Solo Reemplazar
                                            if (estado === 'VIGENTE' || estado.includes('VIGENTE')) {
                                                return (
                                                    <button 
                                                        className='text-orange-600 hover:text-orange-800 mx-1 p-1'
                                                        onClick={() => handleEditObligacion(item)}
                                                        title="Reemplazar obligación"
                                                    >
                                                        ⟲
                                                    </button>
                                                );
                                            }
                                            
                                            // ANULADO: Sin botones
                                            if (estado === 'ANULADO' || estado.includes('ANULADO')) {
                                                return null;
                                            }
                                            
                                            // Otros estados: Sin botones por defecto
                                            return null;
                                        })()}
                                    </td>
                                </tr>
                                );
                            })
                            )}
                        </tbody>
                    </table>
                )}
            </div>

            {/* Modal para nueva obligación - Datos de Patrimonio */}
            {showNewObligacionModal && (
                <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
                    <div className='bg-white p-6 rounded-lg shadow-lg max-w-md w-full mx-4'>
                        <div className='flex justify-between items-center mb-6'>
                            <h3 className='text-xl font-semibold text-gray-800'>
                                {editMode ? 'Editar Datos de Patrimonio' : 'Datos de Patrimonio'}
                            </h3>
                            <button 
                                onClick={() => {
                                    setShowNewObligacionModal(false);
                                    setTipoIntermediario('');
                                    setFormData({ emision: '', intermediario: '', archivo: null });
                                    setEditMode(false);
                                    setEditingObligacion(null);
                                }}
                                className='text-gray-500 hover:text-gray-700 text-2xl'
                            >
                                ×
                            </button>
                        </div>
                        
                        <form className='space-y-4'>
                            <div>
                                <input
                                    type="text"
                                    className='w-full border border-gray-300 rounded-md px-3 py-2 text-gray-700 bg-gray-50'
                                    value={searchTerm}
                                    placeholder="Seleccione"
                                    readOnly
                                />
                                <p className='text-xs text-gray-500 mt-1'>Requerido</p>
                            </div>
                            
                            <div>
                                <input 
                                    type="text" 
                                    placeholder="Emisión"
                                    value={formData.emision}
                                    onChange={(e) => setFormData({...formData, emision: e.target.value})}
                                    className='w-full border border-gray-300 rounded-md px-3 py-2 text-gray-700 placeholder-gray-400'
                                />
                                <p className='text-xs text-gray-500 mt-1'>Requerido</p>
                            </div>
                            
                            <div>
                                <label className='block text-sm text-gray-700 mb-1'>Tipo de Intermediario</label>
                                <div className='grid grid-cols-2 gap-3'>
                                    <select 
                                        className='w-full border border-gray-300 rounded-md px-3 py-2 text-gray-700'
                                        value={tipoIntermediario}
                                        onChange={(e) => setTipoIntermediario(e.target.value)}
                                    >
                                        <option value="">-- Seleccione --</option>
                                        <option value="SAB">SAB</option>
                                        <option value="TERCERO">TERCERO</option>
                                    </select>
                                    {tipoIntermediario === 'TERCERO' && (
                                        <input 
                                            type="text" 
                                            placeholder="Intermediario"
                                            value={formData.intermediario}
                                            onChange={(e) => setFormData({...formData, intermediario: e.target.value})}
                                            className='w-full border border-gray-300 rounded-md px-3 py-2 text-gray-700 placeholder-gray-400'
                                        />
                                    )}
                                </div>
                                <p className='text-xs text-gray-500 mt-1'>Requerido</p>
                            </div>
                            
                            <div>
                                <label className='block text-sm text-gray-700 mb-1'>Archivo (.XLSX)</label>
                                <div className='flex items-center space-x-2'>
                                    <input 
                                        type="file" 
                                        accept=".xlsx"
                                        className='hidden'
                                        id="archivo-upload"
                                        onChange={(e) => {
                                            const file = e.target.files?.[0];
                                            if (file) {
                                                setFormData({...formData, archivo: file});
                                            }
                                        }}
                                    />
                                    <label 
                                        htmlFor="archivo-upload"
                                        className='flex-1 border border-gray-300 rounded-md px-3 py-2 text-gray-400 cursor-pointer hover:bg-gray-50'
                                    >
                                        {formData.archivo ? formData.archivo.name : 'Seleccionar archivo...'}
                                    </label>
                                    <button 
                                        type="button"
                                        className='p-2 text-blue-500 hover:text-blue-700'
                                        title="Descargar plantilla"
                                    >
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z"/>
                                        </svg>
                                    </button>
                                </div>
                                <p className='text-xs text-gray-500 mt-1'>
                                    {editMode ? 'Opcional (solo si desea reemplazar el archivo)' : 'Requerido'}
                                </p>
                            </div>
                        </form>
                        
                        <div className='flex justify-end mt-6 space-x-3'>
                            <button 
                                onClick={() => {
                                    setShowNewObligacionModal(false);
                                    setTipoIntermediario('');
                                    setFormData({ emision: '', intermediario: '', archivo: null });
                                    setEditMode(false);
                                    setEditingObligacion(null);
                                }}
                                className='px-4 py-2 text-gray-600 border border-gray-300 rounded hover:bg-gray-50'
                            >
                                Cancelar
                            </button>
                            <button 
                                className='px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:bg-gray-400'
                                onClick={handleGuardarObligacion}
                                disabled={savingObligacion || !selectedCompany || !formData.emision || (!formData.archivo && !editMode)}
                            >
                                {savingObligacion ? (
                                    <>
                                        <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full inline mr-2"></div>
                                        {editMode ? 'Actualizando...' : 'Guardando...'}
                                    </>
                                ) : (
                                    <>
                                        <svg className="w-4 h-4 inline mr-2" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z"/>
                                        </svg>
                                        {editMode ? 'Actualizar' : 'Guardar'}
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal de Cronograma */}
            {showCronogramaModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-90 p-6">
                    <div className="bg-white rounded-lg shadow-lg w-full h-[90vh] flex flex-col ml-20">
                        <div className="flex justify-between items-center p-6 border-b bg-blue-500 rounded-t-lg">
                            <h3 className='text-xl font-semibold text-white ml-6 mt-2'>📅 Cronograma de Pagos</h3>
                            <button 
                                onClick={() => {
                                    setShowCronogramaModal(false);
                                    setCronogramaData([]);
                                    setSelectedCobl02('');
                                }}
                                className='text-white hover:text-blue-200 text-2xl font-bold hover:bg-blue-600 rounded-full w-8 h-8 flex items-center justify-center transition-colors'
                            >
                                ×
                            </button>
                        </div>
                        
                        <div className='flex-1 overflow-hidden bg-gray-50'>
                            {loadingCronograma ? (
                                <div className='flex justify-center items-center h-32'>
                                    <div className='animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full'></div>
                                    <span className='ml-3'>Cargando cronograma...</span>
                                </div>
                            ) : cronogramaData.length === 0 ? (
                                <div className='text-center py-8'>
                                    <p className='text-gray-500'>No se encontró información del cronograma.</p>
                                </div>
                            ) : (
                                <div className='h-full overflow-auto bg-white ml-4 mr-4 mt-4 mb-4 rounded-lg shadow-inner border border-gray-200'
                                     style={{
                                        scrollbarWidth: 'thin',
                                        scrollbarColor: '#CBD5E0 #EDF2F7'
                                     }}>
                                    {/* Contenedor con scroll personalizado para pantallas pequeñas */}
                                    <style jsx>{`
                                        .custom-scrollbar::-webkit-scrollbar {
                                            height: 12px;
                                            width: 12px;
                                        }
                                        .custom-scrollbar::-webkit-scrollbar-track {
                                            background: #EDF2F7;
                                            border-radius: 6px;
                                        }
                                        .custom-scrollbar::-webkit-scrollbar-thumb {
                                            background: #CBD5E0;
                                            border-radius: 6px;
                                            border: 2px solid #EDF2F7;
                                        }
                                        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                                            background: #A0AEC0;
                                        }
                                        @media (max-width: 768px) {
                                            .table-container {
                                                overflow-x: auto !important;
                                            }
                                        }
                                    `}</style>
                                    <div className='table-container custom-scrollbar overflow-x-auto'>
                                        <table className='w-full min-w-[1400px] bg-white'>
                                            <thead className='sticky top-0 z-10'>
                                                <tr className='bg-gradient-to-r from-blue-600 to-blue-700 text-white'>
                                                    <th className='border border-blue-500 px-3 py-4 text-center text-sm font-semibold min-w-[80px]'>N°<br/>CUOTA</th>
                                                    <th className='border border-blue-500 px-3 py-4 text-center text-sm font-semibold min-w-[120px]'>FECHA DE<br/>PAGO</th>
                                                    <th className='border border-blue-500 px-3 py-4 text-center text-sm font-semibold min-w-[100px]'>MONEDA</th>
                                                    <th className='border border-blue-500 px-3 py-4 text-center text-sm font-semibold min-w-[130px]'>SALDO<br/>CAPITAL</th>
                                                    <th className='border border-blue-500 px-3 py-4 text-center text-sm font-semibold min-w-[130px]'>AMORTIZACIÓN</th>
                                                    <th className='border border-blue-500 px-3 py-4 text-center text-sm font-semibold min-w-[120px]'>INTERESES</th>
                                                    <th className='border border-blue-500 px-3 py-4 text-center text-sm font-semibold min-w-[120px]'>TOTAL<br/>CUOTA</th>
                                                    <th className='border border-blue-500 px-3 py-4 text-center text-sm font-semibold min-w-[100px]'>MONEDA<br/>CA</th>
                                                    <th className='border border-blue-500 px-3 py-4 text-center text-sm font-semibold min-w-[100px]'>COM.<br/>ADM</th>
                                                    <th className='border border-blue-500 px-3 py-4 text-center text-sm font-semibold min-w-[80px]'>IGV</th>
                                                    <th className='border border-blue-500 px-3 py-4 text-center text-sm font-semibold min-w-[120px]'>TOTAL COM.<br/>ADM.</th>
                                                    <th className='border border-blue-500 px-3 py-4 text-center text-sm font-semibold min-w-[100px]'>ESTADO</th>
                                                </tr>
                                            </thead>
                                            <tbody className='bg-white divide-y divide-gray-200'>
                                            {cronogramaData.map((item, index) => (
                                                <tr 
                                                    key={index} 
                                                    className='bg-white transition-colors duration-200 hover:bg-blue-50'
                                                >
                                                    <td className='border border-gray-200 px-3 py-3 text-center font-medium text-gray-900'>{item.nroCuota}</td>
                                                    <td className='border border-gray-200 px-3 py-3 text-center text-gray-700'>{item.fechaPago}</td>
                                                    <td className='border border-gray-200 px-3 py-3 text-center text-gray-700 font-medium'>{item.moneda}</td>
                                                    <td className='border border-gray-200 px-3 py-3 text-right text-gray-900 font-mono text-sm'>
                                                        {item.saldoCapital.toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                                    </td>
                                                    <td className='border border-gray-200 px-3 py-3 text-right text-gray-900 font-mono text-sm'>
                                                        {item.amortizacion.toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                                    </td>
                                                    <td className='border border-gray-200 px-3 py-3 text-right text-gray-900 font-mono text-sm'>
                                                        {item.intereses.toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                                    </td>
                                                    <td className='border border-gray-200 px-3 py-3 text-right text-blue-600 font-mono text-sm font-semibold'>
                                                        {item.totalCuota.toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                                    </td>
                                                    <td className='border border-gray-200 px-3 py-3 text-center text-gray-700 font-medium'>{item.monedaCa}</td>
                                                    <td className='border border-gray-200 px-3 py-3 text-right text-gray-900 font-mono text-sm'>
                                                        {item.comAdm.toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                                    </td>
                                                    <td className='border border-gray-200 px-3 py-3 text-right text-gray-900 font-mono text-sm'>
                                                        {item.igv.toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                                    </td>
                                                    <td className='border border-gray-200 px-3 py-3 text-right text-gray-900 font-mono text-sm font-semibold'>
                                                        {item.totalComAdm.toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                                    </td>
                                                    <td className='border border-gray-200 px-3 py-3 text-center'>
                                                        {item.nroCuota === 0 ? (
                                                            <span className='text-xs font-medium text-gray-500'>-</span>
                                                        ) : (
                                                            <select
                                                                value={String(Number(item.estadoNumerico))}
                                                                onChange={(e) => {
                                                                    const newEstado = parseInt(e.target.value);
                                                                    handleUpdateEstadoDetalle(selectedCobl02, item.nroCuota, newEstado);
                                                                }}
                                                                disabled={updatingEstadoLoading && updatingEstadoDetailId === `${selectedCobl02}-${item.nroCuota}`}
                                                                className={`
                                                                    text-xs font-semibold rounded-lg px-3 py-2 border transition-colors w-full
                                                                    ${Number(item.estadoNumerico) === 0
                                                                        ? 'bg-yellow-100 text-yellow-800 border-yellow-300' 
                                                                        : Number(item.estadoNumerico) === 1
                                                                        ? 'bg-red-100 text-white border-red-400'
                                                                        : 'bg-green-100 text-green-800 border-green-300'
                                                                    }
                                                                    ${updatingEstadoLoading && updatingEstadoDetailId === `${selectedCobl02}-${item.nroCuota}` ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:shadow-md'}
                                                                `}
                                                            >
                                                                <option value="0">Programado</option>
                                                                <option value="1">Pendiente</option>
                                                                <option value="3">Pagado</option>
                                                            </select>
                                                        )}
                                                    </td>
                                                </tr>
                                            ))}

                                            {/* Fila de totales */}
                                            {cronogramaData.length > 0 && (() => {
                                                const totales = calcularTotalesCronograma();
                                                return (
                                                    <tr className='bg-blue-50 border-t-2 border-blue-400'>
                                                        <td className='border border-gray-200 px-3 py-3 text-center font-bold text-sm' colSpan={4}>TOTALES</td>
                                                        <td className='border border-gray-200 px-3 py-3 text-right font-bold text-gray-900 font-mono text-sm'>
                                                            {totales.amortizacion.toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                                        </td>
                                                        <td className='border border-gray-200 px-3 py-3 text-right font-bold text-gray-900 font-mono text-sm'>
                                                            {totales.intereses.toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                                        </td>
                                                        <td className='border border-gray-200 px-3 py-3 text-right font-bold text-blue-600 font-mono text-sm bg-blue-100'>
                                                            {totales.totalCuota.toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                                        </td>
                                                        <td className='border border-gray-200 px-3 py-3 text-center font-bold text-sm'>-</td>
                                                        <td className='border border-gray-200 px-3 py-3 text-right font-bold text-gray-900 font-mono text-sm'>
                                                            {totales.comAdm.toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                                        </td>
                                                        <td className='border border-gray-200 px-3 py-3 text-right font-bold text-gray-900 font-mono text-sm'>
                                                            {totales.igv.toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                                        </td>
                                                        <td className='border border-gray-200 px-3 py-3 text-right font-bold text-gray-900 font-mono text-sm bg-blue-100'>
                                                            {totales.totalComAdm.toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                                        </td>
                                                        <td className='border border-gray-200 px-3 py-3 text-center font-bold text-sm'>-</td>
                                                    </tr>
                                                );
                                            })()}
                                        </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Modal de Aprobación */}
            {showAprobacionModal && aprobacionObligacion && (
                <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4'>
                    <div className='bg-white rounded-lg shadow-lg max-w-2xl w-full max-h-[90vh] flex flex-col'>
                        {/* Header fijo */}
                        <div className='flex justify-between items-center p-6 border-b bg-blue-500 rounded-t-lg shrink-0'>
                            <h3 className='text-xl font-semibold text-white'>Aprobacion</h3>
                            <button 
                                onClick={() => {
                                    setShowAprobacionModal(false);
                                    setAprobacionObligacion(null);
                                    setComentarios('');
                                }}
                                className='text-white hover:text-blue-200 text-2xl font-bold hover:bg-blue-600 rounded-full w-8 h-8 flex items-center justify-center transition-colors'
                            >
                                ×
                            </button>
                        </div>
                        
                        {/* Contenido con scroll */}
                        <div className='flex-1 overflow-y-auto p-6' 
                             style={{
                                 scrollbarWidth: 'thin',
                                 scrollbarColor: '#CBD5E0 #EDF2F7'
                             }}>
                            <style jsx>{`
                                .overflow-y-auto::-webkit-scrollbar {
                                    width: 8px;
                                }
                                .overflow-y-auto::-webkit-scrollbar-track {
                                    background: #EDF2F7;
                                    border-radius: 4px;
                                }
                                .overflow-y-auto::-webkit-scrollbar-thumb {
                                    background: #CBD5E0;
                                    border-radius: 4px;
                                }
                                .overflow-y-auto::-webkit-scrollbar-thumb:hover {
                                    background: #A0AEC0;
                                }
                            `}</style>
                            
                            <div className='space-y-6'>
                                {/* Información de la obligación */}
                                <div className='grid grid-cols-1 gap-4'>
                                    <div>
                                        <label className='block text-sm font-medium text-gray-700 mb-1'>Patrimonio</label>
                                        <select className='w-full p-3 border border-blue-300 rounded-md bg-blue-100 text-blue-900' disabled>
                                            <option>{aprobacionObligacion.patrimonio}</option>
                                        </select>
                                    </div>
                                    <div>
                                        <span className='text-xs text-gray-500 block mb-1'>Requerido</span>
                                        <label className='block text-sm font-medium text-gray-700 mb-1'>Emisión</label>
                                        <input 
                                            type="text"
                                            className='w-full p-3 border border-blue-300 rounded-md bg-blue-100 text-blue-900'
                                            value={aprobacionObligacion.referencia}
                                            disabled
                                        />
                                    </div>
                                    <div>
                                        <span className='text-xs text-gray-500 block mb-1'>Requerido</span>
                                        <label className='block text-sm font-medium text-gray-700 mb-1'>Tipo de Intermediario</label>
                                        <select className='w-full p-3 border border-blue-300 rounded-md bg-blue-100 text-blue-900' disabled>
                                            <option>SAB</option>
                                        </select>
                                    </div>
                                    <div>
                                        <span className='text-xs text-gray-500 block mb-1'>Requerido</span>
                                        <label className='block text-sm font-medium text-gray-700 mb-1'>Monto</label>
                                        <input 
                                            type="text"
                                            className='w-full p-3 border border-blue-300 rounded-md bg-blue-100 text-blue-900'
                                            value="0"
                                            disabled
                                        />
                                    </div>
                                </div>

                                {/* Sección de Aprobaciones */}
                                <div className='border rounded-lg p-4 bg-blue-50 border-blue-200'>
                                    <h4 className='font-medium mb-3 text-blue-800'>Aprobaciones</h4>
                                    <div className='space-y-2'>
                                        <div className='border rounded p-3 bg-blue-100 border-blue-300'>
                                            <div className='text-sm text-blue-700 italic'>No hay aprobaciones previas</div>
                                        </div>
                                    </div>
                                </div>

                                {/* Comentarios */}
                                <div>
                                    <label className='block text-sm font-medium text-gray-700 mb-2'>Comentarios</label>
                                    <span className='text-xs text-gray-500 block mb-2'>Requerido</span>
                                    <textarea
                                        className='w-full p-3 border border-blue-300 rounded-md resize-none bg-blue-100 text-blue-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors placeholder-blue-600'
                                        rows={4}
                                        value={comentarios}
                                        onChange={(e) => setComentarios(e.target.value)}
                                        placeholder="Ingrese sus comentarios aquí..."
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Botones fijos en el footer */}
                        <div className='border-t border-blue-300 p-6 bg-blue-500 rounded-b-lg shrink-0'>
                            <div className='flex flex-col sm:flex-row justify-end gap-3'>
                                <button
                                    onClick={handleSaveAprobacion}
                                    disabled={savingAprobacion}
                                    className='bg-green-500 text-white px-6 py-2 rounded-md hover:bg-green-600 disabled:bg-gray-400 flex items-center justify-center transition-colors shadow-md'
                                >
                                    {savingAprobacion ? (
                                        <div className='animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full mr-2'></div>
                                    ) : (
                                        <span className='mr-2'>✓</span>
                                    )}
                                    {savingAprobacion ? 'Aprobando...' : 'Aprobar'}
                                </button>
                                <button
                                    onClick={handleRechazarObligacion}
                                    disabled={savingAprobacion}
                                    className='bg-red-500 text-white px-6 py-2 rounded-md hover:bg-red-600 disabled:bg-gray-400 flex items-center justify-center transition-colors shadow-md'
                                >
                                    {savingAprobacion ? (
                                        <div className='animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full mr-2'></div>
                                    ) : (
                                        <span className='mr-2'>🗑️</span>
                                    )}
                                    {savingAprobacion ? 'Rechazando...' : 'Rechazar'}
                                </button>
                                <button
                                    onClick={() => {
                                        setShowAprobacionModal(false);
                                        setAprobacionObligacion(null);
                                        setComentarios('');
                                    }}
                                    className='bg-gray-500 text-white px-6 py-2 rounded-md hover:bg-gray-600 transition-colors shadow-md'
                                >
                                    ✗ Cerrar
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal para mostrar detalles */}
            {selectedObligacion && (
                <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
                    <div className='bg-white p-6 rounded-lg shadow-lg max-w-2xl w-full mx-4'>
                        <div className='flex justify-between items-center mb-4'>
                            <h3 className='text-xl font-semibold'>Detalles de Obligación</h3>
                            <button 
                                onClick={() => setSelectedObligacion(null)}
                                className='text-gray-500 hover:text-gray-700 text-2xl'
                            >
                                ×
                            </button>
                        </div>
                        
                        <div className='space-y-4'>
                            <div>
                                <label className='block text-sm font-medium text-gray-700 mb-1'>
                                    Patrimonio:
                                </label>
                                <p className='text-gray-900'>{selectedObligacion.patrimonio}</p>
                            </div>
                            
                            <div>
                                <label className='block text-sm font-medium text-gray-700 mb-1'>
                                    Referencia:
                                </label>
                                <p className='text-gray-900'>{selectedObligacion.referencia}</p>
                            </div>
                            
                            <div className='grid grid-cols-2 gap-4'>
                                <div>
                                    <label className='block text-sm font-medium text-gray-700 mb-1'>
                                        Tipo:
                                    </label>
                                    <p className='text-gray-900'>{selectedObligacion.tipo}</p>
                                </div>
                                
                                <div>
                                    <label className='block text-sm font-medium text-gray-700 mb-1'>
                                        Estado:
                                    </label>
                                    <span className={`px-2 py-1 text-xs rounded-full ${
                                        selectedObligacion.estado === 'Pagada' 
                                            ? 'bg-green-100 text-green-800' 
                                            : 'bg-yellow-100 text-yellow-800'
                                    }`}>
                                        {selectedObligacion.estado}
                                    </span>
                                </div>
                            </div>

                            <div className='border-t pt-4 mt-6'>
                                <h4 className='font-medium text-gray-900 mb-3'>Información Adicional</h4>
                                <div className='grid grid-cols-2 gap-4 text-sm'>
                                    <div>
                                        <span className='text-gray-600'>Fecha de Vencimiento:</span>
                                        <p className='font-medium'>30/12/2024</p>
                                    </div>
                                    <div>
                                        <span className='text-gray-600'>Monto:</span>
                                        <p className='font-medium'>S/ 125,000.00</p>
                                    </div>
                                    <div>
                                        <span className='text-gray-600'>Moneda:</span>
                                        <p className='font-medium'>Soles (PEN)</p>
                                    </div>
                                    <div>
                                        <span className='text-gray-600'>Responsable:</span>
                                        <p className='font-medium'>Área Financiera</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div className='flex justify-end mt-6 space-x-3'>
                            <button 
                                onClick={() => setSelectedObligacion(null)}
                                className='px-4 py-2 text-gray-600 border border-gray-300 rounded hover:bg-gray-50'
                            >
                                Cerrar
                            </button>
                            <button className='px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600'>
                                Editar
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
