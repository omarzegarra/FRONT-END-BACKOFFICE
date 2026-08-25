"use client";
import React, { useState, useEffect } from 'react';
import { ESTADOS_CONVENIOS } from '../const';
import {
    ConvenioItem,
    ConvenioFiltros,
    PatrimonioOption
} from '../interfaces/convenios.interface';
import { ClienteItem, ClientesFiltros } from '../interfaces/clientes.interface';
import { getPatrimoniosConvenios, getConveniosByFiltro, getComprobantesByConvenio, iniciarComision, detenerComision } from '../services/convenios.service';
import { aprobarConvenio, rechazarConvenio } from '../services/convenioAprobarRechazar.service';
import { getAllClientes, getClientesByFiltro } from '../services/clientes.service';
import { BaseResponse } from '@global/global.interface';
import { ISunatDniResponse, ISunatRucResponse } from '@global/interface/document-reniec.interface';
import httpClient from '@global/providers/HttpProvider/http.service';

interface ConveniosContainerProps {
    activeView?: 'convenios' | 'clientes';
}

const ConveniosContainer: React.FC<ConveniosContainerProps> = ({ activeView = 'convenios' }) => {
    
    // Estado para modal de iniciar convenio
    const [showModalIniciar, setShowModalIniciar] = useState<boolean>(false);
    const [convenioIniciar, setConvenioIniciar] = useState<ConvenioItem | null>(null);
    const [archivoContrato, setArchivoContrato] = useState<File | null>(null);
    const [fechaMinuta, setFechaMinuta] = useState<string>(new Date().toISOString().split('T')[0]);
    const [errorArchivo, setErrorArchivo] = useState<string>('');
    const [selectedConvenioIdIni, setSelectedConvenioIdIni] = useState<string>('');
    const [loadingIniciar, setLoadingIniciar] = useState<boolean>(false);
    const [loadingGuardarConvenio, setLoadingGuardarConvenio] = useState<boolean>(false);
    const [loadingDetener, setLoadingDetener] = useState<boolean>(false);
    const [convenioDeteniendoId, setConvenioDeteniendoId] = useState<string | null>(null);
    const [loadingAprobarConvenio, setLoadingAprobarConvenio] = useState<boolean>(false);
    const [convenioAprobandoId, setConvenioAprobandoId] = useState<string | null>(null);
    const [loadingRechazarConvenio, setLoadingRechazarConvenio] = useState<boolean>(false);
    const [convenioRechazandoId, setConvenioRechazandoId] = useState<string | null>(null);
    // Estado para patrimonios
    const [patrimonios, setPatrimonios] = useState<PatrimonioOption[]>([]);
    const [selectedPatrimonio, setSelectedPatrimonio] = useState<string>('');
    const [searchTerm, setSearchTerm] = useState<string>('');
    const [showDropdown, setShowDropdown] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(false);

    // Estado para filtros
    const [selectedEstado, setSelectedEstado] = useState<string>('');
    const [numDoc, setNumDoc] = useState<string>('');
    const [nombrePer, setNombrePer] = useState<string>('');

    // Estado para convenios
    const [convenios, setConvenios] = useState<ConvenioItem[]>([]);
    const [loadingConvenios, setLoadingConvenios] = useState<boolean>(false);
    const [hasSearched, setHasSearched] = useState<boolean>(false);
    
    // Estado para paginación
    const [currentPage, setCurrentPage] = useState<number>(0);
    const [hasMore, setHasMore] = useState<boolean>(false);
    const [loadingMore, setLoadingMore] = useState<boolean>(false);

    // Ref para el observer de scroll infinito
    const observerTarget = React.useRef<HTMLDivElement>(null);

    // Estado para modal de comprobantes
    const [showModalComprobantes, setShowModalComprobantes] = useState<boolean>(false);
    const [comprobantes, setComprobantes] = useState<any[]>([]);
    const [loadingComprobantes, setLoadingComprobantes] = useState<boolean>(false);
    const [selectedConvenioId, setSelectedConvenioId] = useState<string>('');

    // Estado para modal de nuevo convenio
    const [showModalNuevoConvenio, setShowModalNuevoConvenio] = useState<boolean>(false);
    const [tipoComision, setTipoComision] = useState<string>('');
    const [fideicomitente, setFideicomitente] = useState<string>('');
    const [fideicomitentes, setFideicomitentes] = useState<any[]>([]);
    const [searchFideicomitenteText, setSearchFideicomitenteText] = useState<string>('');
    const [showFideicomitentesDropdown, setShowFideicomitentesDropdown] = useState<boolean>(false);
    const [sugerenciasFideicomitente, setSugerenciasFideicomitente] = useState<any[]>([]);
    const [loadingSugerenciasFideicomitente, setLoadingSugerenciasFideicomitente] = useState<boolean>(false);
    const [nomFideicomitente, setNomFideicomitente] = useState<string>('');
    const [calculoComision, setCalculoComision] = useState<string>('MONTO_FIJO'); // Siempre MONTO_FIJO por defecto
    const [moneda, setMoneda] = useState<string>('');
    const [monto, setMonto] = useState<string>('');
    const [porcentaje, setPorcentaje] = useState<string>('');
    const [impuesto, setImpuesto] = useState<string>('');
    const [plazoPago, setPlazoPago] = useState<string>('');
    const [periodicidad, setPeriodicidad] = useState<string>('');
    const [frecuencia, setFrecuencia] = useState<string>('');

    // Estados para Clientes
    const [clientes, setClientes] = useState<any[]>([]);
    const [loadingClientes, setLoadingClientes] = useState<boolean>(false);
    const [selectedCliente, setSelectedCliente] = useState<string>('');
    const [searchClienteText, setSearchClienteText] = useState<string>('');
    const [showClientesDropdown, setShowClientesDropdown] = useState<boolean>(false);
    const [clientesOptions, setClientesOptions] = useState<any[]>([]);
    const [estadoCliente, setEstadoCliente] = useState<string>('');
    const [numDocCliente, setNumDocCliente] = useState<string>('');
    const [searchClienteInputText, setSearchClienteInputText] = useState<string>('');
    const [sugerenciasClientes, setSugerenciasClientes] = useState<any[]>([]);
    const [showSugerenciasDropdown, setShowSugerenciasDropdown] = useState<boolean>(false);
    const [loadingSugerencias, setLoadingSugerencias] = useState<boolean>(false);
    const [hasSearchedClientes, setHasSearchedClientes] = useState<boolean>(false);
    const [currentPageClientes, setCurrentPageClientes] = useState<number>(0);
    const [hasMoreClientes, setHasMoreClientes] = useState<boolean>(false);
    const [loadingMoreClientes, setLoadingMoreClientes] = useState<boolean>(false);
    const observerTargetClientes = React.useRef<HTMLDivElement>(null);

    // Estados para modal de Registrar Pre-Cliente
    const [showModalRegistrarCliente, setShowModalRegistrarCliente] = useState<boolean>(false);
    const [modoEdicion, setModoEdicion] = useState<boolean>(false);
    const [modoVisualizacion, setModoVisualizacion] = useState<boolean>(false);
    const [clienteEditando, setClienteEditando] = useState<ClienteItem | null>(null);
    const [tipoDocumento, setTipoDocumento] = useState<string>('');
    const [nroDocumento, setNroDocumento] = useState<string>('');
    const [apellidoPaterno, setApellidoPaterno] = useState<string>('');
    const [apellidoMaterno, setApellidoMaterno] = useState<string>('');
    const [nombres, setNombres] = useState<string>('');
    const [razonSocial, setRazonSocial] = useState<string>('');
    const [direccion, setDireccion] = useState<string>('');
    const [email, setEmail] = useState<string>('');
    const [telefono, setTelefono] = useState<string>('');
    const [paisNacimiento, setPaisNacimiento] = useState<string>('');
    const [errorEmail, setErrorEmail] = useState<string>('');
    const [errorDocumento, setErrorDocumento] = useState<string>('');
    const [loadingRuc, setLoadingRuc] = useState<boolean>(false);
    const [loadingDni, setLoadingDni] = useState<boolean>(false);
    const [loadingGuardar, setLoadingGuardar] = useState<boolean>(false);
    const [loadingAprobar, setLoadingAprobar] = useState<boolean>(false);
    const [loadingEliminar, setLoadingEliminar] = useState<boolean>(false);
    const [clienteEliminandoId, setClienteEliminandoId] = useState<number | null>(null);
    const [showModalClienteExiste, setShowModalClienteExiste] = useState<boolean>(false);
    const [showModalExito, setShowModalExito] = useState<boolean>(false);
    const [showModalError, setShowModalError] = useState<boolean>(false);
    const [showModalActualizado, setShowModalActualizado] = useState<boolean>(false);
    const [showModalAprobado, setShowModalAprobado] = useState<boolean>(false);
    const [showModalEliminado, setShowModalEliminado] = useState<boolean>(false);
    const [loadingRefrescar, setLoadingRefrescar] = useState<boolean>(false);
    const [paises, setPaises] = useState<any[]>([]);
    const [searchPaisText, setSearchPaisText] = useState<string>('');
    const [showPaisesDropdown, setShowPaisesDropdown] = useState<boolean>(false);
    
    // Estados adicionales para CE - País de Residencia y Ubigeo
    const [paisResidencia, setPaisResidencia] = useState<string>('');
    const [searchPaisResidenciaText, setSearchPaisResidenciaText] = useState<string>('');
    const [showPaisesResidenciaDropdown, setShowPaisesResidenciaDropdown] = useState<boolean>(false);
    const [departamentos, setDepartamentos] = useState<any[]>([]);
    const [provincias, setProvincias] = useState<any[]>([]);
    const [distritos, setDistritos] = useState<any[]>([]);
    const [selectedDepartamento, setSelectedDepartamento] = useState<string>('');
    const [selectedProvincia, setSelectedProvincia] = useState<string>('');
    const [selectedDistrito, setSelectedDistrito] = useState<string>('');
    const [cargandoUbigeo, setCargandoUbigeo] = useState<boolean>(false);

    // Buscar sugerencias de clientes con debounce
    useEffect(() => {
        const buscarSugerencias = async () => {
            if (searchClienteInputText.trim().length < 2) {
                setSugerenciasClientes([]);
                setShowSugerenciasDropdown(false);
                return;
            }

            setLoadingSugerencias(true);
            try {
                const data = await httpClient<any>(
                    `facturacion-st/apicorfid/persona/buscar?texto=${encodeURIComponent(searchClienteInputText.trim())}`,
                    {
                        method: 'get'
                    }
                );
                
                const personas = data.body?.personas || (data as any).personas || [];
                if (personas.length > 0) {
                    setSugerenciasClientes(personas);
                    setShowSugerenciasDropdown(true);
                } else {
                    setSugerenciasClientes([]);
                    setShowSugerenciasDropdown(false);
                }
            } catch (error) {
                console.error('Error al buscar clientes:', error);
                setSugerenciasClientes([]);
                setShowSugerenciasDropdown(false);
            } finally {
                setLoadingSugerencias(false);
            }
        };

        const timer = setTimeout(() => {
            buscarSugerencias();
        }, 300);

        return () => clearTimeout(timer);
    }, [searchClienteInputText]);

    // Buscar sugerencias de fideicomitente con debounce
    useEffect(() => {
        const buscarSugerenciasFideicomitente = async () => {
            if (searchFideicomitenteText.trim().length < 2) {
                setSugerenciasFideicomitente([]);
                setShowFideicomitentesDropdown(false);
                return;
            }

            setLoadingSugerenciasFideicomitente(true);
            try {
                const data = await httpClient<any>(
                    `facturacion-st/apicorfid/persona/buscar?texto=${encodeURIComponent(searchFideicomitenteText.trim())}`,
                    {
                        method: 'get'
                    }
                );
                
                const personas = data.body?.personas || (data as any).personas || [];
                if (personas.length > 0) {
                    setSugerenciasFideicomitente(personas);
                    setShowFideicomitentesDropdown(true);
                } else {
                    setSugerenciasFideicomitente([]);
                    setShowFideicomitentesDropdown(false);
                }
            } catch (error) {
                console.error('Error al buscar fideicomitentes:', error);
                setSugerenciasFideicomitente([]);
                setShowFideicomitentesDropdown(false);
            } finally {
                setLoadingSugerenciasFideicomitente(false);
            }
        };

        const timer = setTimeout(() => {
            buscarSugerenciasFideicomitente();
        }, 300);

        return () => clearTimeout(timer);
    }, [searchFideicomitenteText]);

    // Cargar patrimonios al montar el componente
    useEffect(() => {
        const cargarPatrimonios = async () => {
            setLoading(true);
            try {
                const patrimoniosData = await getPatrimoniosConvenios();
                setPatrimonios(patrimoniosData);
                console.log('✅ Patrimonios cargados:', patrimoniosData);
            } catch (error) {
                console.error('❌ Error cargando patrimonios:', error);
            } finally {
                setLoading(false);
            }
        };

        cargarPatrimonios();
    }, []);

    // Establecer periodicidad en UNICO automáticamente para comisiones que no sean COM_ADMINISTRACION
    useEffect(() => {
        if (tipoComision && tipoComision !== 'COM_ADMINISTRACION') {
            setPeriodicidad('UNICO');
            setFrecuencia(''); // Limpiar frecuencia ya que no aplica
        }
    }, [tipoComision]);

    // Cargar países cuando el modal se abre y tipo documento es C.E
    useEffect(() => {
        const cargarPaises = async () => {
            if (showModalRegistrarCliente && tipoDocumento === '3' && paises.length === 0) {
                try {
                    const data = await httpClient<BaseResponse<any>>("facturacion-st/apicorfid/util/findAllPaises", {
                        method: "get"
                    });
                    console.log('✅ Países cargados:', data);
                    
                    // Adaptar respuesta según estructura y limpiar espacios
                    const paisesList = ((data as any).body?.lista || (data as any).body || data || []).map((pais: any) => ({
                        ...pais,
                        nomPais: pais.nomPais?.trim() || '',
                        nombre: pais.nombre?.trim() || pais.nomPais?.trim() || '',
                        codPais: pais.codPais || pais.codigo || pais.id
                    }));
                    setPaises(paisesList);
                } catch (error) {
                    console.error('❌ Error cargando países:', error);
                }
            }
        };
        
        cargarPaises();
    }, [showModalRegistrarCliente, tipoDocumento, paises.length]);

    // Cargar departamentos cuando el país de residencia sea Perú
    useEffect(() => {
        const cargarDepartamentos = async () => {
            if (showModalRegistrarCliente && tipoDocumento === '3' && paisResidencia === 'PE') {
                try {
                    const response = await httpClient<BaseResponse<any>>("catalogo/listar-departamentos", {
                        method: "get"
                    });
                    console.log('✅ Departamentos cargados:', response);
                    const deptosList = response.data || [];
                    setDepartamentos(deptosList);
                } catch (error) {
                    console.error('❌ Error cargando departamentos:', error);
                }
            }
        };
        
        cargarDepartamentos();
    }, [showModalRegistrarCliente, tipoDocumento, paisResidencia]);

    // Cargar provincias cuando se selecciona un departamento
    useEffect(() => {
        const cargarProvincias = async () => {
            if (selectedDepartamento) {
                try {
                    const response = await httpClient<BaseResponse<any>>(`catalogo/listar-provincias/${selectedDepartamento}`, {
                        method: "get"
                    });
                    console.log('✅ Provincias cargadas:', response);
                    const provinciasList = response.data || [];
                    setProvincias(provinciasList);
                    
                    // Solo resetear si NO estamos cargando desde edición/visualización
                    if (!cargandoUbigeo) {
                        setDistritos([]);
                        setSelectedProvincia('');
                        setSelectedDistrito('');
                    }
                } catch (error) {
                    console.error('❌ Error cargando provincias:', error);
                }
            }
        };
        
        cargarProvincias();
    }, [selectedDepartamento]);

    // Cargar distritos cuando se selecciona una provincia
    useEffect(() => {
        const cargarDistritos = async () => {
            if (selectedProvincia) {
                try {
                    const response = await httpClient<BaseResponse<any>>(`catalogo/listar-distritos/${selectedProvincia}`, {
                        method: "get"
                    });
                    console.log('✅ Distritos cargados:', response);
                    const distritosList = response.data || [];
                    setDistritos(distritosList);
                    
                    // Solo resetear si NO estamos cargando desde edición/visualización
                    if (!cargandoUbigeo) {
                        setSelectedDistrito('');
                    }
                } catch (error) {
                    console.error('❌ Error cargando distritos:', error);
                }
            }
        };
        
        cargarDistritos();
    }, [selectedProvincia]);

    // Función para consultar RUC en SUNAT
    const consultarRuc = async (ruc: string) => {
        if (ruc.length !== 11) return;

        setLoadingRuc(true);
        try {
            const data = await httpClient<ISunatRucResponse>(`facturacion-st/apicorfid/sunat/ruc/${ruc}`, {
                method: "get"
            });
            console.log('✅ Datos de SUNAT:', data);
            if (!data.body?.ok || !data.body?.data) {
                alert('No se pudo consultar el RUC');
                return;
            }
            // Autocompletar campos - los datos están dentro de data.body.data
            if (data.body.data.nombre_o_razon_social) {
                setRazonSocial(data.body.data.nombre_o_razon_social);
            }
            if (data.body.data.direccion_completa) {
                setDireccion(data.body.data.direccion_completa);
            }
        } catch (error) {
            console.error('❌ Error consultando RUC:', error);
            alert('No se pudo consultar el RUC');
        } finally {
            setLoadingRuc(false);
        }
    };

    // Función para consultar DNI en SUNAT
    const consultarDni = async (dni: string) => {
        if (dni.length !== 8) return;

        setLoadingDni(true);
        try {
            const data = await httpClient<ISunatDniResponse>(`facturacion-st/apicorfid/sunat/dni/${dni}`, {
                method: "get"
            });
            console.log('✅ Datos de SUNAT (DNI):', data);
            if (!data.body?.ok || !data.body?.data) {
                alert('No se pudo consultar el DNI');
                return;
            }
            // Autocompletar campos - los datos están dentro de data.body.data
            if (data.body.data.apellido_paterno) {
                setApellidoPaterno(data.body.data.apellido_paterno);
            }
            if (data.body.data.apellido_materno) {
                setApellidoMaterno(data.body.data.apellido_materno);
            }
            if (data.body.data.nombres) {
                setNombres(data.body.data.nombres);
            }
            if (data.body.data.direccion_completa) {
                setDireccion(data.body.data.direccion_completa);
            }
        } catch (error) {
            console.error('❌ Error consultando DNI:', error);
            alert('No se pudo consultar el DNI');
        } finally {
            setLoadingDni(false);
        }
    };

    // Cargar clientes para el selector
    useEffect(() => {
        const cargarClientes = async () => {
            try {
                const clientesData = await getAllClientes();
                setClientesOptions(clientesData);
                console.log('✅ Clientes cargados:', clientesData);
            } catch (error) {
                console.error('❌ Error cargando clientes:', error);
            }
        };

        if (activeView === 'clientes') {
            cargarClientes();
        }
    }, [activeView]);

    // Cerrar dropdown al hacer clic fuera
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as Element;
            if (!target.closest('.patrimonio-search')) {
                setShowDropdown(false);
            }
            // Cerrar dropdown de clientes aprobados
            if (!target.closest('.clientes-dropdown-container')) {
                setShowClientesDropdown(false);
            }
            // Cerrar dropdown de país de nacimiento
            if (!target.closest('.pais-nacimiento-container')) {
                setShowPaisesDropdown(false);
            }
            // Cerrar dropdown de país de residencia
            if (!target.closest('.pais-residencia-container')) {
                setShowPaisesResidenciaDropdown(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    // Filtrar patrimonios según el término de búsqueda
    const filteredPatrimonios = patrimonios.filter(patrimonio =>
        patrimonio.label.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Manejar selección de patrimonio
    const handleSelectPatrimonio = (patrimonio: PatrimonioOption) => {
        setSelectedPatrimonio(patrimonio.value);
        setSearchTerm(patrimonio.label);
        setShowDropdown(false);
    };

    // Función para buscar convenios
    const handleBuscar = async () => {
        // Validar que se haya seleccionado un patrimonio
        if (!selectedPatrimonio) {
            alert('Por favor, seleccione un patrimonio');
            return;
        }

        setLoadingConvenios(true);
        setHasSearched(true);
        setCurrentPage(0);

        try {
            console.log('🔍 Iniciando búsqueda de convenios...');
            console.log('📊 Filtros aplicados:');
            console.log('  - Estado:', selectedEstado || 'Todos');
            console.log('  - Patrimonio:', selectedPatrimonio);
            console.log('  - Nro. Doc:', numDoc || 'N/A');
            console.log('  - Nombre/Razón:', nombrePer || 'N/A');

            // Obtener el codFide (codemp) del patrimonio seleccionado
            const patrimonioSeleccionado = patrimonios.find(p => p.value === selectedPatrimonio);
            const codFide = patrimonioSeleccionado?.codemp || '';

            console.log('🏢 Código fideicomiso (codFide):', codFide);

            if (!codFide) {
                alert('No se pudo obtener el código del fideicomiso');
                setLoadingConvenios(false);
                return;
            }

            const filtros: ConvenioFiltros = {
                numDoc: numDoc.trim(),
                nombrePer: nombrePer.trim()
            };

            if (selectedEstado && selectedEstado !== '') {
                filtros.estado = selectedEstado;
            }

            if (selectedPatrimonio && selectedPatrimonio !== '') {
                filtros.patrimonio = selectedPatrimonio;
            }

            const response = await getConveniosByFiltro(filtros, codFide, 0, 10);

            console.log('✅ Convenios obtenidos:', response);

            if (response.status && response.data) {
                setConvenios(response.data);
                setHasMore(response.hasMore || false);
                console.log(`✅ Se encontraron ${response.data.length} convenios (Página 1 de ${response.totalPages || 1})`);
            } else {
                setConvenios([]);
                setHasMore(false);
                console.log('⚠️ No se encontraron convenios');
            }
        } catch (error) {
            console.error('❌ Error al buscar convenios:', error);
            alert('Error al buscar convenios. Por favor, intente nuevamente.');
            setConvenios([]);
            setHasMore(false);
        } finally {
            setLoadingConvenios(false);
        }
    };

    // Función para limpiar filtros
    // Función helper para formatear nombre de persona
    const formatearNombrePersona = (persona: any): string => {
        if (persona.tipDoc === 6) {
            // Persona Jurídica: numDoc - razonSocial
            return `${persona.numDoc} - ${persona.razonSocial}`;
        } else {
            // Persona Natural (tipDoc 1 o 3): numDoc - nombres apellidos
            const nombreCompleto = `${persona.nombres} ${persona.apellidoPaterno} ${persona.apellidoMaterno}`.trim();
            return `${persona.numDoc} - ${nombreCompleto}`;
        }
    };

    const handleLimpiar = () => {
        setSelectedEstado('');
        setSelectedPatrimonio('');
        setSearchTerm('');
        setNumDoc('');
        setNombrePer('');
        setConvenios([]);
        setHasSearched(false);
        setCurrentPage(0);
        setHasMore(false);
    };

    // Función para cargar más convenios
    const handleLoadMore = async () => {
        if (!selectedPatrimonio || loadingMore || !hasMore) return;

        setLoadingMore(true);
        const nextPage = currentPage + 1;

        try {
            const patrimonioSeleccionado = patrimonios.find(p => p.value === selectedPatrimonio);
            const codFide = patrimonioSeleccionado?.codemp || '';

            const filtros: ConvenioFiltros = {
                numDoc: numDoc.trim(),
                nombrePer: nombrePer.trim()
            };

            if (selectedEstado && selectedEstado !== '') {
                filtros.estado = selectedEstado;
            }

            if (selectedPatrimonio && selectedPatrimonio !== '') {
                filtros.patrimonio = selectedPatrimonio;
            }

            const response = await getConveniosByFiltro(filtros, codFide, nextPage, 10);

            if (response.status && response.data) {
                setConvenios(prev => [...prev, ...response.data]);
                setCurrentPage(nextPage);
                setHasMore(response.hasMore || false);
                console.log(`✅ Cargados ${response.data.length} convenios más (Página ${nextPage + 1})`);
            }
        } catch (error) {
            console.error('❌ Error al cargar más convenios:', error);
        } finally {
            setLoadingMore(false);
        }
    };

    // Función para cargar más clientes
    const handleLoadMoreClientes = async () => {
        if (loadingMoreClientes || !hasMoreClientes) return;

        setLoadingMoreClientes(true);
        const nextPage = currentPageClientes + 1;

        try {
            const filtros: ClientesFiltros = {
                estado: estadoCliente,
                numDoc: numDocCliente.trim()
            };

            const response = await getClientesByFiltro(filtros, nextPage, 10);

            if (response.status && response.data) {
                setClientes(prev => [...prev, ...response.data]);
                setCurrentPageClientes(nextPage);
                setHasMoreClientes(response.hasMore || false);
                console.log(`✅ Cargados ${response.data.length} clientes más (Página ${nextPage + 1})`);
            }
        } catch (error) {
            console.error('❌ Error al cargar más clientes:', error);
        } finally {
            setLoadingMoreClientes(false);
        }
    };

    // Intersection Observer para scroll infinito de convenios
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                // Si el elemento objetivo es visible y hay más datos por cargar
                if (entries[0].isIntersecting && hasMore && !loadingMore) {
                    console.log('📜 Detectado scroll al final, cargando más convenios...');
                    handleLoadMore();
                }
            },
            { threshold: 0.1 } // Se activa cuando el 10% del elemento es visible
        );

        const currentTarget = observerTarget.current;
        if (currentTarget) {
            observer.observe(currentTarget);
        }

        return () => {
            if (currentTarget) {
                observer.unobserve(currentTarget);
            }
        };
    }, [hasMore, loadingMore, currentPage]); // Re-ejecutar cuando cambien estos estados

    // Intersection Observer para scroll infinito de clientes
    useEffect(() => {
        const observerClientes = new IntersectionObserver(
            (entries) => {
                // Si el elemento objetivo es visible y hay más datos por cargar
                if (entries[0].isIntersecting && hasMoreClientes && !loadingMoreClientes) {
                    console.log('📜 Detectado scroll al final, cargando más clientes...');
                    handleLoadMoreClientes();
                }
            },
            { threshold: 0.1 } // Se activa cuando el 10% del elemento es visible
        );

        const currentTargetClientes = observerTargetClientes.current;
        if (currentTargetClientes) {
            observerClientes.observe(currentTargetClientes);
        }

        return () => {
            if (currentTargetClientes) {
                observerClientes.unobserve(currentTargetClientes);
            }
        };
    }, [hasMoreClientes, loadingMoreClientes, currentPageClientes]); // Re-ejecutar cuando cambien estos estados

    // Formatear moneda
    const formatCurrency = (value: number): string => {
        return new Intl.NumberFormat('es-PE', {
            style: 'currency',
            currency: 'PEN',
            minimumFractionDigits: 2
        }).format(value);
    };

    // Aprobar convenio
    const handleAprobarConvenio = async (convenio: ConvenioItem) => {
        const patrimonioSeleccionado = patrimonios.find(p => p.value === selectedPatrimonio);
        const nomfideicomiso = patrimonioSeleccionado?.label || '';
        const codFide = patrimonioSeleccionado?.codemp || '';
        
        setLoadingAprobarConvenio(true);
        setConvenioAprobandoId(convenio.id);
        
        try {
            await aprobarConvenio(convenio, codFide, nomfideicomiso);
            alert('Convenio aprobado exitosamente');
            handleBuscar();
        } catch (error) {
            alert('Error al aprobar el convenio');
        } finally {
            setLoadingAprobarConvenio(false);
            setConvenioAprobandoId(null);
        }
    };

    // Rechazar convenio
    const handleRechazarConvenio = async (convenio: ConvenioItem) => {
        const patrimonioSeleccionado = patrimonios.find(p => p.value === selectedPatrimonio);
        const nomfideicomiso = patrimonioSeleccionado?.label || '';
        const codFide = patrimonioSeleccionado?.codemp || '';
        
        setLoadingRechazarConvenio(true);
        setConvenioRechazandoId(convenio.id);
        
        try {
            await rechazarConvenio(convenio, codFide, nomfideicomiso);
            alert('Convenio rechazado exitosamente');
            handleBuscar();
        } catch (error) {
            alert('Error al rechazar el convenio');
        } finally {
            setLoadingRechazarConvenio(false);
            setConvenioRechazandoId(null);
        }
    };

    // Función para abrir modal de iniciar convenio
    const handleIniciarConvenio = (convenio: ConvenioItem) => {
    console.log('🔘 Click en Iniciar, convenio:', convenio.id);

    setConvenioIniciar(convenio);     // 🔑 CLAVE
    setSelectedConvenioIdIni(convenio.id);
    setShowModalIniciar(true);
};

    // Función para confirmar inicio de convenio
    const handleConfirmarIniciar = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!convenioIniciar) {
            alert('No se ha seleccionado un convenio');
            return;
        }

        if (!fechaMinuta) {
            alert('Debe seleccionar una fecha de minuta');
            return;
        }

        setLoadingIniciar(true);

        try {
            console.log('🚀 Iniciando convenio...');
            
            // Obtener el usuario actual (esto depende de cómo manejes la autenticación)
            // Por ahora usaré un valor por defecto, ajusta según tu sistema de auth
            const usuario = 'IVELASQUEZ'; // TODO: Obtener del contexto de autenticación

            const response = await iniciarComision(convenioIniciar, fechaMinuta, usuario);
            
            console.log('📥 Respuesta completa del servidor:', response);

            // Validar si la operación fue exitosa
            // La respuesta tiene la estructura: {statusCode: 'OK', statusCodeValue: 200, body: {...}}
            const isSuccess = response?.statusCodeValue === 200 || 
                            response?.statusCode === 'OK' ||
                            response?.status === true || 
                            response?.body?.status === true;

            if (isSuccess) {
                alert('Convenio iniciado correctamente');
                setShowModalIniciar(false);
                setConvenioIniciar(null);
                setFechaMinuta(new Date().toISOString().split('T')[0]);
                // Recargar la lista de convenios
                handleBuscar();
            } else {
                const errorMsg = response.body?.mensaje || response.mensaje || response.message || 'Error al iniciar el convenio';
                alert(errorMsg);
            }
        } catch (error) {
            console.error('❌ Error al iniciar convenio:', error);
            alert('Error al iniciar el convenio. Por favor, intente nuevamente.');
        } finally {
            setLoadingIniciar(false);
        }
    };

    // Función para detener convenio
    const handleDetenerConvenio = async (convenio: ConvenioItem) => {
        const confirmacion = window.confirm('¿Está seguro que desea detener este convenio?');
        
        if (!confirmacion) {
            return;
        }

        setLoadingDetener(true);
        setConvenioDeteniendoId(convenio.id);

        try {
            console.log('🛑 Deteniendo convenio...');
            
            // Obtener el usuario actual
            const usuario = 'IVELASQUEZ'; // TODO: Obtener del contexto de autenticación

            const response = await detenerComision(convenio, usuario);
            
            console.log('📥 Respuesta completa del servidor:', response);

            // Validar si la operación fue exitosa
            const isSuccess = response?.statusCodeValue === 200 || 
                            response?.statusCode === 'OK' ||
                            response?.status === true || 
                            response?.body?.status === true;

            if (isSuccess) {
                alert('Convenio detenido correctamente');
                // Recargar la lista de convenios
                handleBuscar();
            } else {
                const errorMsg = response.body?.mensaje || response.mensaje || response.message || 'Error al detener el convenio';
                alert(errorMsg);
            }
        } catch (error) {
            console.error('❌ Error al detener convenio:', error);
            alert('Error al detener el convenio. Por favor, intente nuevamente.');
        } finally {
            setLoadingDetener(false);
            setConvenioDeteniendoId(null);
        }
    };

    // Función para ver comprobantes
    const handleVerComprobantes = async (codConv: string) => {
        console.log('🔘 Click en Ver Comprobantes, codConv:', codConv);

        if (!codConv) {
            console.error('❌ codConv está vacío');
            alert('No se pudo obtener el ID del convenio');
            return;
        }

        setSelectedConvenioId(codConv);
        setShowModalComprobantes(true);
        setLoadingComprobantes(true);

        try {
            console.log('🔍 Cargando comprobantes del convenio:', codConv);
            const comprobantesData = await getComprobantesByConvenio(parseInt(codConv));
            setComprobantes(comprobantesData);
            console.log('✅ Comprobantes cargados:', comprobantesData);
        } catch (error) {
            console.error('❌ Error cargando comprobantes:', error);
            alert('Error al cargar los comprobantes');
        } finally {
            setLoadingComprobantes(false);
        }
    };

    // Función para cerrar modal
    const handleCloseModal = () => {
        setShowModalComprobantes(false);
        setComprobantes([]);
        setSelectedConvenioId('');
    };

    // Función para buscar fideicomitentes
    const buscarFideicomitentes = async (searchText: string) => {
        if (searchText.length < 3) {
            setFideicomitentes([]);
            return;
        }

        try {
            const body = {
                codEst: "2",
                numDoc: searchText,
                nombre: searchText,
                apePat: searchText,
                razon: searchText,
                flagCliente: 1
            };

            const data = await httpClient<BaseResponse<any>>("facturacion-st/apicorfid/precli/findAllSuggest", {
                method: "post",
                body: body
            });
            const lista = data.data?.lista || (data as any).body?.lista || (data as any).lista || [];
            setFideicomitentes(lista);
        } catch (error) {
            console.error('Error buscando fideicomitentes:', error);
        }
    };

    // Función para abrir modal de nuevo convenio
    const handleNuevoConvenio = () => {
        setShowModalNuevoConvenio(true);
    };

    // Función para cerrar modal de nuevo convenio
    const handleCloseModalNuevoConvenio = () => {
        setShowModalNuevoConvenio(false);
        // Limpiar campos
        setTipoComision('');
        setFideicomitente('');
        setSearchFideicomitenteText('');
        setSugerenciasFideicomitente([]);
        setNomFideicomitente('');
        setCalculoComision('MONTO_FIJO');
        setMoneda('');
        setMonto('');
        setPorcentaje('');
        setImpuesto('');
        setPlazoPago('');
        setPeriodicidad('');
        setFrecuencia('');
    };

    // Función para editar pre-cliente existente
    const handleEditarPreCliente = async () => {
        if (!clienteEditando) return;

        setLoadingGuardar(true);
        
        try {
            const clienteData = clienteEditando.rawData || clienteEditando;
            
            // Obtener tipDoc correctamente del cliente - NUNCA debe cambiar el tipo de documento
            let tipDoc = (clienteEditando.tipDoc || '1').toString().trim();
            
            // VALIDACIÓN ADICIONAL: Detectar por longitud del documento si el backend retorna mal
            const numDocLength = (nroDocumento || '').trim().length;
            if (numDocLength === 11) {
                tipDoc = '6'; // RUC
            } else if (numDocLength === 8 && tipDoc !== '3') {
                tipDoc = '1'; // DNI (solo si no es CE)
            }
            
            console.log('🔍 Tipo de documento detectado:', tipDoc, 'para documento:', nroDocumento);
            
            // Determinar tipo de persona
            let tipPer = '1';
            let tipCta = '0';
            if (tipDoc === '6') {
                tipPer = '2';
                tipCta = '01';
            }

            // Construir ubigeo actualizado desde el formulario
            const ubigeoActualizado = selectedDistrito || clienteData.ubigeo || '';
            const iddptoActualizado = selectedDepartamento || clienteData.iddpto || (ubigeoActualizado ? ubigeoActualizado.substring(0, 2) : '');
            const idprovActualizado = selectedProvincia || clienteData.idprov || (ubigeoActualizado ? ubigeoActualizado.substring(0, 4) : '');

            // Construir body con datos actualizados
            const body = {
                apeMat: tipoDocumento === '1' || tipoDocumento === '3' ? apellidoMaterno : '',
                apePat: tipoDocumento === '1' || tipoDocumento === '3' ? apellidoPaterno : '',
                btnguardar: false,
                codDoc: '1',
                codEstado: '2139',
                codPais: paisResidencia || 'PE',
                codPaisNac: paisNacimiento || 'PE',
                codPer: clienteEditando.codPer,
                correos: email,
                digDpto: '64',
                dir: direccion,
                estado: clienteEditando.estado || '0',
                flagCliente: 1,
                flagUserWeb: 0,
                iddist: ubigeoActualizado,
                iddpto: iddptoActualizado,
                idprov: idprovActualizado,
                nombre: tipoDocumento === '1' || tipoDocumento === '3' ? nombres : '',
                numDoc: nroDocumento,
                obs: '',
                opcAprobar: false,
                razon: tipoDocumento === '6' ? razonSocial : '',
                ruc: tipDoc === '6' ? nroDocumento : '',
                telCel: telefono,
                telFijo: '',
                tipCta: tipCta,
                tipDoc: tipDoc,
                tipPer: tipPer,
                ubigeo: ubigeoActualizado,
                usrMod: 'IVELASQUEZ',
                usrReg: clienteData.usrReg || 'IVELASQUEZ'
            };

            console.log('📝 Editando pre-cliente con body:', body);

            const data = await httpClient<BaseResponse<any>>("facturacion-st/apicorfid/precli/update", {
                method: "post",
                body: body
            });

            console.log('✅ Pre-cliente editado:', data);

            setShowModalActualizado(true);
            
            // Cerrar modal y refrescar lista
            handleCerrarModalCliente();
            handleBuscarClientes();
        } catch (error) {
            console.error('❌ Error al editar pre-cliente:', error);
            alert('Error al editar el pre-cliente. Por favor, intente nuevamente.');
        } finally {
            setLoadingGuardar(false);
        }
    };

    // Función para guardar pre-cliente (crear o editar)
    const handleGuardarPreCliente = async () => {
        // Validar campos requeridos
        if (!tipoDocumento) {
            alert('Por favor, seleccione un tipo de documento');
            return;
        }
        if (!nroDocumento) {
            alert('Por favor, ingrese el número de documento');
            return;
        }
        if (errorDocumento || errorEmail) {
            alert('Por favor, corrija los errores en el formulario');
            return;
        }
        
        // Si está en modo edición, usar endpoint de edición
        if (modoEdicion && clienteEditando) {
            return handleEditarPreCliente();
        }
        
        if (tipoDocumento === '1') {
            if (!apellidoPaterno || !apellidoMaterno || !nombres) {
                alert('Por favor, complete todos los campos requeridos');
                return;
            }
            // Consultar datos de SUNAT (DNI) para obtener ubigeo y otros datos usando httpClient
            setLoadingGuardar(true);
            try {
                const dniData = await httpClient<ISunatDniResponse>(`facturacion-st/apicorfid/sunat/dni/${nroDocumento}`, {
                    method: "get"
                });
                if (!dniData.body?.ok || !dniData.body?.data) {
                    alert('No se pudo obtener datos para el DNI');
                    return;
                }
                const dniInfo = dniData.body.data;
                const [iddpto = '', idprov = '', iddist = ''] = dniInfo.ubigeo || [];
                const body = {
                    apeMat: dniInfo.apellido_materno || apellidoMaterno,
                    apePat: dniInfo.apellido_paterno || apellidoPaterno,
                    btnguardar: false,
                    codDoc: '1',
                    codEstado: '2139',
                    codPais: 'PE',
                    codPaisNac: 'PE',
                    codPer: 0,
                    correos: email,
                    digDpto: '64', // SIEMPRE 64
                    dir: dniInfo.direccion_completa || direccion,
                    estado: '',
                    flagCliente: 1,
                    flagUserWeb: 0,
                    iddist: iddist,
                    iddpto: iddpto,
                    idprov: idprov,
                    maxLength: 15,
                    minLength: 15,
                    nombre: dniInfo.nombres || nombres,
                    numDoc: dniInfo.numero || nroDocumento,
                    obs: '',
                    opcAprobar: false,
                    razon: '',
                    ruc: '',
                    telCel: telefono,
                    telFijo: '',
                    tipCta: '0',
                    tipDoc: '1',
                    tipPer: '1',
                    ubigeo: iddist,
                    usrMod: 'IVELASQUEZ',
                    usrReg: 'IVELASQUEZ'
                };
                
                const data = await httpClient<BaseResponse<any>>("facturacion-st/apicorfid/precli/new", {
                    method: "post",
                    body: body
                });
                
                console.log('📝 Respuesta completa DNI/CE:', data);
                
                // Obtener statusCodeValue (puede venir en data o data.data)
                const statusCodeValue = (data as any).statusCodeValue || data.data?.statusCodeValue;
                
                console.log('🔍 statusCodeValue:', statusCodeValue);
                
                // Verificar si el cliente ya existe (409)
                if (statusCodeValue === 409) {
                    setShowModalClienteExiste(true);
                    setLoadingGuardar(false);
                    return;
                }
                
                // Verificar si fue exitoso (200)
                if (statusCodeValue === 200) {
                    setShowModalExito(true);
                    // Limpiar todos los campos del formulario
                    setTipoDocumento('');
                    setNroDocumento('');
                    setApellidoPaterno('');
                    setApellidoMaterno('');
                    setNombres('');
                    setRazonSocial('');
                    setDireccion('');
                    setEmail('');
                    setTelefono('');
                    setPaisNacimiento('');
                    setErrorEmail('');
                    setErrorDocumento('');
                    setShowModalRegistrarCliente(false);
                } else {
                    // Cualquier otro código de error
                    console.error('❌ Código de error inesperado:', statusCodeValue);
                    setShowModalError(true);
                    setLoadingGuardar(false);
                    return;
                }
            } catch (err) {
                console.error('❌ Error en catch:', err);
                setShowModalError(true);
            } finally {
                setLoadingGuardar(false);
            }
            return;
        }
        if (tipoDocumento === '6') {
            // Consultar datos de SUNAT para obtener datos de la empresa usando httpClient
            setLoadingGuardar(true);
            try {
                const sunatData = await httpClient<ISunatRucResponse>(`facturacion-st/apicorfid/sunat/ruc/${nroDocumento}`, {
                    method: "get"
                });
                if (!sunatData.body?.ok || !sunatData.body?.data) {
                    alert('No se pudo obtener datos de SUNAT para el RUC');
                    return;
                }
                const rucInfo = sunatData.body.data;
                const [iddpto = '', idprov = '', iddist = ''] = rucInfo.ubigeo || [];
                const body = {
                    apeMat: '',
                    apePat: '',
                    btnguardar: false,
                    codDoc: '1',
                    codEstado: '2139',
                    codPais: 'PE',
                    codPaisNac: 'PE',
                    codPer: 0,
                    correos: email,
                    digDpto: '64',
                    dir: rucInfo.direccion || direccion,
                    estado: '',
                    flagCliente: 1,
                    flagUserWeb: 0,
                    iddist: iddist,
                    iddpto: iddpto,
                    idprov: idprov,
                    maxLength: 11,
                    minLength: 11,
                    nombre: '',
                    numDoc: rucInfo.ruc || nroDocumento,
                    obs: '',
                    opcAprobar: false,
                    razon: rucInfo.nombre_o_razon_social || razonSocial,
                    ruc: '',
                    telCel: telefono,
                    telFijo: '',
                    tipCta: '01',
                    tipDoc: '6',
                    tipPer: '2',
                    ubigeo: iddist,
                    usrMod: 'IVELASQUEZ',
                    usrReg: 'IVELASQUEZ'
                };
                
                const data = await httpClient<BaseResponse<any>>("facturacion-st/apicorfid/precli/new", {
                    method: "post",
                    body: body
                });
                
                console.log('📝 Respuesta completa RUC:', data);
                
                // Obtener statusCodeValue (puede venir en data o data.data)
                const statusCodeValue = (data as any).statusCodeValue || data.data?.statusCodeValue;
                
                console.log('🔍 statusCodeValue:', statusCodeValue);
                
                // Verificar si el cliente ya existe (409)
                if (statusCodeValue === 409) {
                    setShowModalClienteExiste(true);
                    setLoadingGuardar(false);
                    return;
                }
                
                // Verificar si fue exitoso (200)
                if (statusCodeValue === 200) {
                    setShowModalExito(true);
                    // Limpiar todos los campos del formulario
                    setTipoDocumento('');
                    setNroDocumento('');
                    setApellidoPaterno('');
                    setApellidoMaterno('');
                    setNombres('');
                    setRazonSocial('');
                    setDireccion('');
                    setEmail('');
                    setTelefono('');
                    setPaisNacimiento('');
                    setErrorEmail('');
                    setErrorDocumento('');
                    setShowModalRegistrarCliente(false);
                    handleBuscarClientes();
                } else {
                    // Cualquier otro código de error
                    console.error('❌ Código de error inesperado:', statusCodeValue);
                    setShowModalError(true);
                    setLoadingGuardar(false);
                    return;
                }
            } catch (err) {
                console.error('❌ Error en catch:', err);
                setShowModalError(true);
            } finally {
                setLoadingGuardar(false);
            }
            return;
        }
        
        if (tipoDocumento === '3') {
            // CE - Validar campos requeridos para CE
            if (!apellidoPaterno || !apellidoMaterno || !nombres) {
                alert('Por favor, complete todos los campos requeridos');
                return;
            }
            if (!paisNacimiento) {
                alert('Por favor, seleccione el país de nacimiento');
                return;
            }
            if (!paisResidencia) {
                alert('Por favor, seleccione el país de residencia');
                return;
            }
            if (paisResidencia === 'PE' && !selectedDistrito) {
                alert('Por favor, seleccione el distrito');
                return;
            }
            
            try {
                // Para CE, el ubigeo viene del distrito seleccionado
                const ubigeoSunat = selectedDistrito || '';
                const iddpto = ubigeoSunat.substring(0, 2);
                const idprov = ubigeoSunat.substring(0, 4);
                
                const body = {
                    apeMat: apellidoMaterno,
                    apePat: apellidoPaterno,
                    btnguardar: false,
                    codDoc: '1',
                    codEstado: '2139',
                    codPais: paisResidencia,
                    codPaisNac: paisNacimiento,
                    codPer: 0,
                    correos: email,
                    digDpto: '64',
                    dir: direccion,
                    estado: '',
                    flagCliente: 1,
                    flagUserWeb: 0,
                    iddist: ubigeoSunat,
                    iddpto: iddpto,
                    idprov: idprov,
                    maxLength: 15,
                    minLength: 15,
                    nombre: nombres,
                    numDoc: nroDocumento,
                    obs: '',
                    opcAprobar: false,
                    razon: '',
                    ruc: '',
                    telCel: telefono,
                    telFijo: '',
                    tipCta: '0',
                    tipDoc: '3',
                    tipPer: '1',
                    ubigeo: ubigeoSunat,
                    usrMod: 'IVELASQUEZ',
                    usrReg: 'IVELASQUEZ'
                };
                
                console.log('📝 Guardando pre-cliente CE con body:', body);
                
                const data = await httpClient<BaseResponse<any>>("facturacion-st/apicorfid/precli/new", {
                    method: "post",
                    body: body
                });
                
                console.log('✅ Respuesta del servidor:', data);
                
                // Obtener statusCodeValue (puede venir en data o data.data)
                const statusCodeValue = (data as any).statusCodeValue || data.data?.statusCodeValue;
                
                console.log('🔍 statusCodeValue:', statusCodeValue);
                
                // Verificar si el cliente ya existe (409)
                if (statusCodeValue === 409) {
                    setShowModalClienteExiste(true);
                    setLoadingGuardar(false);
                    return;
                }
                
                // Verificar si fue exitoso (200)
                if (statusCodeValue === 200) {
                    console.log('✅ Pre-cliente CE guardado exitosamente');
                    setShowModalExito(true);
                    // Limpiar todos los campos del formulario
                    handleCerrarModalCliente();
                    handleBuscarClientes();
                } else {
                    // Cualquier otro código de error
                    console.error('❌ Error en la respuesta:', data);
                    setShowModalError(true);
                    setLoadingGuardar(false);
                    return;
                }
            } catch (err) {
                console.error('❌ Error al guardar pre-cliente CE:', err);
                setShowModalError(true);
            } finally {
                setLoadingGuardar(false);
            }
            return;
        }
        
        // Aquí puedes agregar lógica para otros tipos de documento si es necesario
        alert('Funcionalidad de guardado pendiente de implementar para este tipo de documento');
    };

    // Función para guardar nuevo convenio
    const handleGuardarConvenio = async () => {
        // Validaciones básicas
        if (!tipoComision || !fideicomitente || !moneda || !impuesto || !plazoPago || !periodicidad) {
            alert('Por favor complete todos los campos obligatorios');
            return;
        }

        setLoadingGuardarConvenio(true);

        if (!monto) {
            alert('Por favor ingrese el monto');
            setLoadingGuardarConvenio(false);
            return;
        }

        if (periodicidad === 'RECURRENTE' && !frecuencia) {
            alert('Por favor seleccione la frecuencia');
            return;
        }

        try {
            // Mapear moneda
            const codMoneda = moneda === 'PEN' ? '01' : '02';
            const digMoneda = '17';

            // Mapear frecuencia
            const frecuenciaMap: { [key: string]: string } = {
                'MENSUAL': '1',
                'TRIMESTRAL': '2',
                'CUATRIMESTRAL': '5',
                'SEMESTRAL': '3',
                'ANUAL': '4'
            };
            const codFrecuencia = periodicidad === 'RECURRENTE' ? frecuenciaMap[frecuencia] : '0';
            const digFrecuencia = periodicidad === 'RECURRENTE' ? '2144' : '0';

            // Mapear tipo de comisión
            const tipoComisionMap: { [key: string]: string } = {
                'COM_ESTRUCTURACION': '1',
                'COM_ADMINISTRACION': '2',
                'COM_EJECUCION': '3',
                'INT_MORATORIO': '4',
                'COM_POR_ADENDAS': '5',
                'COM_DEFENSA_PATRIMONIO': '6',
                'COM_MODIFICACION_INTEGRAL': '7',
                'COM_DE_TERMINACION': '8',
                'SERVICIOS_ADMINISTRATIVOS': '10'
            };
            const tipComi = tipoComisionMap[tipoComision];
            const codTipComi = '2140';

            // Mapear tipo de cálculo
            const tipCalcMap: { [key: string]: string } = {
                'MONTO_FIJO': '1',
                'PORCENTAJE': '2',
                'MIXTO': '3'
            };
            const tipCalc = tipCalcMap[calculoComision];
            const codTipCalc = '2141';

            // Mapear impuesto
            const impuestoMap: { [key: string]: string } = {
                'AFECTO_AL_IGV': '1',
                'INAFECTO': '2',
                'EXONERADO': '3'
            };
            const tipImpuesto = impuestoMap[impuesto];
            const digImpuesto = '2142';

            // Mapear periodicidad
            const periodicidadMap: { [key: string]: string } = {
                'UNICO': '1',
                'RECURRENTE': '2'
            };
            const codPeriodicidad = periodicidadMap[periodicidad];
            const digPeriodicidad = '2143';

            // Obtener patrimonio seleccionado para codFide
            const patrimonioSeleccionado = patrimonios.find(p => p.value === selectedPatrimonio);
            const codFide = patrimonioSeleccionado?.codemp || '';

            // Obtener fideicomitente seleccionado
            const nomfideicomitente = nomFideicomitente || '';
            const codPer = parseInt(fideicomitente);

            // Obtener fecha actual
            const today = new Date();
            const fchEmision = today.toISOString().split('T')[0];

            // Construir el body
            const body = {
                actv: "0",
                btnguardar: false,
                codActv: "2147",
                codConv: 0,
                codConvReemp: 0,
                codDiaEmision: "0",
                codEstado: "2146",
                codFide: codFide,
                codFrecuencia: codFrecuencia,
                codMoneda: codMoneda,
                codPer: codPer,
                codPeriodicidad: codPeriodicidad,
                codTipCalc: codTipCalc,
                codTipComi: codTipComi,
                digDiaEmision: "2145",
                digFrecuencia: digFrecuencia,
                digImpuesto: digImpuesto,
                digMoneda: digMoneda,
                digPeriodicidad: digPeriodicidad,
                estado: "0",
                fchEmision: fchEmision,
                fileConvenio: null,
                filename: "",
                glosaAdic: "",
                importe: monto || "0",
                newFide: false,
                nomfideicomiso: "",
                nomfideicomitente: nomfideicomitente,
                obs: "",
                opcAprobar: false,
                opcDetener: false,
                opcRechazar: false,
                opcReemp: false,
                plazo: plazoPago,
                porc: porcentaje || "0.00",
                subTipFide: "0",
                subTipoActivo: false,
                tipCalc: tipCalc,
                tipComi: tipComi,
                tipFide: "0",
                tipImpuesto: tipImpuesto,
                uplConvenio: false,
                usrMod: "IVELASQUEZ",
                usrReg: "IVELASQUEZ"
            };

            console.log('📦 Body a enviar:', body);

            const data = await httpClient<BaseResponse<any>>("facturacion-st/apicorfid/convenio/new", {
                method: "post",
                body: body
            });
            
            console.log('✅ Respuesta del servidor:', data);

            alert('Convenio guardado exitosamente');
            handleCloseModalNuevoConvenio();
            // Recargar la lista de convenios
            handleBuscar();
        } catch (error) {
            console.error('❌ Error guardando convenio:', error);
            alert('Error al guardar el convenio. Por favor, intente nuevamente.');
        } finally {
            setLoadingGuardarConvenio(false);
        }
    };

    // Función para buscar clientes
    const handleBuscarClientes = async () => {
        setLoadingClientes(true);
        setHasSearchedClientes(true);
        setCurrentPageClientes(0);
        
        try {
            const filtros: ClientesFiltros = {
                estado: estadoCliente,
                numDoc: numDocCliente.trim()
            };
            
            const response = await getClientesByFiltro(filtros, 0, 10);
            
            if (response.status && response.data) {
                setClientes(response.data);
                setHasMoreClientes(response.hasMore || false);
            } else {
                setClientes([]);
                setHasMoreClientes(false);
            }
        } catch (error) {
            console.error('❌ Error al buscar clientes:', error);
            alert('Error al buscar clientes');
            setClientes([]);
            setHasMoreClientes(false);
        } finally {
            setLoadingClientes(false);
        }
    };

    // Función para aprobar pre-cliente
    const handleAprobarCliente = async (cliente: ClienteItem) => {
        setLoadingAprobar(true);
        try {
            console.log('📝 Aprobando pre-cliente:', cliente);

            // Mapear tipo de documento
            const tipDoc = (cliente.objTipDoc?.id?.digide || cliente.tipDoc || '1').toString();
            const tipDocCod = tipDoc.trim();

            // Determinar tipo de persona basado en tipo de documento
            // 1=DNI -> tipPer=1 (Natural), 6=RUC -> tipPer=2 (Jurídica), 3=CE -> tipPer=1 (Natural)
            let tipPer = '1'; // Por defecto Natural
            let tipCta = '0'; // Por defecto para Natural
            
            if (tipDocCod === '6') {
                tipPer = '2'; // Jurídica
                tipCta = '01'; // Para Jurídica
            }

            // Obtener datos del cliente (usando rawData para campos no definidos en la interfaz)
            const clienteData = cliente.rawData || cliente;
            const numDoc = (cliente.numDoc || '').trim();
            const apePat = (cliente.apePat || '').trim();
            const apeMat = (cliente.apeMat || '').trim();
            const nombre = (cliente.nombre || '').trim();
            const razon = (cliente.razon || '').trim();
            const dir = (clienteData.dir || '').trim();
            const correos = (cliente.correos || '').trim();
            const telCel = (cliente.telCel || '').trim();
            const ubigeo = (clienteData.ubigeo || clienteData.iddist || '').trim();
            const iddist = ubigeo;
            const iddpto = ubigeo.length >= 2 ? ubigeo.substring(0, 2) : '';
            const idprov = ubigeo.length >= 4 ? ubigeo.substring(0, 4) : '';
            const codPer = cliente.codPer || 0;

            // Construir el body
            const body = {
                apeMat: apeMat,
                apePat: apePat,
                btnguardar: false,
                codDoc: '1',
                codEstado: '2139',
                codPais: 'PE',
                codPaisNac: (clienteData.codPaisNac || 'PE').toString(),
                codPer: codPer,
                correos: correos,
                digDpto: '64', // SIEMPRE 64
                dir: dir,
                estado: '1', // Aprobado
                flagCliente: 1,
                flagUserWeb: 0,
                iddist: iddist,
                iddpto: iddpto,
                idprov: idprov,
                maxLength: tipDocCod === '6' ? 11 : 15,
                minLength: tipDocCod === '6' ? 11 : 15,
                nombre: nombre,
                numDoc: numDoc,
                obs: '',
                opcAprobar: true, // IMPORTANTE: true para aprobar
                razon: razon,
                ruc: tipDocCod === '6' ? numDoc : '',
                telCel: telCel,
                telFijo: '',
                tipCta: tipCta,
                tipDoc: tipDocCod,
                tipPer: tipPer,
                ubigeo: ubigeo,
                usrMod: 'IVELASQUEZ',
                usrReg: 'IVELASQUEZ'
            };

            console.log('📦 Body para aprobar:', body);

            const data = await httpClient<BaseResponse<any>>("facturacion-st/apicorfid/precli/aprobar", {
                method: "post",
                body: body
            });

            console.log('✅ Respuesta del servidor:', data);

            setShowModalAprobado(true);
            
            // Recargar la lista de clientes
            handleBuscarClientes();
        } catch (error) {
            console.error('❌ Error al aprobar pre-cliente:', error);
            alert('Error al aprobar el pre-cliente. Por favor, intente nuevamente.');
        } finally {
            setLoadingAprobar(false);
        }
    };

    // Función para eliminar pre-cliente
    const handleEliminarCliente = async (cliente: ClienteItem) => {
        // Confirmación antes de eliminar
        const confirmacion = window.confirm('¿Está seguro que desea eliminar este pre-cliente?');
        if (!confirmacion) {
            return;
        }

        setLoadingEliminar(true);
        setClienteEliminandoId(cliente.codPer);
        
        try {
            console.log('🗑️ Eliminando pre-cliente:', cliente);

            // Mapear tipo de documento
            const tipDoc = (cliente.objTipDoc?.id?.digide || cliente.tipDoc || '1').toString();
            const tipDocCod = tipDoc.trim();

            // Determinar tipo de persona basado en tipo de documento
            let tipPer = '1'; // Por defecto Natural
            let tipCta = '0'; // Por defecto para Natural
            
            if (tipDocCod === '6') {
                tipPer = '2'; // Jurídica
                tipCta = '01'; // Para Jurídica
            }

            // Obtener datos del cliente (usando rawData para campos no definidos en la interfaz)
            const clienteData = cliente.rawData || cliente;
            const numDoc = (cliente.numDoc || '').trim();
            const apePat = (cliente.apePat || '').trim();
            const apeMat = (cliente.apeMat || '').trim();
            const nombre = (cliente.nombre || '').trim();
            const razon = (cliente.razon || '').trim();
            const dir = (clienteData.dir || '').trim();
            const correos = (cliente.correos || '').trim();
            const telCel = (cliente.telCel || '').trim();
            const ubigeo = (clienteData.ubigeo || clienteData.iddist || '').trim();
            const codPer = cliente.codPer || 0;
            
            // Calcular códigos de departamento y provincia
            const codDpto = ubigeo.length >= 2 ? ubigeo.substring(0, 2) + '0000' : '';
            const codProv = ubigeo.length >= 4 ? ubigeo.substring(0, 4) + '00' : '';
            
            // Obtener fecha actual en formato YYYY-MM-DD
            const fechaHoy = new Date().toISOString().split('T')[0];

            // Construir el body para eliminar
            const body = {
                apeMat: apeMat,
                apePat: apePat,
                codDoc: '1',
                codDpto: codDpto,
                codEst: null,
                codEstado: '2139',
                codPais: 'PE',
                codPaisNac: (clienteData.codPaisNac || 'PE').toString(),
                codPer: codPer,
                codProv: codProv,
                correos: correos,
                digDpto: '64',
                dir: dir,
                estado: '3', // IMPORTANTE: 3 para eliminar
                fchMod: fechaHoy,
                fchReg: clienteData.fchReg || fechaHoy,
                flagCliente: 1,
                flagUserWeb: 0,
                nombre: nombre,
                numDoc: numDoc,
                objCliente: null,
                obs: null,
                password: clienteData.password || '',
                razon: razon,
                ruc: tipDocCod === '6' ? numDoc : '',
                telCel: telCel,
                telFijo: '',
                tipCta: tipCta,
                tipDoc: tipDocCod,
                tipPer: tipPer,
                ubigeo: ubigeo,
                usrMod: 'IVELASQUEZ',
                usrReg: clienteData.usrReg || 'IVELASQUEZ'
            };

            console.log('📦 Body para eliminar:', body);

            const data = await httpClient<BaseResponse<any>>("facturacion-st/apicorfid/precli/delete", {
                method: "post",
                body: body
            });

            console.log('✅ Respuesta del servidor:', data);

            setShowModalEliminado(true);
            
            // Recargar la lista de clientes
            handleBuscarClientes();
        } catch (error) {
            console.error('❌ Error al eliminar pre-cliente:', error);
            alert('Error al eliminar el pre-cliente. Por favor, intente nuevamente.');
        } finally {
            setLoadingEliminar(false);
            setClienteEliminandoId(null);
        }
    };

    // Función para abrir modal de edición con datos precargados
    const handleEditarCliente = (cliente: ClienteItem) => {
        console.log('✏️ Editando pre-cliente:', cliente);
        console.log('objTipDoc:', cliente.objTipDoc);
        console.log('tipDoc directo:', cliente.tipDoc);
        
        // Obtener datos del cliente
        const clienteData = cliente.rawData || cliente;
        
        // Determinar el tipo de documento correctamente - PRIORIZAR tipDoc directo
        let tipDoc = '1'; // Por defecto DNI
        
        // Intentar obtener desde diferentes fuentes (priorizando el valor directo)
        if (cliente.tipDoc) {
            tipDoc = cliente.tipDoc.toString().trim();
        } else if (clienteData.tipDoc) {
            tipDoc = clienteData.tipDoc.toString().trim();
        } else if (cliente.objTipDoc?.id?.digide) {
            tipDoc = cliente.objTipDoc.id.digide.toString().trim();
        } else if ((cliente.objTipDoc as any)?.digide) {
            tipDoc = (cliente.objTipDoc as any).digide.toString().trim();
        }
        
        console.log('Tipo documento detectado:', tipDoc);
        
        // Establecer modo edición
        setModoEdicion(true);
        setModoVisualizacion(false);
        setClienteEditando(cliente);
        
        // Precargar datos en el formulario
        setTipoDocumento(tipDoc);
        setNroDocumento(cliente.numDoc || '');
        setApellidoPaterno(cliente.apePat || '');
        setApellidoMaterno(cliente.apeMat || '');
        setNombres(cliente.nombre || '');
        setRazonSocial(cliente.razon || '');
        setDireccion(clienteData.dir || '');
        setEmail(cliente.correos || '');
        setTelefono(cliente.telCel || cliente.telFijo || '');
        
        // Configurar país de nacimiento
        const codPaisNac = clienteData.codPaisNac || 'PE';
        setPaisNacimiento(codPaisNac);
        
        // Si es CE (3), cargar país de residencia y ubigeo
        if (tipDoc === '3') {
            const codPaisRes = clienteData.codPais || 'PE';
            setPaisResidencia(codPaisRes);
            
            // Buscar nombres de países después de que se carguen
            setTimeout(() => {
                // Buscar nombre del país de nacimiento
                const paisNac = paises.find(p => p.codPais === codPaisNac);
                if (paisNac) {
                    setSearchPaisText(paisNac.nombre || paisNac.nomPais || '');
                }
                
                // Buscar nombre del país de residencia
                const paisRes = paises.find(p => p.codPais === codPaisRes);
                if (paisRes) {
                    setSearchPaisResidenciaText(paisRes.nombre || paisRes.nomPais || '');
                }
            }, 500);
            
            // Si el ubigeo existe, extraer departamento, provincia y distrito
            const ubigeo = clienteData.ubigeo || clienteData.iddist || '';
            if (ubigeo && ubigeo.length >= 6) {
                // Activar flag para prevenir reseteo automático
                setCargandoUbigeo(true);
                
                setSelectedDepartamento(ubigeo.substring(0, 2));
                setSelectedProvincia(ubigeo.substring(0, 4));
                setSelectedDistrito(ubigeo);
                
                // Desactivar flag después de que se carguen los datos
                setTimeout(() => {
                    setCargandoUbigeo(false);
                }, 2000);
            }
        } else {
            // Para DNI y RUC también buscar el nombre del país de nacimiento
            setTimeout(() => {
                const paisNac = paises.find(p => p.codPais === codPaisNac);
                if (paisNac) {
                    setSearchPaisText(paisNac.nombre || paisNac.nomPais || '');
                }
            }, 500);
        }
        
        // Resetear estados de loading
        setLoadingGuardar(false);
        setLoadingAprobar(false);
        
        // Abrir modal
        setShowModalRegistrarCliente(true);
    };

    // Función para abrir modal en modo visualización (solo lectura)
    const handleVisualizarCliente = (cliente: ClienteItem) => {
        console.log('👁️ Visualizando pre-cliente:', cliente);
        console.log('objTipDoc:', cliente.objTipDoc);
        console.log('tipDoc directo:', cliente.tipDoc);
        
        // Obtener datos del cliente
        const clienteData = cliente.rawData || cliente;
        
        // Determinar el tipo de documento correctamente - PRIORIZAR tipDoc directo
        let tipDoc = '1'; // Por defecto DNI
        
        // Intentar obtener desde diferentes fuentes (priorizando el valor directo)
        if (cliente.tipDoc) {
            tipDoc = cliente.tipDoc.toString().trim();
        } else if (clienteData.tipDoc) {
            tipDoc = clienteData.tipDoc.toString().trim();
        } else if (cliente.objTipDoc?.id?.digide) {
            tipDoc = cliente.objTipDoc.id.digide.toString().trim();
        } else if ((cliente.objTipDoc as any)?.digide) {
            tipDoc = (cliente.objTipDoc as any).digide.toString().trim();
        }
        
        console.log('Tipo documento detectado:', tipDoc);
        
        // Establecer modo visualización
        setModoVisualizacion(true);
        setModoEdicion(false);
        setClienteEditando(cliente);
        
        // Precargar datos en el formulario
        setTipoDocumento(tipDoc);
        setNroDocumento(cliente.numDoc || '');
        setApellidoPaterno(cliente.apePat || '');
        setApellidoMaterno(cliente.apeMat || '');
        setNombres(cliente.nombre || '');
        setRazonSocial(cliente.razon || '');
        setDireccion(clienteData.dir || '');
        setEmail(cliente.correos || '');
        setTelefono(cliente.telCel || cliente.telFijo || '');
        
        // Configurar país de nacimiento
        const codPaisNac = clienteData.codPaisNac || 'PE';
        setPaisNacimiento(codPaisNac);
        
        // Si es CE y tiene país de residencia y ubigeo, cargar esos datos también
        if (tipDoc === '3') {
            const codPaisRes = clienteData.codPais || 'PE';
            setPaisResidencia(codPaisRes);
            
            // Buscar nombres de países después de que se carguen
            setTimeout(() => {
                // Buscar nombre del país de nacimiento
                const paisNac = paises.find(p => p.codPais === codPaisNac);
                if (paisNac) {
                    setSearchPaisText(paisNac.nombre || paisNac.nomPais || '');
                }
                
                // Buscar nombre del país de residencia
                const paisRes = paises.find(p => p.codPais === codPaisRes);
                if (paisRes) {
                    setSearchPaisResidenciaText(paisRes.nombre || paisRes.nomPais || '');
                }
            }, 500);
            
            // Si el ubigeo existe, extraer departamento, provincia y distrito
            const ubigeo = clienteData.ubigeo || clienteData.iddist || '';
            if (ubigeo) {
                // Activar flag para prevenir reseteo automático
                setCargandoUbigeo(true);
                
                setSelectedDepartamento(ubigeo.substring(0, 2));
                setSelectedProvincia(ubigeo.substring(0, 4));
                setSelectedDistrito(ubigeo);
                
                // Desactivar flag después de que se carguen los datos
                setTimeout(() => {
                    setCargandoUbigeo(false);
                }, 2000);
            }
        } else {
            // Para DNI y RUC también buscar el nombre del país de nacimiento
            setTimeout(() => {
                const paisNac = paises.find(p => p.codPais === codPaisNac);
                if (paisNac) {
                    setSearchPaisText(paisNac.nombre || paisNac.nomPais || '');
                }
            }, 500);
        }
        
        // Resetear estados de loading
        setLoadingGuardar(false);
        setLoadingAprobar(false);
        
        // Abrir modal
        setShowModalRegistrarCliente(true);
    };

    // Función para limpiar el formulario y cerrar modal
    const handleCerrarModalCliente = () => {
        setShowModalRegistrarCliente(false);
        setModoEdicion(false);
        setModoVisualizacion(false);
        setClienteEditando(null);
        setTipoDocumento('');
        setNroDocumento('');
        setApellidoPaterno('');
        setApellidoMaterno('');
        setNombres('');
        setRazonSocial('');
        setDireccion('');
        setEmail('');
        setTelefono('');
        setPaisNacimiento('');
        setSearchPaisText('');
        setPaisResidencia('');
        setSearchPaisResidenciaText('');
        setSelectedDepartamento('');
        setSelectedProvincia('');
        setSelectedDistrito('');
        setDepartamentos([]);
        setProvincias([]);
        setDistritos([]);
        setErrorEmail('');
        setErrorDocumento('');
        // Resetear estados de loading
        setLoadingGuardar(false);
        setLoadingAprobar(false);
    };

    return (
        <div className='w-full space-y-6 p-6'>
            {/* Contenido de Convenios */}
            {activeView === 'convenios' && (
                <>
            {/* Filtros de búsqueda */}
            <div className='bg-white rounded-lg shadow p-6 space-y-4'>
                {/* Fila única - Estado y Patrimonio */}
                <div className='grid grid-cols-5 gap-4'>
                    {/* Selector de Estado - 20% */}
                    <div className='col-span-1'>
                        <label className='block text-sm font-medium text-gray-700 mb-1'>Estado</label>
                        <select
                            className='w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
                            value={selectedEstado}
                            onChange={(e) => setSelectedEstado(e.target.value)}
                        >
                            {ESTADOS_CONVENIOS.map((estado) => (
                                <option key={estado.value} value={estado.value}>
                                    {estado.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Selector de Patrimonio - 80% */}
                    <div className='col-span-4 relative patrimonio-search'>
                        <label className='block text-sm font-medium text-gray-700 mb-1'>
                            <span className='text-red-500'>*</span> Requerido
                        </label>
                        <input
                            type='text'
                            placeholder='Seleccione patrimonio...'
                            className='w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
                            value={searchTerm}
                            onChange={(e) => {
                                setSearchTerm(e.target.value);
                                setShowDropdown(true);
                                if (e.target.value === '') {
                                    setSelectedPatrimonio('');
                                }
                            }}
                            onFocus={() => setShowDropdown(true)}
                            disabled={loading}
                        />
                        {showDropdown && !loading && (
                            <div className='absolute z-10 w-full bg-white border border-gray-300 rounded-md mt-1 max-h-60 overflow-y-auto shadow-lg'>
                                {filteredPatrimonios.length > 0 ? (
                                    filteredPatrimonios.map((patrimonio, index) => (
                                        <div
                                            key={index}
                                            className='p-2 hover:bg-blue-50 cursor-pointer border-b border-gray-100 last:border-b-0'
                                            onClick={() => handleSelectPatrimonio(patrimonio)}
                                        >
                                            {patrimonio.label}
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
                            <div className='absolute right-2 top-8'>
                                <div className='animate-spin h-4 w-4 border-2 border-blue-500 border-t-transparent rounded-full'></div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Botones de acción */}
                <div className='flex justify-end space-x-3'>
                    <button
                        className='bg-gray-500 text-white px-6 py-2 rounded-md hover:bg-gray-600 transition-colors'
                        onClick={handleLimpiar}
                    >
                        Limpiar
                    </button>
                    <button
                        className='bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-600 transition-colors flex items-center space-x-2'
                        onClick={handleBuscar}
                    >
                        <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z' />
                        </svg>
                        <span>BUSCAR</span>
                    </button>
                </div>
            </div>

            {/* Tabla de resultados */}
            {hasSearched && (
                <div className='bg-white rounded-lg shadow overflow-hidden'>
                    <div className='px-6 py-4 border-b border-gray-200 bg-[#14205B] text-white flex items-center'>
                        <button
                            className='text-white hover:bg-blue-700 p-2 rounded mr-2'
                            onClick={handleNuevoConvenio}
                            title='Nuevo Convenio'
                        >
                            <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 6v6m0 0v6m0-6h6m-6 0H6' />
                            </svg>
                        </button>
                        <h3 className='text-lg font-semibold'>
                            Convenios Encontrados: {convenios.length}
                        </h3>
                    </div>

                    {loadingConvenios ? (
                        <div className='flex justify-center items-center p-8'>
                            <div className='animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full'></div>
                        </div>
                    ) : convenios.length > 0 ? (
                        <div className='overflow-x-auto'>
                            <table className='w-full'>
                                <thead className='bg-[#14205B]'>
                                    <tr>
                                        <th className='px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider'>
                                            Fideicomitente
                                        </th>
                                        <th className='px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider'>
                                            Tipo Comisión
                                        </th>
                                        <th className='px-6 py-3 text-right text-xs font-medium text-white uppercase tracking-wider'>
                                            Monto
                                        </th>
                                        <th className='px-6 py-3 text-center text-xs font-medium text-white uppercase tracking-wider'>
                                            Estado
                                        </th>
                                        <th className='px-6 py-3 text-center text-xs font-medium text-white uppercase tracking-wider'>
                                            Acciones
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className='bg-white divide-y divide-gray-200'>
                                    {convenios.map((convenio, index) => (
                                        <tr key={convenio.id || index} className='hover:bg-gray-50'>
                                            <td className='px-6 py-4 text-sm text-gray-900'>
                                                <div className='whitespace-pre-line'>{convenio.fideicomitente}</div>
                                            </td>
                                            <td className='px-6 py-4 text-sm text-gray-900'>
                                                {convenio.tipoComi}
                                            </td>
                                            <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right font-medium'>
                                                {convenio.monto}
                                            </td>
                                            <td className='px-6 py-4 whitespace-nowrap text-center'>
                                                <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${convenio.estado === 'APROBADO'
                                                    ? 'bg-green-100 text-green-800'
                                                    : convenio.estado === 'POR APROBAR' || convenio.estado === 'POR_APROBAR'
                                                        ? 'bg-yellow-100 text-yellow-800'
                                                        : convenio.estado === 'RECHAZADO'
                                                            ? 'bg-red-100 text-white-800'
                                                            : convenio.estado === 'REEMPLAZADO'
                                                                ? 'bg-blue-100 text-blue-800'
                                                                : 'bg-gray-100 text-gray-800'
                                                    }`}>
                                                    {convenio.estado}
                                                </span>
                                            </td>
                                            <td className='px-6 py-4 whitespace-nowrap text-center'>
                                                <div className='flex items-center justify-center space-x-2'>
                                                    {/* Botones según estado */}
                                                    {(() => {
                                                        const estadoBase = convenio.estado.split('/')[0].trim();
                                                        const activo = convenio.estado.includes('/') ? convenio.estado.split('/')[1].trim() : '';
                                                        const esComisionAdministracion = convenio.tipoComi.toUpperCase().includes('ADMINISTRACION');
                                                        
                                                        // Obtener código de periodicidad desde rawData
                                                        const codPeriodicidadRaw = convenio.rawData?.codPeriodicidad || 
                                                            convenio.rawData?.objPeriodicidad?.codPeriodicidad || 
                                                            '';
                                                        
                                                        const codPeriodicidad = codPeriodicidadRaw.toString().trim();
                                                        const esPeriodicidadRecurrente = codPeriodicidad === '2';
                                                        const puedeIniciar = esComisionAdministracion && esPeriodicidadRecurrente;

                                                        // Recién registrado - Mostrar Aprobar y Rechazar
                                                        if (estadoBase === 'POR APROBAR') {
                                                            return (
                                                                <>
                                                                    <button
                                                                        className={`p-1 transition-colors ${
                                                                            loadingAprobarConvenio && convenioAprobandoId === convenio.id
                                                                                ? 'text-green-400 cursor-not-allowed'
                                                                                : 'text-green-600 hover:text-green-800'
                                                                        }`}
                                                                        title='Aprobar'
                                                                        onClick={() => handleAprobarConvenio(convenio)}
                                                                        disabled={loadingAprobarConvenio && convenioAprobandoId === convenio.id}
                                                                    >
                                                                        {loadingAprobarConvenio && convenioAprobandoId === convenio.id ? (
                                                                            <svg className="animate-spin w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                                            </svg>
                                                                        ) : (
                                                                            <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 20 20'>
                                                                                <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
                                                                            </svg>
                                                                        )}
                                                                    </button>
                                                                    <button
                                                                        className={`p-1 transition-colors ${
                                                                            loadingRechazarConvenio && convenioRechazandoId === convenio.id
                                                                                ? 'text-red-400 cursor-not-allowed'
                                                                                : 'text-red-600 hover:text-red-800'
                                                                        }`}
                                                                        title='Rechazar'
                                                                        onClick={() => handleRechazarConvenio(convenio)}
                                                                        disabled={loadingRechazarConvenio && convenioRechazandoId === convenio.id}
                                                                    >
                                                                        {loadingRechazarConvenio && convenioRechazandoId === convenio.id ? (
                                                                            <svg className="animate-spin w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                                            </svg>
                                                                        ) : (
                                                                                <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 20 20'>
                                                                                <path fillRule='evenodd' d='M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z' clipRule='evenodd' />
                                                                            </svg>
                                                                        )}
                                                                    </button>
                                                                </>
                                                            );
                                                        }

                                                        // Aprobado pero no iniciado - Mostrar Ojo e Iniciar
                                                        if (estadoBase === 'APROBADO' && !activo) {
                                                            return (
                                                                <>
                                                                    <button
                                                                        className='text-gray-700 hover:text-blue-600 p-1'
                                                                        title='Ver Comprobantes'
                                                                        onClick={() => handleVerComprobantes(convenio.id || '')}
                                                                    >
                                                                        <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 20 20'>
                                                                            <path d='M10 12a2 2 0 100-4 2 2 0 000 4z' />
                                                                            <path fillRule='evenodd' d='M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z' clipRule='evenodd' />
                                                                        </svg>
                                                                    </button>
                                                                    {puedeIniciar && (
                                                                        <button
                                                                            className='text-blue-600 hover:text-blue-800 p-1'
                                                                            title='Iniciar'
                                                                            onClick={() => handleIniciarConvenio(convenio)}
                                                                        >
                                                                            <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 20 20'>
                                                                                <path fillRule='evenodd' d='M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z' clipRule='evenodd' />
                                                                            </svg>
                                                                        </button>
                                                                    )}
                                                                </>
                                                            );
                                                        }

                                                        // Aprobado e Iniciado (ACTIVO o INICIADO) - Mostrar Ojo y Detener
                                                        if (estadoBase === 'APROBADO' && activo && (activo.toUpperCase() === 'ACTIVO' || activo.toUpperCase() === 'INICIADO')) {
                                                            return (
                                                                <>
                                                                    <button
                                                                        className='text-gray-700 hover:text-blue-600 p-1'
                                                                        title='Ver Comprobantes'
                                                                        onClick={() => handleVerComprobantes(convenio.id || '')}
                                                                    >
                                                                        <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 20 20'>
                                                                            <path d='M10 12a2 2 0 100-4 2 2 0 000 4z' />
                                                                            <path fillRule='evenodd' d='M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z' clipRule='evenodd' />
                                                                        </svg>
                                                                    </button>
                                                                    {esComisionAdministracion && (
                                                                        <button
                                                                            className={`p-1 transition-colors ${
                                                                                loadingDetener && convenioDeteniendoId === convenio.id
                                                                                    ? 'text-orange-400 cursor-not-allowed'
                                                                                    : 'text-orange-600 hover:text-orange-800'
                                                                            }`}
                                                                            title='Detener'
                                                                            onClick={() => handleDetenerConvenio(convenio)}
                                                                            disabled={loadingDetener && convenioDeteniendoId === convenio.id}
                                                                        >
                                                                            {loadingDetener && convenioDeteniendoId === convenio.id ? (
                                                                                <svg className="animate-spin w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                                                </svg>
                                                                            ) : (
                                                                                    <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 20 20'>
                                                                                    <path fillRule='evenodd' d='M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 001 1h4a1 1 0 001-1V8a1 1 0 00-1-1H8z' clipRule='evenodd' />
                                                                                </svg>
                                                                            )}
                                                                        </button>
                                                                    )}
                                                                </>
                                                            );
                                                        }

                                                        // Aprobado y Detenido - Mostrar solo Ojo
                                                        if (estadoBase === 'APROBADO' && activo && activo.toUpperCase() === 'DETENIDO') {
                                                            return (
                                                                <button
                                                                    className='text-gray-700 hover:text-blue-600 p-1'
                                                                    title='Ver Comprobantes'
                                                                    onClick={() => handleVerComprobantes(convenio.id || '')}
                                                                >
                                                                    <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 20 20'>
                                                                        <path d='M10 12a2 2 0 100-4 2 2 0 000 4z' />
                                                                        <path fillRule='evenodd' d='M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z' clipRule='evenodd' />
                                                                    </svg>
                                                                </button>
                                                            );
                                                        }

                                                        return null;
                                                    })()}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            
                            {/* Elemento centinela para scroll infinito */}
                            <div ref={observerTarget} className='h-4'></div>
                            
                            {/* Indicador de carga */}
                            {loadingMore && (
                                <div className='flex justify-center py-6'>
                                    <div className='flex items-center gap-2 text-blue-600'>
                                        <svg className='animate-spin h-6 w-6' xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24'>
                                            <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4'></circle>
                                            <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'></path>
                                        </svg>
                                        <span className='text-sm font-medium'>Cargando más convenios...</span>
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className='p-8 text-center text-gray-500'>
                            <svg className='mx-auto h-12 w-12 text-gray-400' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' />
                            </svg>
                            <p className='mt-2'>No se encontraron convenios con los filtros aplicados</p>
                        </div>
                    )}
                </div>
            )}

            {/* Modal de Iniciar Convenio */}
            {
                showModalIniciar && convenioIniciar && (
                    <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50' onClick={() => !loadingIniciar && setShowModalIniciar(false)}>
                        <div className='bg-white rounded-lg shadow-xl w-full max-w-[500px] max-h-[90vh] overflow-hidden' onClick={e => e.stopPropagation()}>
                            <div className='bg-[#14205B] text-white px-6 py-4 flex justify-between items-center'>
                                <h3 className='text-xl font-semibold'>Iniciar Convenio</h3>
                                <button onClick={() => setShowModalIniciar(false)} className='text-white hover:text-gray-300 text-2xl font-bold disabled:opacity-50 disabled:cursor-not-allowed' disabled={loadingIniciar}>×</button>
                            </div>
                            <form className='p-6 space-y-4' onSubmit={handleConfirmarIniciar}>
                                <div>
                                    <label className='block text-sm font-medium text-gray-700 mb-1'>Tipo de Comisión</label>
                                    <input type='text' className='w-full border border-gray-300 rounded-md px-3 py-2 bg-gray-100' value={convenioIniciar?.tipoComi || ''} readOnly />
                                </div>
                                <div>
                                    <label className='block text-sm font-medium text-gray-700 mb-1'>Periodicidad</label>
                                    <input type='text' className='w-full border border-gray-300 rounded-md px-3 py-2 bg-gray-100' value={convenioIniciar?.rawData?.objPeriodicidad?.descor || ''} readOnly />
                                </div>
                                <div>
                                    <label className='block text-sm font-medium text-gray-700 mb-1'>Frecuencia</label>
                                    <input type='text' className='w-full border border-gray-300 rounded-md px-3 py-2 bg-gray-100' value={convenioIniciar?.rawData?.objFrecuencia?.descor || ''} readOnly />
                                </div>
                                <div>
                                    <label className='block text-sm font-medium text-gray-700 mb-1'>Importe</label>
                                    <input type='text' className='w-full border border-gray-300 rounded-md px-3 py-2 bg-gray-100' value={convenioIniciar?.monto || ''} readOnly />
                                </div>
                                <div>
                                    <label className='block text-sm font-medium text-gray-700 mb-1'>Fecha de minuta</label>
                                    <input 
                                        type='date' 
                                        className='w-full border border-gray-300 rounded-md px-3 py-2' 
                                        value={fechaMinuta} 
                                        onChange={e => setFechaMinuta(e.target.value)} 
                                        min={(() => {
                                            const hoy = new Date();
                                            const primerDiaMes = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
                                            return primerDiaMes.toISOString().split('T')[0];
                                        })()}
                                        max={new Date().toISOString().split('T')[0]}
                                        required 
                                    />
                                </div>
                                <div className='flex justify-end space-x-3 pt-2'>
                                    <button type='button' onClick={() => setShowModalIniciar(false)} className='bg-gray-500 text-white px-6 py-2 rounded-md hover:bg-gray-600 transition-colors' disabled={loadingIniciar}>Cerrar</button>
                                    <button type='submit' className='bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-600 transition-colors disabled:bg-blue-300 disabled:cursor-not-allowed flex items-center justify-center gap-2' disabled={loadingIniciar}>
                                        {loadingIniciar && (
                                            <svg className='animate-spin h-5 w-5 text-white' xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24'>
                                                <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4'></circle>
                                                <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'></path>
                                            </svg>
                                        )}
                                        {loadingIniciar ? 'Iniciando...' : 'Iniciar'}
                                    </button>
                                </div>
                            </form>
                            
                            {/* Overlay de loading en centro del modal */}
                            {loadingIniciar && (
                                <div className='absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 rounded-lg'>
                                    <div className='bg-white rounded-lg p-8 flex flex-col items-center space-y-4 shadow-2xl'>
                                        <svg className="animate-spin h-12 w-12 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        <p className='text-lg font-semibold text-gray-700'>Iniciando convenio...</p>
                                        <p className='text-sm text-gray-500'>Por favor espere</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                )
            }

            {/* Modal de Comprobantes */}
            {showModalComprobantes && (
                <div
                    className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'
                    style={{ paddingLeft: '80px' }}
                    onClick={handleCloseModal}
                >
                    <div className='bg-white rounded-lg shadow-xl w-full max-w-[1400px] max-h-[90vh] overflow-hidden' onClick={(e) => e.stopPropagation()}>
                        {/* Header del modal */}
                        <div className='bg-[#14205B] text-white px-6 py-4 flex justify-between items-center'>
                            <h3 className='text-xl font-semibold'>Comprobantes del Convenio #{selectedConvenioId}</h3>
                            <button
                                onClick={handleCloseModal}
                                className='text-white hover:text-gray-300 text-2xl font-bold'
                            >
                                ×
                            </button>
                        </div>

                        {/* Contenido del modal */}
                        <div className='p-6 overflow-y-auto max-h-[calc(90vh-120px)]'>
                            {loadingComprobantes ? (
                                <div className='flex justify-center items-center p-8'>
                                    <div className='animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full'></div>
                                </div>
                            ) : comprobantes.length > 0 ? (
                                <div className='overflow-x-auto'>
                                    <table className='w-full'>
                                        <thead className='bg-[#14205B]'>
                                            <tr>
                                                <th className='px-4 py-3 text-left text-xs font-medium text-white uppercase tracking-wider'>Fecha</th>
                                                <th className='px-4 py-3 text-left text-xs font-medium text-white uppercase tracking-wider'>Tipo Doc</th>
                                                <th className='px-4 py-3 text-left text-xs font-medium text-white uppercase tracking-wider'>Nro Factura</th>
                                                <th className='px-4 py-3 text-left text-xs font-medium text-white uppercase tracking-wider'>Concepto</th>
                                                <th className='px-4 py-3 text-right text-xs font-medium text-white uppercase tracking-wider'>Monto</th>
                                                <th className='px-4 py-3 text-center text-xs font-medium text-white uppercase tracking-wider'>Estado</th>
                                                <th className='px-4 py-3 text-center text-xs font-medium text-white uppercase tracking-wider'>Acciones</th>
                                            </tr>
                                        </thead>
                                        <tbody className='bg-white divide-y divide-gray-200'>
                                            {comprobantes.map((comprobante, index) => (
                                                <tr key={index} className='hover:bg-gray-50'>
                                                    <td className='px-4 py-3 whitespace-nowrap text-sm text-gray-900'>{comprobante.fecha}</td>
                                                    <td className='px-4 py-3 whitespace-nowrap text-sm text-gray-900'>{comprobante.tipoDoc}</td>
                                                    <td className='px-4 py-3 whitespace-nowrap text-sm text-gray-900'>{comprobante.nroFactura}</td>
                                                    <td className='px-4 py-3 text-sm text-gray-900'>
                                                        <div className='max-w-md truncate' title={comprobante.concepto}>{comprobante.concepto}</div>
                                                    </td>
                                                    <td className='px-4 py-3 whitespace-nowrap text-sm text-gray-900 text-right font-medium'>{comprobante.monto}</td>
                                                    <td className='px-4 py-3 whitespace-nowrap text-center'>
                                                        <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${comprobante.estado === 'APROBADO' || comprobante.estado === 'EMITIDO'
                                                            ? 'bg-green-100 text-green-800'
                                                            : comprobante.estado === 'PENDIENTE'
                                                                ? 'bg-yellow-100 text-yellow-800'
                                                                : comprobante.estado === 'ANULADO' || comprobante.estado === 'RECHAZADO'
                                                                    ? 'bg-red-100 text-red-800'
                                                                    : 'bg-gray-100 text-gray-800'
                                                            }`}>
                                                            {comprobante.estado}
                                                        </span>
                                                    </td>
                                                    <td className='px-4 py-3 whitespace-nowrap text-center'>
                                                        <button className='text-blue-600 hover:text-blue-800 p-1' title='Descargar'>
                                                            <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 20 20'>
                                                                <path fillRule='evenodd' d='M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z' clipRule='evenodd' />
                                                            </svg>
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <div className='p-8 text-center text-gray-500'>
                                    <svg className='mx-auto h-12 w-12 text-gray-400' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' />
                                    </svg>
                                    <p className='mt-2'>No se encontraron comprobantes para este convenio</p>
                                </div>
                            )}
                        </div>

                        {/* Footer del modal */}
                        <div className='bg-gray-50 px-6 py-4 flex justify-end'>
                            <button
                                onClick={handleCloseModal}
                                className='bg-gray-500 text-white px-6 py-2 rounded-md hover:bg-gray-600 transition-colors'
                            >
                                Cerrar
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal de Nuevo Convenio */}
            {showModalNuevoConvenio && (
                <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 pl-20 pr-4 py-4 sm:p-6 lg:p-8' onClick={handleCloseModalNuevoConvenio}>
                    <div className='bg-white rounded-lg shadow-xl w-full max-w-[800px] max-h-[90vh] overflow-hidden' onClick={(e) => e.stopPropagation()}>
                        {/* Header del modal */}
                        <div className='bg-[#14205B] text-white px-6 py-4 flex justify-between items-center'>
                            <h3 className='text-xl font-semibold'>Registrar Nuevo Convenio</h3>
                            <button
                                onClick={handleCloseModalNuevoConvenio}
                                className='text-white hover:text-gray-300 text-2xl font-bold'
                            >
                                ×
                            </button>
                        </div>

                        {/* Contenido del modal */}
                        <div className='p-6 overflow-y-auto max-h-[calc(90vh-180px)] space-y-4'>
                            {/* Tipo de Comisión */}
                            <div>
                                <label className='block text-sm font-medium text-gray-700 mb-1'>
                                    <span className='text-red-500'>*</span> Tipo de Comisión
                                </label>
                                <select
                                    className='w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
                                    value={tipoComision}
                                    onChange={(e) => setTipoComision(e.target.value)}
                                >
                                    <option value=''>-- Seleccione --</option>
                                    <option value='COM_ESTRUCTURACION'>COM. ESTRUCTURACION</option>
                                    <option value='SERVICIOS_ADMINISTRATIVOS'>SERVICIOS ADMINISTRATIVOS</option>
                                    <option value='COM_ADMINISTRACION'>COM. ADMINISTRACION</option>
                                    <option value='COM_EJECUCION'>COM. EJECUCION</option>
                                    <option value='INT_MORATORIO'>INT. MORATORIO</option>
                                    <option value='COM_POR_ADENDAS'>COM. POR ADENDAS</option>
                                    <option value='COM_DEFENSA_PATRIMONIO'>COM. DEFENSA PATRIMONIO</option>
                                    <option value='COM_MODIFICACION_INTEGRAL'>COM. MODIFICACION INTEGRAL</option>
                                    <option value='COM_DE_TERMINACION'>COM. DE TERMINACION</option>
                                </select>
                            </div>

                            {/* Fideicomitente con Autocompletado */}
                            <div className='relative'>
                                <label className='block text-sm font-medium text-gray-700 mb-1'>
                                    <span className='text-red-500'>*</span> Seleccione Fideicomitente
                                </label>
                                <div className='relative'>
                                    <input
                                        type='text'
                                        placeholder='Buscar por RUC, nombre o razón social...'
                                        className='w-full border border-gray-300 rounded-md px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500'
                                        value={searchFideicomitenteText}
                                        onChange={(e) => {
                                            setSearchFideicomitenteText(e.target.value);
                                            setFideicomitente('');
                                            setNomFideicomitente('');
                                        }}
                                        onFocus={() => {
                                            if (sugerenciasFideicomitente.length > 0) {
                                                setShowFideicomitentesDropdown(true);
                                            }
                                        }}
                                    />
                                    {loadingSugerenciasFideicomitente && (
                                        <div className='absolute right-3 top-1/2 -translate-y-1/2'>
                                            <svg className='animate-spin h-5 w-5 text-blue-500' xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24'>
                                                <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4'></circle>
                                                <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'></path>
                                            </svg>
                                        </div>
                                    )}
                                    {searchFideicomitenteText && !loadingSugerenciasFideicomitente && (
                                        <button
                                            onClick={() => {
                                                setSearchFideicomitenteText('');
                                                setFideicomitente('');
                                                setNomFideicomitente('');
                                                setSugerenciasFideicomitente([]);
                                                setShowFideicomitentesDropdown(false);
                                            }}
                                            className='absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600'
                                            title='Limpiar'
                                        >
                                            <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
                                            </svg>
                                        </button>
                                    )}
                                </div>
                                {showFideicomitentesDropdown && sugerenciasFideicomitente.length > 0 && (
                                    <div className='absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto'>
                                        {sugerenciasFideicomitente.map((persona) => (
                                            <div
                                                key={persona.codPersona}
                                                className='px-3 py-2 hover:bg-blue-50 cursor-pointer border-b border-gray-100 last:border-b-0'
                                                onClick={() => {
                                                    const nombreFormateado = formatearNombrePersona(persona);
                                                    setSearchFideicomitenteText(nombreFormateado);
                                                    setFideicomitente(persona.codPersona.toString());
                                                    // Si razonSocial está vacío, usar concatenación de nombres
                                                    const nombreFideicomitente = (persona.razonSocial && persona.razonSocial.trim() !== '') 
                                                        ? persona.razonSocial 
                                                        : `${persona.nombres || ''} ${persona.apellidoPaterno || ''} ${persona.apellidoMaterno || ''}`.trim();
                                                    setNomFideicomitente(nombreFideicomitente);
                                                    setSugerenciasFideicomitente([]);
                                                    setShowFideicomitentesDropdown(false);
                                                }}
                                            >
                                                <div className='text-sm font-medium text-gray-900'>
                                                    {formatearNombrePersona(persona)}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                                {showFideicomitentesDropdown && sugerenciasFideicomitente.length === 0 && !loadingSugerenciasFideicomitente && searchFideicomitenteText.trim().length >= 2 && fideicomitente === '' && (
                                    <div className='absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg'>
                                        <div className='px-3 py-2 text-sm text-gray-500'>
                                            No se encontraron resultados
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Moneda */}
                            <div>
                                <label className='block text-sm font-medium text-gray-700 mb-1'>
                                    <span className='text-red-500'>*</span> Moneda
                                </label>
                                <select
                                    className='w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
                                    value={moneda}
                                    onChange={(e) => setMoneda(e.target.value)}
                                >
                                    <option value=''>-- Seleccione --</option>
                                    <option value='PEN'>S/ - SOLES</option>
                                    <option value='USD'>US$ - DOLARES</option>
                                </select>
                            </div>

                            {/* Monto */}
                            <div>
                                <label className='block text-sm font-medium text-gray-700 mb-1'>
                                    <span className='text-red-500'>*</span> Monto
                                </label>
                                <input
                                    type='number'
                                    step='0.01'
                                    placeholder='Ingrese el monto'
                                    className='w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
                                    value={monto}
                                    onChange={(e) => setMonto(e.target.value)}
                                    onBlur={(e) => {
                                        const value = parseFloat(e.target.value);
                                        if (!isNaN(value)) {
                                            setMonto(value.toFixed(2));
                                        }
                                    }}
                                    onWheel={(e) => e.currentTarget.blur()}
                                />
                            </div>

                            {/* Impuesto */}
                            <div>
                                <label className='block text-sm font-medium text-gray-700 mb-1'>
                                    <span className='text-red-500'>*</span> Impuesto
                                </label>
                                <select
                                    className='w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
                                    value={impuesto}
                                    onChange={(e) => setImpuesto(e.target.value)}
                                >
                                    <option value=''>-- Seleccione --</option>
                                    <option value='AFECTO_AL_IGV'>AFECTO AL IGV</option>
                                    <option value='INAFECTO'>INAFECTO</option>
                                    <option value='EXONERADO'>EXONERADO</option>
                                </select>
                            </div>

                            {/* Plazo de Pago */}
                            <div>
                                <label className='block text-sm font-medium text-gray-700 mb-1'>
                                    <span className='text-red-500'>*</span> Plazo de Pago (días)
                                </label>
                                <input
                                    type='number'
                                    placeholder='Ingrese el plazo en días'
                                    className='w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
                                    value={plazoPago}
                                    onChange={(e) => setPlazoPago(e.target.value.replace(/\D/g, ''))}
                                />
                            </div>

                            {/* Periodicidad */}
                            <div>
                                <label className='block text-sm font-medium text-gray-700 mb-1'>
                                    <span className='text-red-500'>*</span> Periodicidad
                                </label>
                                <select
                                    className='w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
                                    value={periodicidad}
                                    onChange={(e) => {
                                        setPeriodicidad(e.target.value);
                                        if (e.target.value !== 'RECURRENTE') {
                                            setFrecuencia('');
                                        }
                                    }}
                                >
                                    <option value=''>-- Seleccione --</option>
                                    <option value='UNICO'>UNICO</option>
                                    {tipoComision === 'COM_ADMINISTRACION' && (
                                        <option value='RECURRENTE'>RECURRENTE</option>
                                    )}
                                </select>
                            </div>

                            {/* Frecuencia (solo si es recurrente) */}
                            {periodicidad === 'RECURRENTE' && (
                                <div>
                                    <label className='block text-sm font-medium text-gray-700 mb-1'>
                                        <span className='text-red-500'>*</span> Frecuencia
                                    </label>
                                    <select
                                        className='w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
                                        value={frecuencia}
                                        onChange={(e) => setFrecuencia(e.target.value)}
                                    >
                                        <option value=''>-- Seleccione --</option>
                                        <option value='MENSUAL'>MENSUAL</option>
                                        <option value='TRIMESTRAL'>TRIMESTRAL</option>
                                        <option value='CUATRIMESTRAL'>CUATRIMESTRAL</option>
                                        <option value='SEMESTRAL'>SEMESTRAL</option>
                                        <option value='ANUAL'>ANUAL</option>
                                    </select>
                                </div>
                            )}
                        </div>

                        {/* Footer del modal */}
                        <div className='bg-gray-50 px-6 py-4 flex justify-end space-x-3'>
                            <button
                                onClick={handleCloseModalNuevoConvenio}
                                disabled={loadingGuardarConvenio}
                                className={`px-6 py-2 rounded-md transition-colors ${
                                    loadingGuardarConvenio
                                        ? 'bg-gray-400 cursor-not-allowed'
                                        : 'bg-gray-500 hover:bg-gray-600'
                                } text-white`}
                            >
                                Cerrar
                            </button>
                            <button
                                onClick={handleGuardarConvenio}
                                disabled={loadingGuardarConvenio}
                                className={`px-6 py-2 rounded-md transition-colors flex items-center gap-2 ${
                                    loadingGuardarConvenio
                                        ? 'bg-blue-400 cursor-not-allowed'
                                        : 'bg-blue-500 hover:bg-blue-600'
                                } text-white`}
                            >
                                {loadingGuardarConvenio && (
                                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                )}
                                {loadingGuardarConvenio ? 'Guardando...' : 'Guardar'}
                            </button>
                        </div>
                        
                        {/* Overlay de loading en centro del modal */}
                        {loadingGuardarConvenio && (
                            <div className='absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 rounded-lg'>
                                <div className='bg-white rounded-lg p-8 flex flex-col items-center space-y-4 shadow-2xl'>
                                    <svg className="animate-spin h-12 w-12 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    <p className='text-lg font-semibold text-gray-700'>Guardando convenio...</p>
                                    <p className='text-sm text-gray-500'>Por favor espere</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
                </>
            )}

            {/* Contenido de Clientes */}
            {activeView === 'clientes' && (
                <>
                    {/* Filtros de búsqueda de clientes */}
                    <div className='bg-white rounded-lg shadow p-6 space-y-4'>
                        <div className='grid grid-cols-12 gap-4'>
                            {/* Selector de Estado */}
                            <div className='col-span-2'>
                                <label className='block text-sm font-medium text-gray-700 mb-1'>Estado</label>
                                <select
                                    className='w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
                                    value={estadoCliente}
                                    onChange={(e) => setEstadoCliente(e.target.value)}
                                >
                                    <option value=''>-- Todos --</option>
                                    <option value='PENDIENTE'>PENDIENTE</option>
                                    <option value='APROBADO'>APROBADO</option>
                                    <option value='POR CAMBIAR'>POR CAMBIAR</option>
                                </select>
                            </div>

                            {/* Cliente con Autocompletado */}
                            <div className='col-span-5 relative'>
                                <label className='block text-sm font-medium text-gray-700 mb-1'>
                                    Cliente
                                </label>
                                <div className='relative'>
                                    <input
                                        type='text'
                                        className='w-full border border-gray-300 rounded-md px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500'
                                        placeholder='Digite Nro Documento/Nombre/Razón Social'
                                        value={searchClienteInputText}
                                        onChange={(e) => {
                                            setSearchClienteInputText(e.target.value);
                                            setNumDocCliente('');
                                        }}
                                        onFocus={() => {
                                            if (sugerenciasClientes.length > 0) {
                                                setShowSugerenciasDropdown(true);
                                            }
                                        }}
                                    />
                                    {loadingSugerencias && (
                                        <div className='absolute right-3 top-1/2 -translate-y-1/2'>
                                            <svg className='animate-spin h-5 w-5 text-blue-500' xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24'>
                                                <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4'></circle>
                                                <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'></path>
                                            </svg>
                                        </div>
                                    )}
                                    {searchClienteInputText && !loadingSugerencias && (
                                        <button
                                            onClick={() => {
                                                setSearchClienteInputText('');
                                                setNumDocCliente('');
                                                setSugerenciasClientes([]);
                                                setShowSugerenciasDropdown(false);
                                            }}
                                            className='absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600'
                                            title='Limpiar'
                                        >
                                            <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
                                            </svg>
                                        </button>
                                    )}
                                </div>
                                {showSugerenciasDropdown && sugerenciasClientes.length > 0 && (
                                    <div className='absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto'>
                                        {sugerenciasClientes.map((persona) => (
                                            <div
                                                key={persona.codPersona}
                                                className='px-3 py-2 hover:bg-blue-50 cursor-pointer border-b border-gray-100 last:border-b-0'
                                                onClick={() => {
                                                    const nombreFormateado = formatearNombrePersona(persona);
                                                    setSearchClienteInputText(nombreFormateado);
                                                    setNumDocCliente(persona.numDoc);
                                                    setSugerenciasClientes([]);
                                                    setShowSugerenciasDropdown(false);
                                                }}
                                            >
                                                <div className='text-sm font-medium text-gray-900'>
                                                    {formatearNombrePersona(persona)}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                                {showSugerenciasDropdown && sugerenciasClientes.length === 0 && !loadingSugerencias && searchClienteInputText.trim().length >= 2 && numDocCliente === '' && (
                                    <div className='absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg'>
                                        <div className='px-3 py-2 text-sm text-gray-500'>
                                            No se encontraron resultados
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Selector de Cliente Aprobado (solo referencia) - OCULTO */}
                            {/* <div className='col-span-5 relative clientes-dropdown-container'>
                                <label className='block text-sm font-medium text-gray-700 mb-1'>
                                    Clientes Aprobados (Opcional)
                                </label>
                                <div className='relative'>
                                    <input
                                        type='text'
                                        className='w-full border border-gray-300 rounded-md px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500'
                                        placeholder='Seleccione Cliente (Opcional)'
                                        value={searchClienteText}
                                        onChange={(e) => {
                                            setSearchClienteText(e.target.value);
                                            setShowClientesDropdown(true);
                                        }}
                                        onFocus={() => setShowClientesDropdown(true)}
                                    />
                                    {searchClienteText && (
                                        <button
                                            onClick={() => {
                                                setSearchClienteText('');
                                                setSelectedCliente('');
                                                setShowClientesDropdown(false);
                                            }}
                                            className='absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600'
                                            title='Limpiar selección'
                                        >
                                            <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
                                            </svg>
                                        </button>
                                    )}
                                </div>
                                {showClientesDropdown && clientesOptions.length > 0 && (
                                    <div className='absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto'>
                                        {clientesOptions
                                            .filter(cliente => 
                                                cliente.label.toLowerCase().includes(searchClienteText.toLowerCase())
                                            )
                                            .map((cliente) => (
                                                <div
                                                    key={cliente.codPer}
                                                    className='px-3 py-2 hover:bg-gray-100 cursor-pointer'
                                                    onClick={() => {
                                                        setSelectedCliente(cliente.codPer.toString());
                                                        setSearchClienteText(cliente.label);
                                                        setShowClientesDropdown(false);
                                                    }}
                                                >
                                                    {cliente.label}
                                                </div>
                                            ))}
                                    </div>
                                )}
                            </div> */}
                        </div>

                        {/* Botones */}
                        <div className='flex justify-between items-center'>
                            <button
                                onClick={() => {
                                    setLoadingGuardar(false);
                                    setLoadingAprobar(false);
                                    setShowModalRegistrarCliente(true);
                                }}
                                className='bg-green-500 text-white px-6 py-2 rounded-md hover:bg-green-600 transition-colors flex items-center gap-2'
                            >
                                <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 4v16m8-8H4' />
                                </svg>
                                Nuevo
                            </button>
                            
                            <div className='flex space-x-4'>
                                <button
                                    onClick={() => {
                                        setEstadoCliente('');
                                        setNumDocCliente('');
                                        setSearchClienteInputText('');
                                        setSugerenciasClientes([]);
                                        setShowSugerenciasDropdown(false);
                                        setSelectedCliente('');
                                        setSearchClienteText('');
                                        setClientes([]);
                                        setHasSearchedClientes(false);
                                    }}
                                    className='bg-gray-500 text-white px-6 py-2 rounded-md hover:bg-gray-600 transition-colors'
                                >
                                    Limpiar
                                </button>
                                <button
                                    onClick={handleBuscarClientes}
                                    className='bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-600 transition-colors flex items-center gap-2'
                                >
                                    <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z' />
                                    </svg>
                                    BUSCAR
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Tabla de resultados de clientes */}
                    {hasSearchedClientes && (
                        <div className='bg-white rounded-lg shadow'>
                            {loadingClientes ? (
                                <div className='flex justify-center items-center p-8'>
                                    <div className='animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full'></div>
                                </div>
                            ) : clientes.length > 0 ? (
                                <div className='overflow-x-auto'>
                                    <table className='w-full'>
                                        <thead className='bg-[#14205B]'>
                                            <tr>
                                                <th className='px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider'>
                                                    Nombre ó Raz. Social
                                                </th>
                                                <th className='px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider'>
                                                    Email
                                                </th>
                                                <th className='px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider'>
                                                    Teléfono
                                                </th>
                                                <th className='px-6 py-3 text-center text-xs font-medium text-white uppercase tracking-wider'>
                                                    Estado
                                                </th>
                                                <th className='px-6 py-3 text-center text-xs font-medium text-white uppercase tracking-wider'>
                                                    Acciones
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className='bg-white divide-y divide-gray-200'>
                                            {clientes.map((cliente, index) => {
                                                const tipDocTrimmed = (cliente.tipDoc || '').trim();
                                                // Obtener descripción del tipo de documento con fallback
                                                let descorTipDoc = (cliente.objTipDoc?.descor || '').trim();
                                                if (!descorTipDoc) {
                                                    switch(tipDocTrimmed) {
                                                        case '1': descorTipDoc = 'DNI'; break;
                                                        case '3': descorTipDoc = 'C.E'; break;
                                                        case '6': descorTipDoc = 'RUC'; break;
                                                        default: descorTipDoc = 'DOCUMENTO';
                                                    }
                                                }
                                                const numDoc = cliente.numDoc || '';
                                                
                                                // Construir líneas para mostrar
                                                let lineaDocumento = '';
                                                let lineaNombre = '';
                                                
                                                if (tipDocTrimmed === '1' || tipDocTrimmed === '3') {
                                                    // Persona natural: 
                                                    // Línea 1: descor: numDoc
                                                    // Línea 2: apePat apeMat nombre
                                                    const apePat = (cliente.apePat || '').trim();
                                                    const apeMat = (cliente.apeMat || '').trim();
                                                    const nombre = (cliente.nombre || '').trim();
                                                    lineaDocumento = `${descorTipDoc}: ${numDoc}`;
                                                    lineaNombre = `${apePat} ${apeMat} ${nombre}`.trim();
                                                } else if (tipDocTrimmed === '6') {
                                                    // Persona jurídica:
                                                    // Línea 1: descor: numDoc
                                                    // Línea 2: razon
                                                    const razon = (cliente.razon || '').trim();
                                                    lineaDocumento = `${descorTipDoc}: ${numDoc}`;
                                                    lineaNombre = razon;
                                                } else {
                                                    lineaDocumento = `${descorTipDoc}: ${numDoc}`.trim();
                                                    lineaNombre = '';
                                                }
                                                
                                                // Formatear teléfono
                                                const telFijo = (cliente.telFijo || '').trim();
                                                const telCel = (cliente.telCel || '').trim();
                                                let telefono = '-';
                                                if (telFijo && telCel) {
                                                    telefono = `${telFijo} / ${telCel}`;
                                                } else if (telFijo) {
                                                    telefono = telFijo;
                                                } else if (telCel) {
                                                    telefono = telCel;
                                                }
                                                
                                                // Estado
                                                const estadoDescor = (cliente.objEstado?.descor || cliente.estadoDescripcion || '').trim();
                                                const isPendiente = estadoDescor === 'PENDIENTE';
                                                const isAprobado = estadoDescor === 'APROBADO';
                                                
                                                return (
                                                    <tr key={cliente.codPer || index} className='hover:bg-gray-50'>
                                                        <td className='px-6 py-4 text-sm text-gray-900'>
                                                            <div className='flex flex-col'>
                                                                <span className='font-medium'>{lineaDocumento}</span>
                                                                {lineaNombre && <span className='text-gray-600'>{lineaNombre}</span>}
                                                            </div>
                                                        </td>
                                                        <td className='px-6 py-4 text-sm text-gray-900'>
                                                            {cliente.correos || '-'}
                                                        </td>
                                                        <td className='px-6 py-4 text-sm text-gray-900'>
                                                            {telefono}
                                                        </td>
                                                        <td className='px-6 py-4 whitespace-nowrap text-center'>
                                                            <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                                                isAprobado
                                                                    ? 'bg-green-100 text-green-800'
                                                                    : isPendiente
                                                                        ? 'bg-yellow-100 text-yellow-800'
                                                                        : 'bg-gray-100 text-gray-800'
                                                            }`}>
                                                                {estadoDescor}
                                                            </span>
                                                        </td>
                                                        <td className='px-6 py-4 whitespace-nowrap text-center'>
                                                            <div className='flex items-center justify-center gap-2'>
                                                                {/* Icono de Ojo - Ver información */}
                                                                <button
                                                                    className='text-blue-600 hover:text-blue-800 transition-colors'
                                                                    title='Ver información'
                                                                    onClick={() => handleVisualizarCliente(cliente)}
                                                                >
                                                                    <svg xmlns='http://www.w3.org/2000/svg' className='h-5 w-5' viewBox='0 0 20 20' fill='currentColor'>
                                                                        <path d='M10 12a2 2 0 100-4 2 2 0 000 4z' />
                                                                        <path fillRule='evenodd' d='M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z' clipRule='evenodd' />
                                                                    </svg>
                                                                </button>
                                                                
                                                                {/* Icono de Check - Solo si está PENDIENTE */}
                                                                {isPendiente && (
                                                                    <button
                                                                        className='text-green-600 hover:text-green-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
                                                                        title='Aprobar'
                                                                        disabled={loadingAprobar}
                                                                        onClick={() => handleAprobarCliente(cliente)}
                                                                    >
                                                                        {loadingAprobar ? (
                                                                            <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                                            </svg>
                                                                        ) : (
                                                                            <svg xmlns='http://www.w3.org/2000/svg' className='h-5 w-5' viewBox='0 0 20 20' fill='currentColor'>
                                                                                <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
                                                                            </svg>
                                                                        )}
                                                                    </button>
                                                                )}
                                                                
                                                                {/* Icono de Tacho - Solo si está PENDIENTE */}
                                                                {isPendiente && (
                                                                    <button
                                                                        className={`transition-colors ${
                                                                            loadingEliminar && clienteEliminandoId === cliente.codPer
                                                                                ? 'text-red-400 cursor-not-allowed'
                                                                                : 'text-red-600 hover:text-red-800'
                                                                        }`}
                                                                        title='Eliminar'
                                                                        onClick={() => handleEliminarCliente(cliente)}
                                                                        disabled={loadingEliminar && clienteEliminandoId === cliente.codPer}
                                                                    >
                                                                        {loadingEliminar && clienteEliminandoId === cliente.codPer ? (
                                                                            <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                                            </svg>
                                                                        ) : (
                                                                            <svg xmlns='http://www.w3.org/2000/svg' className='h-5 w-5' viewBox='0 0 20 20' fill='currentColor'>
                                                                                <path fillRule='evenodd' d='M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z' clipRule='evenodd' />
                                                                            </svg>
                                                                        )}
                                                                    </button>
                                                                )}
                                                                
                                                                {/* Icono de Lápiz - Siempre visible */}
                                                                <button
                                                                    className='text-gray-600 hover:text-gray-800 transition-colors'
                                                                    title='Editar'
                                                                    onClick={() => handleEditarCliente(cliente)}
                                                                >
                                                                    <svg xmlns='http://www.w3.org/2000/svg' className='h-5 w-5' viewBox='0 0 20 20' fill='currentColor'>
                                                                        <path d='M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z' />
                                                                    </svg>
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                    
                                    <div ref={observerTargetClientes} className='h-4'></div>
                                    
                                    {loadingMoreClientes && (
                                        <div className='flex justify-center py-6'>
                                            <div className='flex items-center gap-2 text-blue-600'>
                                                <svg className='animate-spin h-6 w-6' xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24'>
                                                    <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4'></circle>
                                                    <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'></path>
                                                </svg>
                                                <span className='text-sm font-medium'>Cargando más clientes...</span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className='p-8 text-center text-gray-500'>
                                    <svg className='mx-auto h-12 w-12 text-gray-400' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z' />
                                    </svg>
                                    <p className='mt-2'>No se encontraron clientes con los filtros aplicados</p>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Modal de Registrar Pre-Cliente */}
                    {showModalRegistrarCliente && (
                        <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4'>
                            <div className='bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto'>
                                {/* Header del modal */}
                                <div className='bg-[#14205B] text-white px-6 py-4 flex justify-between items-center sticky top-0 z-10'>
                                    <h2 className='text-xl font-semibold'>
                                        {modoVisualizacion ? 'Ver Pre-Cliente' : modoEdicion ? 'Editar Pre-Cliente' : 'Registrar Pre-Cliente'}
                                    </h2>
                                    <button
                                        onClick={handleCerrarModalCliente}
                                        className='text-white hover:text-gray-300'
                                    >
                                        <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
                                        </svg>
                                    </button>
                                </div>

                                {/* Body del modal */}
                                <div className='p-6 space-y-4' style={modoVisualizacion ? {pointerEvents: 'none', opacity: 0.8} : {}}>
                                    {/* Tipo de Documento */}
                                    <div>
                                        <label className='block text-sm font-medium text-gray-700 mb-1'>
                                            <span className='text-red-500'>*</span> Tipo de Documento
                                        </label>
                                        <select
                                            className='w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed'
                                            value={tipoDocumento}
                                            onChange={(e) => {
                                                setTipoDocumento(e.target.value);
                                                setNroDocumento('');
                                                setErrorDocumento('');
                                            }}
                                            disabled={modoVisualizacion || modoEdicion}
                                        >
                                            <option value=''>-- Seleccione --</option>
                                            <option value='1'>DNI</option>
                                            <option value='3'>C.E</option>
                                            <option value='6'>RUC</option>
                                        </select>
                                    </div>

                                    {/* Campos para DNI (1) */}
                                    {tipoDocumento === '1' && (
                                        <>
                                            <div>
                                                <label className='block text-sm font-medium text-gray-700 mb-1'>
                                                    <span className='text-red-500'>*</span> Nro de Documento
                                                </label>
                                                <div className='relative'>
                                                    <input
                                                        type='text'
                                                        className='w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed'
                                                        placeholder='Ingrese 8 dígitos'
                                                        value={nroDocumento}
                                                        maxLength={8}
                                                        disabled={loadingDni || modoVisualizacion || modoEdicion}
                                                        onChange={(e) => {
                                                            const value = e.target.value.replace(/\D/g, '');
                                                            setNroDocumento(value);
                                                            if (value.length > 0 && value.length !== 8) {
                                                                setErrorDocumento('El DNI debe tener 8 dígitos');
                                                            } else {
                                                                setErrorDocumento('');
                                                                // Consultar DNI automáticamente cuando tenga 8 dígitos
                                                                if (value.length === 8) {
                                                                    consultarDni(value);
                                                                }
                                                            }
                                                        }}
                                                    />
                                                    {loadingDni && (
                                                        <div className='absolute right-3 top-1/2 transform -translate-y-1/2'>
                                                            <div className='animate-spin h-5 w-5 border-2 border-blue-500 border-t-transparent rounded-full'></div>
                                                        </div>
                                                    )}
                                                </div>
                                                {errorDocumento && <p className='text-red-500 text-xs mt-1'>{errorDocumento}</p>}
                                            </div>
                                            <div>
                                                <label className='block text-sm font-medium text-gray-700 mb-1'>
                                                    <span className='text-red-500'>*</span> Apellido Paterno
                                                </label>
                                                <input
                                                    type='text'
                                                    className='w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed'
                                                    value={apellidoPaterno}
                                                    onChange={(e) => setApellidoPaterno(e.target.value)}
                                                    disabled={true}
                                                />
                                            </div>
                                            <div>
                                                <label className='block text-sm font-medium text-gray-700 mb-1'>
                                                    <span className='text-red-500'>*</span> Apellido Materno
                                                </label>
                                                <input
                                                    type='text'
                                                    className='w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed'
                                                    value={apellidoMaterno}
                                                    onChange={(e) => setApellidoMaterno(e.target.value)}
                                                    disabled={true}
                                                />
                                            </div>
                                            <div>
                                                <label className='block text-sm font-medium text-gray-700 mb-1'>
                                                    <span className='text-red-500'>*</span> Nombres
                                                </label>
                                                <input
                                                    type='text'
                                                    className='w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed'
                                                    value={nombres}
                                                    onChange={(e) => setNombres(e.target.value)}
                                                    disabled={true}
                                                />
                                            </div>
                                            <div>
                                                <label className='block text-sm font-medium text-gray-700 mb-1'>
                                                    Dirección
                                                </label>
                                                <input
                                                    type='text'
                                                    className='w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed'
                                                    value={direccion}
                                                    onChange={(e) => setDireccion(e.target.value)}
                                                    disabled={true}
                                                />
                                            </div>
                                            {modoEdicion && (
                                                <div className='flex justify-end'>
                                                    <button
                                                        type='button'
                                                        onClick={async () => {
                                                            setLoadingRefrescar(true);
                                                            try {
                                                                await consultarDni(nroDocumento);
                                                            } catch (error) {
                                                                console.error('Error al refrescar datos:', error);
                                                            } finally {
                                                                setLoadingRefrescar(false);
                                                            }
                                                        }}
                                                        disabled={loadingRefrescar || loadingGuardar}
                                                        className='bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition-colors flex items-center gap-2 disabled:bg-green-300 disabled:cursor-not-allowed'
                                                    >
                                                        {loadingRefrescar ? (
                                                            <>
                                                                <svg className='animate-spin h-4 w-4' xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24'>
                                                                    <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4'></circle>
                                                                    <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'></path>
                                                                </svg>
                                                                <span>Actualizando...</span>
                                                            </>
                                                        ) : (
                                                            <>
                                                                <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15' />
                                                                </svg>
                                                                <span>Refrescar Datos RENIEC</span>
                                                            </>
                                                        )}
                                                    </button>
                                                </div>
                                            )}
                                            <div>
                                                <label className='block text-sm font-medium text-gray-700 mb-1'>
                                                    Email
                                                </label>
                                                <input
                                                    type='text'
                                                    className='w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
                                                    value={email}
                                                    placeholder='ejemplo@correo.com; otro@correo.com'
                                                    onChange={(e) => {
                                                        setEmail(e.target.value);
                                                        if (e.target.value) {
                                                            // Dividir por punto y coma y validar cada email
                                                            const emails = e.target.value.split(';').map(email => email.trim());
                                                            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                                                            const todosValidos = emails.every(email => email === '' || emailRegex.test(email));
                                                            if (!todosValidos) {
                                                                setErrorEmail('Uno o más emails tienen formato inválido');
                                                            } else {
                                                                setErrorEmail('');
                                                            }
                                                        } else {
                                                            setErrorEmail('');
                                                        }
                                                    }}
                                                />
                                                {errorEmail && <p className='text-red-500 text-xs mt-1'>{errorEmail}</p>}
                                            </div>
                                            <div>
                                                <label className='block text-sm font-medium text-gray-700 mb-1'>
                                                    Nro de Teléfono
                                                </label>
                                                <input
                                                    type='text'
                                                    className='w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed'
                                                    value={telefono}
                                                    disabled={modoVisualizacion}
                                                    onChange={(e) => setTelefono(e.target.value)}
                                                />
                                            </div>
                                        </>
                                    )}

                                    {/* Campos para C.E (3) */}
                                    {/* Campos para C.E (3) */}
                                    {tipoDocumento === '3' && (
                                        <>
                                            <div>
                                                <label className='block text-sm font-medium text-gray-700 mb-1'>
                                                    <span className='text-red-500'>*</span> Nro de Documento
                                                </label>
                                                <input
                                                    type='text'
                                                    className='w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed'
                                                    placeholder='Ingrese el número de carnet'
                                                    value={nroDocumento}
                                                    maxLength={15}
                                                    disabled={modoVisualizacion || modoEdicion}
                                                    onChange={(e) => setNroDocumento(e.target.value)}
                                                />
                                            </div>
                                            <div>
                                                <label className='block text-sm font-medium text-gray-700 mb-1'>
                                                    <span className='text-red-500'>*</span> Apellido Paterno
                                                </label>
                                                <input
                                                    type='text'
                                                    className='w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed'
                                                    value={apellidoPaterno}
                                                    disabled={modoVisualizacion}
                                                    onChange={(e) => setApellidoPaterno(e.target.value)}
                                                />
                                            </div>
                                            <div>
                                                <label className='block text-sm font-medium text-gray-700 mb-1'>
                                                    <span className='text-red-500'>*</span> Apellido Materno
                                                </label>
                                                <input
                                                    type='text'
                                                    className='w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed'
                                                    value={apellidoMaterno}
                                                    disabled={modoVisualizacion}
                                                    onChange={(e) => setApellidoMaterno(e.target.value)}
                                                />
                                            </div>
                                            <div>
                                                <label className='block text-sm font-medium text-gray-700 mb-1'>
                                                    <span className='text-red-500'>*</span> Nombres
                                                </label>
                                                <input
                                                    type='text'
                                                    className='w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
                                                    value={nombres}
                                                    onChange={(e) => setNombres(e.target.value)}
                                                />
                                            </div>
                                            
                                            {/* País de Nacimiento */}
                                            <div className='pais-nacimiento-container'>
                                                <label className='block text-sm font-medium text-gray-700 mb-1'>
                                                    <span className='text-red-500'>*</span> País de Nacimiento
                                                </label>
                                                <div className='relative'>
                                                    <input
                                                        type='text'
                                                        className='w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
                                                        placeholder='Buscar país...'
                                                        value={searchPaisText}
                                                        onChange={(e) => {
                                                            setSearchPaisText(e.target.value);
                                                            setShowPaisesDropdown(true);
                                                        }}
                                                        onClick={() => setShowPaisesDropdown(true)}
                                                    />
                                                    {showPaisesDropdown && paises.length > 0 && (
                                                        <div className='absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto'>
                                                            {paises
                                                                .filter(pais => {
                                                                    const nombre = pais.nombre || pais.nomPais || pais.descripcion || pais.label || '';
                                                                    return nombre.toLowerCase().includes(searchPaisText.toLowerCase());
                                                                })
                                                                .map((pais, idx) => {
                                                                    const paisNombre = pais.nombre || pais.nomPais || pais.descripcion || pais.label || '';
                                                                    const paisCodigo = pais.codPais || pais.codigo || pais.id || idx;
                                                                    return (
                                                                        <div
                                                                            key={paisCodigo}
                                                                            className='px-3 py-2 hover:bg-gray-100 cursor-pointer'
                                                                            onClick={() => {
                                                                                setPaisNacimiento(paisCodigo.toString());
                                                                                setSearchPaisText(paisNombre);
                                                                                setShowPaisesDropdown(false);
                                                                            }}
                                                                        >
                                                                            {paisNombre}
                                                                        </div>
                                                                    );
                                                                })}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                            
                                            {/* País de Residencia */}
                                            <div className='pais-residencia-container'>
                                                <label className='block text-sm font-medium text-gray-700 mb-1'>
                                                    <span className='text-red-500'>*</span> País de Residencia
                                                </label>
                                                <div className='relative'>
                                                    <input
                                                        type='text'
                                                        className='w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
                                                        placeholder='Buscar país de residencia...'
                                                        value={searchPaisResidenciaText}
                                                        onChange={(e) => {
                                                            setSearchPaisResidenciaText(e.target.value);
                                                            setShowPaisesResidenciaDropdown(true);
                                                        }}
                                                        onClick={() => setShowPaisesResidenciaDropdown(true)}
                                                    />
                                                    {showPaisesResidenciaDropdown && paises.length > 0 && (
                                                        <div className='absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto'>
                                                            {paises
                                                                .filter(pais => {
                                                                    const nombre = pais.nombre || pais.nomPais || pais.descripcion || pais.label || '';
                                                                    return nombre.toLowerCase().includes(searchPaisResidenciaText.toLowerCase());
                                                                })
                                                                .map((pais, idx) => {
                                                                    const paisNombre = pais.nombre || pais.nomPais || pais.descripcion || pais.label || '';
                                                                    const paisCodigo = pais.codPais || pais.codigo || pais.id || idx;
                                                                    return (
                                                                        <div
                                                                            key={paisCodigo}
                                                                            className='px-3 py-2 hover:bg-gray-100 cursor-pointer'
                                                                            onClick={() => {
                                                                                setPaisResidencia(paisCodigo.toString());
                                                                                setSearchPaisResidenciaText(paisNombre);
                                                                                setShowPaisesResidenciaDropdown(false);
                                                                                // Limpiar ubigeo si no es Perú
                                                                                if (paisCodigo !== 'PE') {
                                                                                    setSelectedDepartamento('');
                                                                                    setSelectedProvincia('');
                                                                                    setSelectedDistrito('');
                                                                                }
                                                                            }}
                                                                        >
                                                                            {paisNombre}
                                                                        </div>
                                                                    );
                                                                })}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                            
                                            {/* Mostrar selectores de Departamento, Provincia, Distrito solo si País de Residencia es Perú */}
                                            {paisResidencia === 'PE' && (
                                                <>
                                                    <div>
                                                        <label className='block text-sm font-medium text-gray-700 mb-1'>
                                                            <span className='text-red-500'>*</span> Departamento
                                                        </label>
                                                        <select
                                                            className='w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
                                                            value={selectedDepartamento}
                                                            onChange={(e) => setSelectedDepartamento(e.target.value)}
                                                        >
                                                            <option value=''>-- Seleccione --</option>
                                                            {departamentos.map((depto: any) => (
                                                                <option key={depto.id || depto.codigo} value={depto.id || depto.codigo}>
                                                                    {depto.descripcion || depto.nombre}
                                                                </option>
                                                            ))}
                                                        </select>
                                                    </div>
                                                    
                                                    <div>
                                                        <label className='block text-sm font-medium text-gray-700 mb-1'>
                                                            <span className='text-red-500'>*</span> Provincia
                                                        </label>
                                                        <select
                                                            className='w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
                                                            value={selectedProvincia}
                                                            onChange={(e) => setSelectedProvincia(e.target.value)}
                                                            disabled={!selectedDepartamento}
                                                        >
                                                            <option value=''>-- Seleccione --</option>
                                                            {provincias.map((prov: any) => (
                                                                <option key={prov.id || prov.codigo} value={prov.id || prov.codigo}>
                                                                    {prov.descripcion || prov.nombre}
                                                                </option>
                                                            ))}
                                                        </select>
                                                    </div>
                                                    
                                                    <div>
                                                        <label className='block text-sm font-medium text-gray-700 mb-1'>
                                                            <span className='text-red-500'>*</span> Distrito
                                                        </label>
                                                        <select
                                                            className='w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
                                                            value={selectedDistrito}
                                                            onChange={(e) => setSelectedDistrito(e.target.value)}
                                                            disabled={!selectedProvincia}
                                                        >
                                                            <option value=''>-- Seleccione --</option>
                                                            {distritos.map((dist: any) => (
                                                                <option key={dist.id || dist.codigo} value={dist.id || dist.codigo}>
                                                                    {dist.descripcion || dist.nombre}
                                                                </option>
                                                            ))}
                                                        </select>
                                                    </div>
                                                </>
                                            )}
                                            
                                            <div>
                                                <label className='block text-sm font-medium text-gray-700 mb-1'>
                                                    Dirección
                                                </label>
                                                <input
                                                    type='text'
                                                    className='w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
                                                    value={direccion}
                                                    onChange={(e) => setDireccion(e.target.value)}
                                                />
                                            </div>
                                            <div>
                                                <label className='block text-sm font-medium text-gray-700 mb-1'>
                                                    Email
                                                </label>
                                                <input
                                                    type='text'
                                                    className='w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
                                                    value={email}
                                                    placeholder='ejemplo@correo.com; otro@correo.com'
                                                    onChange={(e) => {
                                                        setEmail(e.target.value);
                                                        if (e.target.value) {
                                                            // Dividir por punto y coma y validar cada email
                                                            const emails = e.target.value.split(';').map(email => email.trim());
                                                            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                                                            const todosValidos = emails.every(email => email === '' || emailRegex.test(email));
                                                            if (!todosValidos) {
                                                                setErrorEmail('Uno o más emails tienen formato inválido');
                                                            } else {
                                                                setErrorEmail('');
                                                            }
                                                        } else {
                                                            setErrorEmail('');
                                                        }
                                                    }}
                                                />
                                                {errorEmail && <p className='text-red-500 text-xs mt-1'>{errorEmail}</p>}
                                            </div>
                                            <div>
                                                <label className='block text-sm font-medium text-gray-700 mb-1'>
                                                    Nro de Teléfono
                                                </label>
                                                <input
                                                    type='text'
                                                    className='w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
                                                    value={telefono}
                                                    onChange={(e) => setTelefono(e.target.value)}
                                                />
                                            </div>
                                        </>
                                    )}

                                    {/* Campos para RUC (6) */}
                                    {tipoDocumento === '6' && (
                                        <>
                                            <div>
                                                <label className='block text-sm font-medium text-gray-700 mb-1'>
                                                    <span className='text-red-500'>*</span> Nro de Documento
                                                </label>
                                                <div className='relative'>
                                                    <input
                                                        type='text'
                                                        className='w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed'
                                                        placeholder='Ingrese 11 dígitos'
                                                        value={nroDocumento}
                                                        maxLength={11}
                                                        disabled={loadingRuc || modoVisualizacion || modoEdicion}
                                                        onChange={(e) => {
                                                            const value = e.target.value.replace(/\D/g, '');
                                                            setNroDocumento(value);
                                                            if (value.length > 0 && value.length !== 11) {
                                                                setErrorDocumento('El RUC debe tener 11 dígitos');
                                                            } else {
                                                                setErrorDocumento('');
                                                                // Consultar RUC automáticamente cuando tenga 11 dígitos
                                                                if (value.length === 11) {
                                                                    consultarRuc(value);
                                                                }
                                                            }
                                                        }}
                                                    />
                                                    {loadingRuc && (
                                                        <div className='absolute right-3 top-1/2 transform -translate-y-1/2'>
                                                            <div className='animate-spin h-5 w-5 border-2 border-blue-500 border-t-transparent rounded-full'></div>
                                                        </div>
                                                    )}
                                                </div>
                                                {errorDocumento && <p className='text-red-500 text-xs mt-1'>{errorDocumento}</p>}
                                            </div>
                                            <div>
                                                <label className='block text-sm font-medium text-gray-700 mb-1'>
                                                    <span className='text-red-500'>*</span> Razón Social
                                                </label>
                                                <input
                                                    type='text'
                                                    className='w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed'
                                                    value={razonSocial}
                                                    onChange={(e) => setRazonSocial(e.target.value)}
                                                    disabled={true}
                                                />
                                            </div>
                                            <div>
                                                <label className='block text-sm font-medium text-gray-700 mb-1'>
                                                    Dirección
                                                </label>
                                                <input
                                                    type='text'
                                                    className='w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed'
                                                    value={direccion}
                                                    onChange={(e) => setDireccion(e.target.value)}
                                                    disabled={true}
                                                />
                                            </div>
                                            {modoEdicion && (
                                                <div className='flex justify-end'>
                                                    <button
                                                        type='button'
                                                        onClick={async () => {
                                                            setLoadingRefrescar(true);
                                                            try {
                                                                await consultarRuc(nroDocumento);
                                                            } catch (error) {
                                                                console.error('Error al refrescar datos:', error);
                                                            } finally {
                                                                setLoadingRefrescar(false);
                                                            }
                                                        }}
                                                        disabled={loadingRefrescar || loadingGuardar}
                                                        className='bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition-colors flex items-center gap-2 disabled:bg-green-300 disabled:cursor-not-allowed'
                                                    >
                                                        {loadingRefrescar ? (
                                                            <>
                                                                <svg className='animate-spin h-4 w-4' xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24'>
                                                                    <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4'></circle>
                                                                    <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'></path>
                                                                </svg>
                                                                <span>Actualizando...</span>
                                                            </>
                                                        ) : (
                                                            <>
                                                                <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15' />
                                                                </svg>
                                                                <span>Refrescar Datos SUNAT</span>
                                                            </>
                                                        )}
                                                    </button>
                                                </div>
                                            )}
                                            <div>
                                                <label className='block text-sm font-medium text-gray-700 mb-1'>
                                                    Email
                                                </label>
                                                <input
                                                    type='text'
                                                    className='w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed'
                                                    value={email}
                                                    disabled={modoVisualizacion}
                                                    placeholder='ejemplo@correo.com; otro@correo.com'
                                                    onChange={(e) => {
                                                        setEmail(e.target.value);
                                                        if (e.target.value) {
                                                            // Dividir por punto y coma y validar cada email
                                                            const emails = e.target.value.split(';').map(email => email.trim());
                                                            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                                                            const todosValidos = emails.every(email => email === '' || emailRegex.test(email));
                                                            if (!todosValidos) {
                                                                setErrorEmail('Uno o más emails tienen formato inválido');
                                                            } else {
                                                                setErrorEmail('');
                                                            }
                                                        } else {
                                                            setErrorEmail('');
                                                        }
                                                    }}
                                                />
                                                {errorEmail && <p className='text-red-500 text-xs mt-1'>{errorEmail}</p>}
                                            </div>
                                            <div>
                                                <label className='block text-sm font-medium text-gray-700 mb-1'>
                                                    Nro de Teléfono
                                                </label>
                                                <input
                                                    type='text'
                                                    className='w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed'
                                                    value={telefono}
                                                    disabled={modoVisualizacion}
                                                    onChange={(e) => setTelefono(e.target.value)}
                                                />
                                            </div>
                                        </>
                                    )}
                                </div>

                                {/* Footer del modal */}
                                <div className='bg-gray-50 px-6 py-4 flex justify-end space-x-3 sticky bottom-0'>
                                    <button
                                        onClick={handleCerrarModalCliente}
                                        disabled={loadingGuardar || loadingAprobar}
                                        className={`px-6 py-2 rounded-md transition-colors ${
                                            loadingGuardar || loadingAprobar
                                                ? 'bg-gray-400 cursor-not-allowed'
                                                : 'bg-gray-500 hover:bg-gray-600'
                                        } text-white`}
                                    >
                                        Cerrar
                                    </button>
                                    {!modoVisualizacion && (
                                        <button
                                            onClick={handleGuardarPreCliente}
                                            disabled={loadingGuardar || (tipoDocumento === '3' && (!nroDocumento || !apellidoPaterno || !apellidoMaterno || !nombres || !paisNacimiento || !paisResidencia || (paisResidencia === 'PE' && (!selectedDepartamento || !selectedProvincia || !selectedDistrito))))}
                                            className={`px-6 py-2 rounded-md transition-colors flex items-center gap-2 ${
                                                loadingGuardar || (tipoDocumento === '3' && (!nroDocumento || !apellidoPaterno || !apellidoMaterno || !nombres || !paisNacimiento || !paisResidencia || (paisResidencia === 'PE' && (!selectedDepartamento || !selectedProvincia || !selectedDistrito))))
                                                    ? 'bg-blue-400 cursor-not-allowed' 
                                                    : 'bg-blue-500 hover:bg-blue-600'
                                            } text-white`}
                                        >
                                            {loadingGuardar && (
                                                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                </svg>
                                            )}
                                            {loadingGuardar ? 'Procesando...' : (modoEdicion ? 'Actualizar' : 'Guardar')}
                                        </button>
                                    )}
                                </div>
                            </div>
                            
                            {/* Overlay de loading en centro de pantalla */}
                            {loadingGuardar && (
                                <div className='absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 rounded-lg'>
                                    <div className='bg-white rounded-lg p-8 flex flex-col items-center space-y-4 shadow-2xl'>
                                        <svg className="animate-spin h-12 w-12 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        <p className='text-lg font-semibold text-gray-700'>
                                            {modoEdicion ? 'Actualizando...' : 'Guardando...'}
                                        </p>
                                        <p className='text-sm text-gray-500'>Por favor espere</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </>
            )}

            {/* Modal de error: Cliente Ya Existe */}
            {showModalClienteExiste && (
                <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[70]'>
                    <div className='bg-white rounded-lg p-8 flex flex-col items-center space-y-4 shadow-2xl max-w-md'>
                        <div className='w-16 h-16 rounded-full bg-red-100 flex items-center justify-center'>
                            <svg className='w-10 h-10 text-red-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z' />
                            </svg>
                        </div>
                        <h3 className='text-xl font-semibold text-gray-800'>Cliente Ya Existe</h3>
                        <p className='text-gray-600 text-center'>Valida el número de documento ingresado</p>
                        <button
                            onClick={() => setShowModalClienteExiste(false)}
                            className='mt-4 px-6 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors font-medium'
                        >
                            Entendido
                        </button>
                    </div>
                </div>
            )}

            {/* Modal de éxito: Pre-cliente guardado */}
            {showModalExito && (
                <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[70]'>
                    <div className='bg-white rounded-lg p-8 flex flex-col items-center space-y-4 shadow-2xl max-w-md'>
                        <div className='w-16 h-16 rounded-full bg-green-100 flex items-center justify-center'>
                            <svg className='w-10 h-10 text-green-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 13l4 4L19 7' />
                            </svg>
                        </div>
                        <h3 className='text-xl font-semibold text-gray-800'>Pre-cliente guardado correctamente</h3>
                        <button
                            onClick={() => setShowModalExito(false)}
                            className='mt-4 px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors font-medium'
                        >
                            Aceptar
                        </button>
                    </div>
                </div>
            )}

            {/* Modal de error general */}
            {showModalError && (
                <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[70]'>
                    <div className='bg-white rounded-lg p-8 flex flex-col items-center space-y-4 shadow-2xl max-w-md'>
                        <div className='w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center'>
                            <svg className='w-10 h-10 text-orange-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' />
                            </svg>
                        </div>
                        <h3 className='text-xl font-semibold text-gray-800'>Error</h3>
                        <p className='text-gray-600 text-center'>No se pudo grabar, por favor comuníquese con TI</p>
                        <button
                            onClick={() => setShowModalError(false)}
                            className='mt-4 px-6 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors font-medium'
                        >
                            Entendido
                        </button>
                    </div>
                </div>
            )}

            {/* Modal de éxito: Pre-cliente actualizado */}
            {showModalActualizado && (
                <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[70]'>
                    <div className='bg-white rounded-lg p-8 flex flex-col items-center space-y-4 shadow-2xl max-w-md'>
                        <div className='w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center'>
                            <svg className='w-10 h-10 text-blue-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z' />
                            </svg>
                        </div>
                        <h3 className='text-xl font-semibold text-gray-800'>Pre-cliente actualizado correctamente</h3>
                        <button
                            onClick={() => setShowModalActualizado(false)}
                            className='mt-4 px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium'
                        >
                            Aceptar
                        </button>
                    </div>
                </div>
            )}

            {/* Modal de éxito: Pre-cliente aprobado */}
            {showModalAprobado && (
                <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[70]'>
                    <div className='bg-white rounded-lg p-8 flex flex-col items-center space-y-4 shadow-2xl max-w-md'>
                        <div className='w-16 h-16 rounded-full bg-green-100 flex items-center justify-center'>
                            <svg className='w-10 h-10 text-green-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' />
                            </svg>
                        </div>
                        <h3 className='text-xl font-semibold text-gray-800'>Pre-cliente aprobado correctamente</h3>
                        <button
                            onClick={() => setShowModalAprobado(false)}
                            className='mt-4 px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors font-medium'
                        >
                            Aceptar
                        </button>
                    </div>
                </div>
            )}

            {/* Modal de éxito: Pre-cliente eliminado */}
            {showModalEliminado && (
                <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[70]'>
                    <div className='bg-white rounded-lg p-8 flex flex-col items-center space-y-4 shadow-2xl max-w-md'>
                        <div className='w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center'>
                            <svg className='w-10 h-10 text-purple-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16' />
                            </svg>
                        </div>
                        <h3 className='text-xl font-semibold text-gray-800'>Pre-cliente eliminado correctamente</h3>
                        <button
                            onClick={() => setShowModalEliminado(false)}
                            className='mt-4 px-6 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors font-medium'
                        >
                            Aceptar
                        </button>
                    </div>
                </div>
            )}

            {/* Overlay global para aprobación */}
            {loadingAprobar && (
                <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[60]'>
                    <div className='bg-white rounded-lg p-8 flex flex-col items-center space-y-4 shadow-2xl'>
                        <svg className="animate-spin h-16 w-16 text-green-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <p className='text-xl font-semibold text-gray-700'>Aprobando pre-cliente...</p>
                        <p className='text-sm text-gray-500'>Por favor espere</p>
                    </div>
                </div>
            )}

            {/* Overlay global para eliminación */}
            {loadingEliminar && (
                <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[60]'>
                    <div className='bg-white rounded-lg p-8 flex flex-col items-center space-y-4 shadow-2xl'>
                        <svg className="animate-spin h-16 w-16 text-red-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <p className='text-xl font-semibold text-gray-700'>Eliminando pre-cliente...</p>
                        <p className='text-sm text-gray-500'>Por favor espere</p>
                    </div>
                </div>
            )}

            {/* Overlay global para detener convenio */}
            {loadingDetener && (
                <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[60]'>
                    <div className='bg-white rounded-lg p-8 flex flex-col items-center space-y-4 shadow-2xl'>
                        <svg className="animate-spin h-16 w-16 text-orange-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <p className='text-xl font-semibold text-gray-700'>Deteniendo convenio...</p>
                        <p className='text-sm text-gray-500'>Por favor espere</p>
                    </div>
                </div>
            )}

            {/* Overlay global para aprobar convenio */}
            {loadingAprobarConvenio && (
                <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[60]'>
                    <div className='bg-white rounded-lg p-8 flex flex-col items-center space-y-4 shadow-2xl'>
                        <svg className="animate-spin h-16 w-16 text-green-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <p className='text-xl font-semibold text-gray-700'>Aprobando convenio...</p>
                        <p className='text-sm text-gray-500'>Por favor espere</p>
                    </div>
                </div>
            )}

            {/* Overlay global para rechazar convenio */}
            {loadingRechazarConvenio && (
                <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[60]'>
                    <div className='bg-white rounded-lg p-8 flex flex-col items-center space-y-4 shadow-2xl'>
                        <svg className="animate-spin h-16 w-16 text-red-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <p className='text-xl font-semibold text-gray-700'>Rechazando convenio...</p>
                        <p className='text-sm text-gray-500'>Por favor espere</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ConveniosContainer;
