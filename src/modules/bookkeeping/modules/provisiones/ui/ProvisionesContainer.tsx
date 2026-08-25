'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { ESTADOS_PROVISIONES, MONEDAS } from '../const';
import {
    PatrimonioOption,
    NuevaProvisionForm,
    ProvisionResponse,
    ProvisionItem,
    OriginadorOption,
    CuentaBancariaOption
} from '../interfaces/provisiones.interface';
import {
    getPatrimoniosProvisiones, getProvisionesByFiltro, getOriginadoresProvisiones, registrarProvision, getCuentasBancarias, getDocumentoProvision,
    getResumenCuentasBancarias, getProvisionById, actualizarProvision, actualizarEstadoMasivo, aprobarProvision, getAuthUsuario
} from '../services/provisiones.service';
import { toast } from 'react-toastify';
import { EyeIcon, PencilSquareIcon, ShieldExclamationIcon } from "@heroicons/react/24/outline";
import Select from "react-select";
import { getBankLogo } from "../const/bankLogoMap";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useDocumentoProvision } from '../hooks/useDocumentoProvision';
import PreviewDocumentoModal from '../component/modals/PreviewDocumentoModal';
import { useCuentasModal } from '../hooks/useCuentasBancarias';
import CuentasModal from '../component/modals/CuentasModal';
import DetalleProvisionModal from '../component/modals/DetalleProvisionModal';
import { useDetalleProvision } from '../hooks/useDetalleProvision';

const ProvisionesContainer: React.FC = () => {

    const idUser = Number(useAuthStore((state) => state.code));
    const documento = useDocumentoProvision();
    const detalleProvisionModal = useDetalleProvision({ idUser });
    // Estado para patrimonios
    const [patrimonios, setPatrimonios] = useState<PatrimonioOption[]>([]);
    const [selectedPatrimonio, setSelectedPatrimonio] = useState<string>('');
    const [selectedPatrimonioObj, setSelectedPatrimonioObj] = useState<PatrimonioOption | null>(null);
    const [searchTerm, setSearchTerm] = useState<string>('');
    const [showDropdown, setShowDropdown] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(false);

    // Estado para originadores
    const [originadores, setOriginadores] = useState<OriginadorOption[]>([]);
    const [loadingOriginadores, setLoadingOriginadores] = useState<boolean>(false);

    // Estado para cuentas bancarias
    const [cuentasBancarias, setCuentasBancarias] = useState<CuentaBancariaOption[]>([]);
    const [loadingCuentas, setLoadingCuentas] = useState<boolean>(false);

    // Estado para el input de monto
    const [isMontoFocused, setIsMontoFocused] = useState<boolean>(false);

    // Estado para filtros
    const [fechaDesde, setFechaDesde] = useState<string>('');
    const [fechaHasta, setFechaHasta] = useState<string>('');
    const [selectedEstado, setSelectedEstado] = useState<string>('');

    // Estado para provisiones
    const [provisiones, setProvisiones] = useState<ProvisionItem[]>([]);
    const [loadingProvisiones, setLoadingProvisiones] = useState<boolean>(false);
    const [hasSearched, setHasSearched] = useState<boolean>(false);

    // Estado para totales
    const [totalSoles, setTotalSoles] = useState<number>(0);
    const [totalDolares, setTotalDolares] = useState<number>(0);
    const [cuentasSoles, setCuentasSoles] = useState<number>(0);
    const [cuentasDolares, setCuentasDolares] = useState<number>(0);

    const [saldoDisponibleSoles, setSaldoDisponibleSoles] = useState<number>(0);
    const [saldoDisponibleDolares, setSaldoDisponibleDolares] = useState<number>(0);
    const [detalleCuentas, setDetalleCuentas] = useState<any[]>([]);
    const cuentasModal = useCuentasModal({ detalleCuentas });
    const [showModalCuentas, setShowModalCuentas] = useState(false);
    const [cuentasFiltradas, setCuentasFiltradas] = useState<any[]>([]);
    const [monedaModal, setMonedaModal] = useState<'Soles' | 'Dólares' | null>(null);

    // Estado para modal de nueva provisión
    const [showNuevaProvisionModal, setShowNuevaProvisionModal] = useState<boolean>(false);
    const [formData, setFormData] = useState<NuevaProvisionForm>({
        fechaRegistro: '',
        concepto: '',
        cuentaOrigen: '',
        originador: '',
        moneda: '',
        monto: '',
        archivo: null,
        codigoBanco: 0,
        fechaVencimiento: ''
    });
    const [savingProvision, setSavingProvision] = useState<boolean>(false);

    const [isEditing, setIsEditing] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [loadingEdit, setLoadingEdit] = useState(false);
    const [documentoExistente, setDocumentoExistente] = useState<{
        nombre: string;
        tamanio: number;
        tipo: string;
    } | null>(null);

    const [showDetalleModal, setShowDetalleModal] = useState(false);
    const [detalleProvision, setDetalleProvision] = useState<any>(null);
    const [loadingDetalle, setLoadingDetalle] = useState(false);

    // Ref para el dropdown
    const dropdownRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [selectedIds, setSelectedIds] = useState<number[]>([]);
    const [accionMasiva, setAccionMasiva] = useState<
        null | "Liberando" | "Rechazando"
    >(null);


    const [showConfirmLiberar, setShowConfirmLiberar] = useState(false);
    const [showConfirmRechazar, setShowConfirmRechazar] = useState(false);
    const [razonRechazo, setRazonRechazo] = useState("");
    const [montoLiberar, setMontoLiberar] = useState("");

    // Cargar patrimonios y originadores al montar el componente
    useEffect(() => {
        const loadData = async () => {
            console.log('🔄 Iniciando carga de datos...');
            setLoading(true);
            setLoadingOriginadores(true);

            try {
                // Cargar patrimonios y originadores en paralelo
                console.log('📡 Llamando APIs...');
                const [patrimoniosResponse, originadoresResponse] = await Promise.all([
                    getPatrimoniosProvisiones(),
                    getOriginadoresProvisiones()
                ]);

                console.log('✅ Patrimonios recibidos:', patrimoniosResponse);
                console.log('✅ Originadores recibidos:', originadoresResponse);

                setPatrimonios(patrimoniosResponse);
                setOriginadores(originadoresResponse);
            } catch (error) {
                console.error('❌ Error cargando datos:', error);
            } finally {
                setLoading(false);
                setLoadingOriginadores(false);
                console.log('🏁 Carga de datos completada');
            }
        };

        loadData();
    }, []);

    // Manejar clicks fuera del dropdown
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setShowDropdown(false);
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

    // Función para cargar cuentas bancarias basado en el patrimonio seleccionado
    const cargarCuentasBancarias = async (patrimonio: PatrimonioOption) => {
        if (!patrimonio.libreria) {
            console.log('⚠️ No hay librería en el patrimonio seleccionado');
            setCuentasBancarias([]);
            return;
        }

        setLoadingCuentas(true);
        try {
            console.log('🔍 Cargando cuentas bancarias para librería:', patrimonio.libreria);
            const cuentas = await getCuentasBancarias(patrimonio.libreria);

            setCuentasBancarias(cuentas);
            console.log('✅ Cuentas bancarias cargadas:', cuentas);
        } catch (error) {
            console.error('❌ Error cargando cuentas bancarias:', error);
            setCuentasBancarias([]);
        } finally {
            setLoadingCuentas(false);
        }
    };

    const cargarResumenCuentas = async (patrimonio: PatrimonioOption) => {
        if (!patrimonio.libreria || !patrimonio.codemp) {
            console.log('⚠️ Falta librería o codemp');
            setSaldoDisponibleSoles(0);
            setSaldoDisponibleDolares(0);
            setDetalleCuentas([]);
            return;
        }

        try {
            console.log('Cargando resumen para:', patrimonio.libreria, patrimonio.codemp);

            const resumen = await getResumenCuentasBancarias(
                patrimonio.libreria,
                patrimonio.codemp
            );

            setSaldoDisponibleSoles(resumen.totalSolesDisponibles);
            setSaldoDisponibleDolares(resumen.totalDolaresDisponibles);
            setDetalleCuentas(resumen.cuentasBancarias);

            console.log('Resumen cargado:', resumen);

        } catch (error) {
            console.error('Error cargando resumen:', error);
            setSaldoDisponibleSoles(0);
            setSaldoDisponibleDolares(0);
            setDetalleCuentas([]);
        }
    };

    const abrirModalCuentas = (moneda: 'Soles' | 'Dólares') => {
        const filtradas = detalleCuentas.filter(
            (c) => c.moneda === moneda
        );

        setMonedaModal(moneda);
        setCuentasFiltradas(filtradas);
        setShowModalCuentas(true);
    };

    // Función para verificar si la moneda fue establecida automáticamente
    const isMonedaAutomatica = () => {
        if (!formData.cuentaOrigen) return false;
        const cuentaSeleccionada = cuentasBancarias.find(cuenta => cuenta.value === formData.cuentaOrigen);
        return cuentaSeleccionada && cuentaSeleccionada.monedaNombre && formData.moneda === cuentaSeleccionada.monedaNombre;
    };

    // Función para manejar cambio de cuenta bancaria
    const handleChangeCuentaBancaria = (cuentaValue: string) => {
        // Encontrar la cuenta seleccionada para obtener su moneda
        const cuentaSeleccionada = cuentasBancarias.find(cuenta => cuenta.value === cuentaValue);
        console.log("cuentaSeleccionada");
        console.log(cuentaSeleccionada);
        if (cuentaSeleccionada && cuentaSeleccionada.monedaNombre) {
            // Actualizar tanto la cuenta como la moneda automáticamente
            setFormData({
                ...formData,
                cuentaOrigen: cuentaValue,
                moneda: cuentaSeleccionada.monedaNombre,
                codigoBanco: Number(cuentaSeleccionada.banco)
            });
            console.log('💰 Moneda establecida automáticamente:', cuentaSeleccionada.monedaNombre);
        } else {
            // Solo actualizar la cuenta si no se encuentra moneda
            setFormData({ ...formData, cuentaOrigen: cuentaValue });
        }
    };

    // Manejar selección de patrimonio
    const handleSelectPatrimonio = (patrimonio: PatrimonioOption) => {
        setSelectedPatrimonio(patrimonio.value);
        setSelectedPatrimonioObj(patrimonio);
        setSearchTerm(patrimonio.label);
        setShowDropdown(false);

        // Cargar cuentas bancarias para el nuevo patrimonio
        cargarCuentasBancarias(patrimonio);
        cargarResumenCuentas(patrimonio);
    };

    // Manejar teclas de navegación
    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Escape') {
            setShowDropdown(false);
        }
    };

    // Función para buscar provisiones
    const handleBuscar = async () => {
        // Validar que se haya seleccionado un patrimonio/empresa
        if (!selectedPatrimonioObj || !selectedPatrimonioObj.codemp) {
            toast.error('Por favor seleccione un patrimonio/empresa antes de buscar.');
            return;
        }

        setLoadingProvisiones(true);
        setHasSearched(true);

        try {
            console.log('🔍 Iniciando búsqueda de provisiones...');
            console.log('📊 Filtros aplicados:');
            console.log('  - Estado:', selectedEstado || 'Todos');
            console.log('  - Fecha desde:', fechaDesde || 'No especificada');
            console.log('  - Fecha hasta:', fechaHasta || 'No especificada');
            console.log('  - Código Empresa:', selectedPatrimonioObj.codemp);

            // Preparar parámetros para la API
            const filtros: {
                estado?: string;
                fechaInicio?: string;
                fechaFin?: string;
                codEmp?: string; // Agregar código de empresa
            } = {};

            // Solo agregar estado si no es vacío y no es "Todos los estados"
            if (selectedEstado && selectedEstado !== '' && selectedEstado !== 'Todos los estados') {
                filtros.estado = selectedEstado;
            }

            // Convertir fechas al formato requerido (YYYY-MM-DD)
            if (fechaDesde) {
                filtros.fechaInicio = fechaDesde;
            }

            if (fechaHasta) {
                filtros.fechaFin = fechaHasta;
            }

            // Agregar código de empresa (REQUERIDO)
            filtros.codEmp = selectedPatrimonioObj.codemp;

            console.log('📤 Enviando filtros a API:', filtros);

            // Llamar a la nueva API
            const response = await getProvisionesByFiltro(filtros);

            console.log('✅ Respuesta de la API:', response);
            setProvisiones(response.body.lista);

            // Calcular totales basados en los datos reales recibidos
            const { totalSoles, totalDolares, cuentasSoles, cuentasDolares } = calcularTotales(response.body.lista);
            setTotalSoles(totalSoles);
            setTotalDolares(totalDolares);
            setCuentasSoles(cuentasSoles);
            setCuentasDolares(cuentasDolares);

        } catch (error) {
            console.error('❌ Error buscando provisiones:', error);
            toast.error('Error al buscar provisiones: ' + (error as any).message);
            // En caso de error, limpiar resultados
            setProvisiones([]);
            setTotalSoles(0);
            setTotalDolares(0);
            setCuentasSoles(0);
            setCuentasDolares(0);
        } finally {
            setLoadingProvisiones(false);
        }
    };


    const handleEditarProvision = async (provision: ProvisionItem) => {
        if (!provision.id_proviope) {
            toast.error("No se encontró el ID de la provisión");
            return;
        }

        try {
            setLoadingEdit(true);
            const data = await getProvisionById(Number(provision.id_proviope));

            console.log("Provisión cargada:", data);

            setIsEditing(true);
            setEditingId(data.idPreviope);

            // Mapear datos backend → formulario
            setFormData({
                fechaRegistro: data.fechRegistro,
                concepto: data.concepto,
                cuentaOrigen: data.cuenta,
                originador: data.codCliente?.toString(),
                moneda: data.moneda === 1 ? "PEN" : "USD",
                monto: data.monto?.toString(),
                archivo: null,
                codigoBanco: data.codigoBanco,
                fechaVencimiento: data.fechaVencimiento
            });

            setShowNuevaProvisionModal(true);
            setDocumentoExistente({
                nombre: data.nombreArchivo,
                tamanio: data.tamanioArchivo,
                tipo: data.tipoArchivo
            });

        } catch (error) {
            toast.error("Error cargando la provisión");
        } finally {
            setLoadingEdit(false);
        }
    };

    const handleVerProvision = async (provision: ProvisionItem) => {
        if (!provision.id_proviope) {
            toast.error("No se encontró el ID");
            return;
        }

        try {
            setLoadingDetalle(true);
            setShowDetalleModal(true);

            const data = await getProvisionById(Number(provision.id_proviope));

            setDetalleProvision(data);

        } catch (error) {
            toast.error("Error cargando detalle");
            setShowDetalleModal(false);
        } finally {
            setLoadingDetalle(false);
        }
    };


    const handleCambiarEstadoMasivo = async (estado: "Liberado" | "Rechazado",
        razonRechazo?: string | null,
        montoLiberar?: number
    ) => {
        if (selectedIds.length === 0) {
            toast.warning("Debe seleccionar al menos una provisión");
            return;
        }

        const seleccionadas = provisiones.filter(p =>
            selectedIds.includes(Number(p.id_proviope))
        );

        const hayInvalidas = seleccionadas.some(
            p => p.estado !== "Retenido"
        );

        if (hayInvalidas) {
            toast.warning(
                "Solo se pueden liberar o rechazar provisiones en estado Retenido"
            );

            return;
        }

        if (estado === "Liberado") {
            console.log(seleccionadas);
            const algunaSinAprobaciones = seleccionadas.some(
                p =>
                    p.cantidadAprobaciones !== p.cantidadAprobadores
            );

            if (algunaSinAprobaciones) {
                toast.error(
                    "Una de las provisiones no tiene las aprobaciones requeridas"
                );
                return;
            }
        }

        try {
            setAccionMasiva(
                estado === "Liberado" ? "Liberando" : "Rechazando"
            );
            await actualizarEstadoMasivo({
                ids: selectedIds,
                estado,
                razonRechazo: estado === "Rechazado"
                    ? razonRechazo?.trim() ?? ""
                    : "",
                montoLiberar: estado === "Liberado" ? montoLiberar : undefined
            });

            toast.success(
                `Provisiones ${estado === "Liberado" ? "liberadas" : "rechazadas"} correctamente`
            );

            // Refrescar datos si hay un patrimonio seleccionado
            if (selectedPatrimonio) {
                handleBuscar();
            }

            setSelectedIds([]);

        } catch (error) {
            console.log(error);
            if (
                error?.response?.code ===
                "ESTADO_INVALIDO_TRANSICION") {
                toast.error(error.response.message);
            } else {
                toast.error("Error actualizando estado");
            }
        } finally {
            setAccionMasiva(null);
        }
    };

    // Función auxiliar para calcular totales
    const calcularTotales = (provisiones: ProvisionItem[]) => {
        let totalSoles = 0;
        let totalDolares = 0;
        let cuentasSoles = 0;
        let cuentasDolares = 0;

        provisiones.forEach(provision => {
            if (provision.estado !== 'Retenido') return;
            if (provision.moneda?.toLowerCase().includes('sol') || provision.moneda === 'PEN' || provision.moneda === 'S/') {
                totalSoles += provision.saldoDisponible || 0;
                cuentasSoles++;
            } else if (provision.moneda?.toLowerCase().includes('dól') || provision.moneda === 'USD' || provision.moneda === '$') {
                totalDolares += provision.saldoDisponible || 0;
                cuentasDolares++;
            }
        });

        return { totalSoles, totalDolares, cuentasSoles, cuentasDolares };
    };

    // Función para limpiar filtros
    const handleLimpiar = () => {
        setFechaDesde('');
        setFechaHasta('');
        setSelectedEstado('');
        setSelectedPatrimonio('');
        setSelectedPatrimonioObj(null);
        setSearchTerm('');
        setProvisiones([]);
        setHasSearched(false);
        setTotalSoles(0);
        setTotalDolares(0);
        setCuentasSoles(0);
        setCuentasDolares(0);
        setCuentasBancarias([]); // Limpiar cuentas bancarias

        // Limpiar formulario si está abierto
        if (showNuevaProvisionModal) {
            setFormData({
                ...formData,
                cuentaOrigen: '',
                moneda: ''
            });
        }

        console.log('🧹 Filtros limpiados');
    };

    // Función para abrir modal de nueva provisión
    const handleNuevaProvision = () => {
        setIsEditing(false);
        setEditingId(null);
        setDocumentoExistente(null);
        setFormData({
            fechaRegistro: new Date().toISOString().split('T')[0], // Fecha actual
            concepto: '',
            cuentaOrigen: '',
            originador: '',
            moneda: '',
            monto: '',
            archivo: null,
            codigoBanco: 0,
            fechaVencimiento: ''
        });
        setShowNuevaProvisionModal(true);
    };

    // Función para cerrar modal de nueva provisión
    const handleCerrarModal = () => {
        setShowNuevaProvisionModal(false);
        setIsEditing(false);
        setEditingId(null);
        setDocumentoExistente(null);
        setFormData({
            fechaRegistro: '',
            concepto: '',
            cuentaOrigen: '',
            originador: '',
            moneda: '',
            monto: '',
            archivo: null,
            codigoBanco: 0,
            fechaVencimiento: ''
        });
    };

    // Función para guardar nueva provisión
    const handleGuardarProvision = async () => {
        setSavingProvision(true);
        try {
            // Validaciones
            if (!selectedPatrimonioObj) {
                toast.error('No hay patrimonio seleccionado.');
                return;
            }

            if (!formData.concepto) {
                toast.error('Por favor seleccione un concepto');
                return;
            }

            if (!formData.cuentaOrigen) {
                toast.error('Por favor ingrese la cuenta de origen');
                return;
            }

            if (!formData.originador) {
                toast.error('Por favor seleccione un originador');
                return;
            }

            if (!formData.moneda) {
                toast.error('Por favor seleccione una moneda');
                return;
            }

            if (!formData.monto) {
                toast.error('Por favor ingrese el monto');
                return;
            }

            if (!formData.archivo && !documentoExistente) {
                toast.error('Por favor adjunte un archivo');
                return;
            }

            // Obtener el originador seleccionado para extraer ccli01 (codcliente)
            const originadorSeleccionado = originadores.find(orig => orig.value === formData.originador);

            if (!originadorSeleccionado) {
                toast.error('No se encontró el originador seleccionado');
                return;
            }

            // Convertir moneda a código numérico
            const monedaCodigo = formData.moneda === 'PEN' ? '1' : formData.moneda === 'USD' ? '2' : '1';

            // Preparar datos para la API
            const datosRegistro = {
                codEmp: selectedPatrimonioObj.codemp,
                concepto: formData.concepto,
                cuenta: formData.cuentaOrigen,
                codCliente: originadorSeleccionado.value, // ccli01
                originador: originadorSeleccionado.label, // nruc01 - nbr101
                moneda: monedaCodigo,
                monto: formData.monto,
                archivo: formData.archivo,
                codigoBanco: formData.codigoBanco,
                fechaVencimiento: formData.fechaVencimiento
            };


            // Llamar a la API
            if (isEditing && editingId) {
                await actualizarProvision(editingId, datosRegistro);
                toast.success('Provisión actualizada exitosamente');
            } else {
                await registrarProvision(datosRegistro as any);
                toast.success('Provisión guardada exitosamente');
            }

            handleCerrarModal();

            // Refrescar datos si hay un patrimonio seleccionado
            if (selectedPatrimonio) {
                handleBuscar();
            }
        } catch (error) {
            toast.error(
                isEditing
                    ? 'Error al actualizar la provisión'
                    : 'Error al guardar la provisión'
            );
        } finally {
            setSavingProvision(false);
        }
    };

    // Función para obtener el color del estado
    const getEstadoColor = (estado: string) => {
        switch (estado.toLowerCase()) {
            case 'retenido':
                return 'bg-yellow-100 text-yellow-800';
            case 'liberado':
                return 'bg-green-100 text-green-800';
            case 'rechazado':
                return 'bg-red-100 text-red-800';
            case 'pendiente':
                return 'bg-blue-100 text-blue-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    // Estados para el modal de vista previa
    const [modalPreview, setModalPreview] = useState(false);
    const [documentUrl, setDocumentUrl] = useState<string>('');
    const [currentProvision, setCurrentProvision] = useState<ProvisionItem | null>(null);
    const [loadingDocument, setLoadingDocument] = useState(false);
    const [documentError, setDocumentError] = useState<string>('');

    // Función para obtener el PDF como blob y crear un objeto URL
    const fetchDocumentBlob = async (apiUrl: string) => {
        try {
            setLoadingDocument(true);
            setDocumentError('');

            console.log('🔄 Descargando PDF para vista previa:', apiUrl);

            const response = await fetch(apiUrl);

            if (!response.ok) {
                throw new Error(`Error ${response.status}: ${response.statusText}`);
            }

            const blob = await response.blob();
            console.log('✅ PDF descargado, tamaño:', blob.size, 'bytes');

            // Crear un objeto URL para el blob
            const objectUrl = URL.createObjectURL(blob);
            console.log('✅ Objeto URL creado:', objectUrl);

            return objectUrl;
        } catch (error) {
            console.error('❌ Error descargando PDF:', error);
            throw error;
        } finally {
            setLoadingDocument(false);
        }
    };

    // Función para manejar la vista previa del documento
    const handlePreviewDocument = async (provision: ProvisionItem) => {

        // Verificar que tengamos un ID válido del backend
        if (!provision.id_proviope) {
            console.error('❌ ID de provisión no encontrado. Campos disponibles:', Object.keys(provision));
            console.error('❌ Valor de id_proviope:', provision.id_proviope);
            toast.error('No se encontró el ID de la provisión.');
            return;
        }

        // Establecer el estado para abrir el modal
        setCurrentProvision(provision);
        setModalPreview(true);
        setDocumentUrl('');
        setDocumentError('');

        try {
            // Construir URL directa de la API que muestra el PDF usando el ID real
            const apiUrl = `${process.env.NEXT_PUBLIC_API_URL}st-provisiones/api/provisiones/${provision.id_proviope}/documento`;

            // Obtener el PDF como blob y crear objeto URL
            const objectUrl = await fetchDocumentBlob(apiUrl);
            setDocumentUrl(objectUrl);
        } catch (error) {
            console.error('❌ Error obteniendo documento:', error);
            setDocumentError('Error al cargar el documento: ' + (error as any).message);
        }
    };

    // Función para descargar el documento
    const handleDownloadDocument = () => {
        if (currentProvision?.id_proviope) {
            // Crear un enlace temporal para forzar la descarga
            const apiUrl = `${process.env.NEXT_PUBLIC_API_URL}st-provisiones/api/provisiones/${currentProvision.id_proviope}/documento`;
            const link = document.createElement('a');
            link.href = apiUrl;
            // Nombre más descriptivo para el archivo descargado
            const fileName = `Provision_${currentProvision.id_proviope}_${currentProvision.concepto?.replace(/[^a-zA-Z0-9]/g, '_') || 'documento'}.pdf`;
            link.download = fileName;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    };

    // Función para cerrar el modal de vista previa
    const handleClosePreview = () => {
        setModalPreview(false);
        // Limpiar el objeto URL para liberar memoria
        if (documentUrl && documentUrl.startsWith('blob:')) {
            URL.revokeObjectURL(documentUrl);
        }
        setDocumentUrl('');
        setCurrentProvision(null);
        setDocumentError('');
    };

    // Función para formatear montos
    const formatMonto = (monto: number) => {
        return new Intl.NumberFormat('es-PE', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(monto);
    };

    // Función para formatear el input de monto mientras se escribe
    const formatMontoInput = (value: string): string => {
        // Remover todo excepto números y puntos decimales
        const numericValue = value.replace(/[^\d.]/g, '');

        // Convertir a número para formatear
        const number = parseFloat(numericValue);

        if (isNaN(number)) {
            return '';
        }

        // Formatear con separadores de miles y 2 decimales
        return new Intl.NumberFormat('es-PE', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(number);
    };

    // Función para obtener el valor numérico del monto formateado
    const getNumericValue = (formattedValue: string): string => {
        return formattedValue.replace(/[^\d.]/g, '');
    };

    // Función para manejar cambio en el campo monto
    const handleMontoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const inputValue = e.target.value;

        // Si está vacío, limpiar
        if (inputValue === '') {
            setFormData({ ...formData, monto: '' });
            return;
        }

        // Obtener solo números y punto decimal
        const numericValue = inputValue.replace(/[^\d.]/g, '');

        // Validar que no tenga más de 2 decimales
        const parts = numericValue.split('.');
        if (parts.length > 2) return; // Más de un punto decimal
        if (parts[1] && parts[1].length > 2) return; // Más de 2 decimales

        // Actualizar el estado con el valor numérico
        setFormData({ ...formData, monto: numericValue });
    };

    // Función para mostrar el monto formateado en el input
    const getDisplayMonto = (): string => {
        if (!formData.monto || formData.monto === '') return '';

        // Si está enfocado, mostrar el valor sin formato para editar
        if (isMontoFocused) {
            return formData.monto;
        }

        // Si no está enfocado, mostrar formateado
        const number = parseFloat(formData.monto);
        if (isNaN(number)) return '';

        return formatMonto(number);
    };

    // Función para manejar cuando el input recibe foco
    const handleMontoFocus = () => {
        setIsMontoFocused(true);
    };

    // Función para manejar cuando el input pierde foco
    const handleMontoBlur = () => {
        setIsMontoFocused(false);

        // Validar y formatear el valor al perder foco
        if (formData.monto) {
            const number = parseFloat(formData.monto);
            if (!isNaN(number)) {
                // Asegurar 2 decimales
                setFormData({ ...formData, monto: number.toFixed(2) });
            }
        }
    };

    const handleSelectOne = (id: number) => {
        setSelectedIds(prev =>
            prev.includes(id)
                ? prev.filter(itemId => itemId !== id)
                : [...prev, id]
        );
    };


    const handleSelectAll = () => {
        if (selectedIds.length === provisiones.length) {
            setSelectedIds([]);
        } else {
            setSelectedIds(provisiones.map(item => Number(item.id_proviope)));
        }
    };

    const handleAprobarProvision = async () => {
        if (!detalleProvision?.idPreviope) return;

        try {
            await aprobarProvision(detalleProvision.idPreviope, idUser);

            toast.success("Provisión aprobada correctamente");

            setDetalleProvision((prev: any) => {
                if (!prev) return prev;
                return {
                    ...prev,
                    aprobadores: prev.aprobadores.map((a: any) =>
                        a.codUsu === idUser
                            ? { ...a, status: 1 }
                            : a
                    )
                };
            });

        } catch (error: any) {
            if (error?.response?.code === "NO_ES_APROBADOR") {
                toast.error("No estás autorizado para aprobar esta provisión");
            } else if (error?.response?.code === "YA_APROBADO") {
                toast.warning("Ya aprobaste esta provisión");
            } else {
                toast.error("Error al aprobar la provisión");
            }
        }
    };

    const InfoItem = ({
        label,
        value,
        icon
    }: {
        label: string;
        value: React.ReactNode;
        icon: string;
    }) => (
        <div className="flex items-start gap-3">
            <div className="w-9 h-9 bg-gray-100 rounded-lg flex items-center justify-center text-lg">
                {icon}
            </div>
            <div>
                <p className="text-gray-500">{label}</p>
                <div className="font-medium text-gray-800">{value}</div>
            </div>
        </div>
    );

    const ArchivoItem = ({
        nombre,
        tamanio,
        onRemove
    }: {
        nombre: string;
        tamanio: number;
        onRemove: () => void;
    }) => (
        <div className='mt-4'>
            <div className='flex items-center justify-between p-4 bg-white border rounded-lg shadow-sm'>
                <div className='flex items-center gap-3'>
                    <div className='w-10 h-10 flex items-center justify-center bg-blue-100 rounded-lg'>
                        📄
                    </div>

                    <div>
                        <p className='text-sm font-medium text-gray-700'>
                            {nombre}
                        </p>
                        <p className='text-xs text-gray-400'>
                            {(tamanio / 1024).toFixed(0)} KB
                        </p>
                    </div>
                </div>

                <button
                    type='button'
                    onClick={onRemove}
                    className='text-red-500 hover:text-red-700'
                >
                    ✕
                </button>
            </div>

            <div className='mt-2 h-2 bg-gray-200 rounded-full'>
                <div className='h-2 bg-blue-600 rounded-full w-full'></div>
            </div>
        </div>
    );

    const miAprobacion = detalleProvision?.aprobadores?.find(
        (a: any) => a.codUsu === idUser
    );

    const puedeAprobar = miAprobacion?.status === 0;
    const yaAprobo = miAprobacion?.status === 1;


    const [esAprobador, setEsAprobador] = useState(false);

    useEffect(() => {
        const fetchAuth = async () => {
            try {
                const data = await getAuthUsuario(idUser);
                setEsAprobador(data.esAprobador);
            } catch (error) {
                console.error("Error cargando permisos:", error);
            }
        };

        if (idUser) {
            fetchAuth();
        }
    }, [idUser]);

    const puedeLiberar = useMemo(() => {
        const hayResultados = provisiones?.length > 0;

        return esAprobador && hayResultados;
    }, [esAprobador, provisiones]);


    const confirmarLiberacion = async () => {
        if (esLiberacionIndividual) {
            const monto = Number(montoLiberar);

            if (!monto || monto <= 0) {
                toast.error("Ingrese un monto válido a liberar");
                return;
            }

            if (provisionSeleccionada?.saldoDisponible != null &&
                monto > provisionSeleccionada.saldoDisponible) {
                toast.error("El monto no puede superar el saldo disponible");
                return;
            }
        }

        setShowConfirmLiberar(false);

        await handleCambiarEstadoMasivo(
            "Liberado",
            null,
            esLiberacionIndividual ? Number(montoLiberar) : undefined
        );

        setMontoLiberar("");
    };

    const confirmarRechazo = async () => {
        if (!razonRechazo.trim()) return;

        setShowConfirmRechazar(false);

        await handleCambiarEstadoMasivo(
            "Rechazado",
            razonRechazo
        );

        setRazonRechazo("");
    };

    const provisionSeleccionada = useMemo(() => {
        if (selectedIds.length !== 1) return null;

        return provisiones.find(
            p => Number(p.id_proviope) === selectedIds[0]
        );
    }, [selectedIds, provisiones]);

    const esLiberacionIndividual = selectedIds.length === 1;

    const formatFecha = (fecha?: string) => {
        if (!fecha) return '-';

        const [year, month, day] = fecha.split('-');

        return `${day}/${month}/${year}`;
    };

    return (
        <div className='w-full space-y-6 p-6'>
            <h1 className='text-2xl font-bold'>Provisiones</h1>

            {/* Sección de totales */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                {/* Total Soles */}
                <div className='bg-white p-6 rounded-lg shadow flex items-center space-x-4'>
                    <div className='w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center'>
                        <svg className='w-6 h-6 text-blue-600' fill='currentColor' viewBox='0 0 20 20'>
                            <path d='M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z' />
                        </svg>
                    </div>
                    <div className='flex-1'>
                        <div className='flex justify-between items-center mb-1'>
                            <span className='text-sm text-gray-600'>Total soles</span>
                            <button onClick={() => cuentasModal.abrirModalCuentas('Soles')} className='text-blue-200 text-sm hover:underline'>Ver más</button>
                        </div>
                        <div className='text-sm text-gray-500 mb-1'>({cuentasSoles} Cuentas)</div>

                        <div className='flex items-end justify-between mt-2'>
                            {/* Saldo provisionado */}
                            <div>
                                <div className='text-2xl font-bold text-gray-900'>
                                    S/ {formatMonto(totalSoles)}
                                </div>
                                <div className='text-xs text-gray-500'>
                                    Saldo provisionado
                                </div>
                            </div>

                            {/* Separador */}
                            <div className='h-10 border-l border-gray-300 mx-4'></div>

                            {/* Saldo disponible */}
                            <div>
                                <div className='text-2xl font-bold text-gray-900'>
                                    S/ {formatMonto(saldoDisponibleSoles - totalSoles)}
                                </div>
                                <div className='text-xs text-gray-500'>
                                    Saldo disponible
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Total Dólares */}
                <div className='bg-white p-6 rounded-lg shadow flex items-center space-x-4'>
                    <div className='w-12 h-12 bg-green-100 rounded-full flex items-center justify-center'>
                        <svg className='w-6 h-6 text-green-600' fill='currentColor' viewBox='0 0 20 20'>
                            <path d='M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z' />
                            <path fillRule='evenodd' d='M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z' clipRule='evenodd' />
                        </svg>
                    </div>
                    <div className='flex-1'>
                        <div className='flex justify-between items-center mb-1'>
                            <span className='text-sm text-gray-600'>Total dólares</span>
                            <button onClick={() => cuentasModal.abrirModalCuentas('Dólares')} className='text-blue-600 text-sm hover:underline'>Ver más</button>
                        </div>
                        <div className='text-sm text-gray-500 mb-1'>({cuentasDolares} Cuentas)</div>
                        <div className='flex items-end justify-between mt-2'>
                            {/* Saldo provisionado */}
                            <div>
                                <div className='text-2xl font-bold text-gray-900'>
                                    $ {formatMonto(totalDolares)}
                                </div>
                                <div className='text-xs text-gray-500'>
                                    Saldo provisionado
                                </div>
                            </div>

                            {/* Separador */}
                            <div className='h-10 border-l border-gray-300 mx-4'></div>

                            {/* Saldo disponible */}
                            <div>
                                <div className='text-2xl font-bold text-gray-900'>
                                    $ {formatMonto(saldoDisponibleDolares - totalDolares)}
                                </div>
                                <div className='text-xs text-gray-500'>
                                    Saldo disponible
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Sección de filtros - Layout horizontal */}
            <div className='bg-white p-6 rounded-lg shadow space-y-4'>
                <h2 className='text-lg font-semibold mb-4'>Buscar Provisiones</h2>

                {/* Primera fila - Filtros principales */}
                <div className='flex flex-wrap gap-4 items-end'>
                    {/* Fecha Desde */}
                    <div className='flex-1 min-w-40'>
                        <label className='block text-sm font-medium text-gray-700 mb-1'>Fecha desde</label>
                        <input
                            type='date'
                            className='w-full border border-gray-300 rounded-md px-3 py-2'
                            value={fechaDesde}
                            onChange={(e) => setFechaDesde(e.target.value)}
                        />
                    </div>

                    {/* Fecha Hasta */}
                    <div className='flex-1 min-w-40'>
                        <label className='block text-sm font-medium text-gray-700 mb-1'>Fecha hasta</label>
                        <input
                            type='date'
                            className='w-full border border-gray-300 rounded-md px-3 py-2'
                            value={fechaHasta}
                            onChange={(e) => setFechaHasta(e.target.value)}
                        />
                    </div>

                    {/* Estado */}
                    <div className='flex-1 min-w-40'>
                        <label className='block text-sm font-medium text-gray-700 mb-1'>Estado</label>
                        <select
                            className='w-full border border-gray-300 rounded-md px-3 py-2'
                            value={selectedEstado}
                            onChange={(e) => setSelectedEstado(e.target.value)}
                        >
                            <option value=''>Todos los estados</option>
                            {ESTADOS_PROVISIONES.map((estado) => (
                                <option key={estado.value} value={estado.value}>
                                    {estado.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Botones de acción */}
                    <div className='flex space-x-2'>
                        <button
                            className='bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors disabled:bg-blue-300'
                            onClick={handleBuscar}
                            disabled={loadingProvisiones}
                        >
                            {loadingProvisiones ? 'Buscando...' : 'Buscar'}
                        </button>
                        <button
                            className='bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 transition-colors'
                            onClick={handleLimpiar}
                        >
                            Limpiar
                        </button>
                    </div>
                </div>

                {/* Segunda fila - Selector de Patrimonio */}
                <div className='relative patrimonio-search' ref={dropdownRef}>
                    <label className='block text-sm font-medium text-gray-700 mb-1'>Patrimonio</label>
                    <input
                        type='text'
                        placeholder='Seleccione patrimonio...'
                        className='w-full border border-gray-300 rounded-md px-3 py-2'
                        value={searchTerm}
                        onChange={(e) => {
                            setSearchTerm(e.target.value);
                            setShowDropdown(true);
                            if (e.target.value === '') {
                                setSelectedPatrimonio('');
                                setSelectedPatrimonioObj(null);
                                setCuentasBancarias([]); // Limpiar cuentas cuando se borre el patrimonio

                                // Limpiar cuenta y moneda del formulario si está abierto
                                if (showNuevaProvisionModal) {
                                    setFormData({
                                        ...formData,
                                        cuentaOrigen: '',
                                        moneda: ''
                                    });
                                }
                            }
                        }}
                        onFocus={() => setShowDropdown(true)}
                        onKeyDown={handleKeyDown}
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

                {/* Tercera fila - Botones adicionales */}
                <div className='flex space-x-2 pt-2'>
                    <button
                        onClick={() => setShowConfirmRechazar(true)}
                        disabled={selectedIds.length === 0}
                        className={`px-4 py-2 rounded-md text-white ${selectedIds.length === 0
                            ? "bg-gray-400 cursor-not-allowed"
                            : "bg-red-600 hover:bg-red-700"
                            }`}>
                        Rechazar
                    </button>
                    <button
                        onClick={() => setShowConfirmLiberar(true)}
                        disabled={!puedeLiberar}
                        className={`px-4 py-2 rounded-md text-white ${!puedeLiberar
                            ? "bg-gray-400 cursor-not-allowed"
                            : "bg-blue-600 hover:bg-blue-700"
                            }`}>
                        Liberar provisión
                    </button>
                    <button
                        className={`px-4 py-2 rounded-md transition-colors ${selectedPatrimonio
                            ? 'bg-blue-500 text-white hover:bg-blue-600'
                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            }`}
                        onClick={handleNuevaProvision}
                        disabled={!selectedPatrimonio}
                        title={!selectedPatrimonio ? 'Seleccione un patrimonio primero' : 'Crear nueva provisión'}
                    >
                        Nueva Provisión
                    </button>
                </div>
            </div>

            {/* Tabla de resultados */}
            {hasSearched && (
                <div className='bg-white rounded-lg shadow overflow-hidden'>
                    <div className='px-6 py-4 border-b border-gray-200'>
                        <h3 className='text-lg font-semibold'>
                            Resultados de búsqueda
                            {provisiones.length > 0 && ` (${provisiones.length} registros)`}
                        </h3>
                    </div>

                    {loadingProvisiones ? (
                        <div className='flex justify-center items-center p-8'>
                            <div className='animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full'></div>
                            <span className='ml-2'>Buscando provisiones...</span>
                        </div>
                    ) : provisiones.length === 0 ? (
                        <div className='text-center p-8 text-gray-500'>
                            No se encontraron provisiones con los filtros seleccionados
                        </div>
                    ) : (
                        <div className='overflow-x-auto'>
                            <table className='min-w-full divide-y divide-gray-200'>
                                <thead className='bg-blue-600'>
                                    <tr>
                                        <th className='px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider'>
                                            <input
                                                type="checkbox"
                                                checked={
                                                    provisiones.length > 0 && selectedIds.length === provisiones.length
                                                }
                                                onChange={handleSelectAll}
                                                className="w-4 h-4 accent-blue-600 cursor-pointer"
                                            />
                                        </th>
                                        <th className='px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider'>
                                            Fecha Registro
                                        </th>
                                        <th className='px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider'>
                                            Fecha Vencimiento
                                        </th>
                                        <th className='px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider'>
                                            Cuenta Origen
                                        </th>
                                        <th className='px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider'>
                                            Concepto
                                        </th>
                                        <th className='px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider'>
                                            Moneda
                                        </th>
                                        <th className='px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider'>
                                            Monto
                                        </th>
                                        <th className='px-6 py-3 text-left text-xs font-medium text-white uppercase'>
                                            Total Liberado
                                        </th>
                                        <th className='px-6 py-3 text-left text-xs font-medium text-white uppercase'>
                                            Saldo Disponible
                                        </th>
                                        <th className='px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider'>
                                            Documento
                                        </th>
                                        <th className='px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider'>
                                            Estado
                                        </th>
                                        <th className='px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider'>
                                            Acciones
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className='bg-white divide-y divide-gray-200'>
                                    {provisiones.map((provision, index) => (
                                        <tr key={index} className='hover:bg-gray-50'>
                                            <td className='px-6 py-4 whitespace-nowrap'>
                                                <input
                                                    type="checkbox"
                                                    checked={selectedIds.includes(Number(provision.id_proviope))}
                                                    onChange={() => handleSelectOne(Number(provision.id_proviope))}
                                                    className="w-4 h-4 accent-blue-600 cursor-pointer"
                                                />
                                            </td>
                                            <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-900'>
                                                {formatFecha(provision.fechaRegistro)}
                                            </td>
                                            <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-900'>
                                                {formatFecha(provision.fechaVencimiento)}
                                            </td>
                                            <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-900'>
                                                <div className="flex items-center gap-2">
                                                    <img
                                                        src={getBankLogo(provision.codigoBanco)}
                                                        alt="Banco"
                                                        className="w-6 h-6 object-contain"
                                                    />
                                                    <span>{provision.cuentaOrigen}</span>
                                                </div>
                                            </td>
                                            <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-900'>
                                                {provision.concepto}
                                            </td>
                                            <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-900'>
                                                {provision.moneda}
                                            </td>
                                            <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-900'>
                                                {provision.moneda === 'Soles' ? 'S/' : '$'} {formatMonto(provision.monto)}
                                            </td>
                                            <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-900'>
                                                {provision.moneda === 'Soles' ? 'S/' : '$'} {formatMonto(provision.totalLiberado || 0)}
                                            </td>

                                            <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-900'>
                                                {provision.moneda === 'Soles' ? 'S/' : '$'} {formatMonto(provision.saldoDisponible || 0)}
                                            </td>
                                            <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-900'>
                                                <button
                                                    onClick={() => documento.openPreview(provision)}
                                                    className='text-blue-600 hover:text-blue-800 hover:underline cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 rounded'
                                                    title={`Ver vista previa de ${provision.documento}`}
                                                >
                                                    <span className='flex items-center'>
                                                        <svg className='w-4 h-4 mr-1' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M15 12a3 3 0 11-6 0 3 3 0 016 0z' />
                                                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z' />
                                                        </svg>
                                                        {provision.documento}
                                                    </span>
                                                </button>
                                            </td>
                                            <td className='px-6 py-4 whitespace-nowrap'>
                                                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getEstadoColor(provision.estado)}`}>
                                                    {provision.estado}
                                                </span>
                                            </td>
                                            <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-500'>
                                                {/* Ver */}
                                                <button
                                                    onClick={() => detalleProvisionModal.open(Number(provision.id_proviope))}
                                                    className='p-2 rounded-full hover:bg-gray-100 transition'
                                                    title='Ver'
                                                >
                                                    <EyeIcon className='w-5 h-5 text-gray-600 hover:text-blue-600' />
                                                </button>
                                                {/* Editar */}
                                                <button
                                                    onClick={() => handleEditarProvision(provision)}
                                                    className='p-2 rounded-full hover:bg-gray-100 transition'
                                                    title='Editar'
                                                >
                                                    <PencilSquareIcon className='w-5 h-5 text-gray-600 hover:text-blue-600' />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            )}

            {/* Modal de Nueva Provisión */}
            {showNuevaProvisionModal && (
                <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
                    <div className='bg-white rounded-lg p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto'>
                        <div className='flex justify-between items-center mb-6'>
                            <h3 className="text-xl font-semibold text-gray-800">
                                {isEditing ? "Editar Provisión" : "Nueva Provisión"}
                            </h3>
                            <button
                                onClick={handleCerrarModal}
                                className='text-gray-400 hover:text-gray-600 p-1'
                            >
                                <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
                                </svg>
                            </button>
                        </div>

                        <form className='space-y-4'>
                            {/* Primera fila - Fecha y Concepto */}
                            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                                {/* Fecha de Registro */}
                                <div>
                                    <label className='block text-sm font-medium text-gray-700 mb-2'>
                                        Fecha de registro
                                    </label>
                                    <input
                                        type='date'
                                        className='w-full border border-gray-300 rounded-md px-3 py-2.5 bg-gray-100 cursor-not-allowed text-gray-600'
                                        value={formData.fechaRegistro}
                                        onChange={(e) => setFormData({ ...formData, fechaRegistro: e.target.value })}
                                        disabled
                                        readOnly
                                        required
                                    />
                                </div>

                                <div>
                                    <label className='block text-sm font-medium text-gray-700 mb-2'>
                                        Fecha de vencimiento
                                    </label>
                                    <input
                                        type='date'
                                        className='w-full border border-gray-300 rounded-md px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white'
                                        value={formData.fechaVencimiento || ''}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                fechaVencimiento: e.target.value
                                            })
                                        }
                                        required
                                    />
                                </div>
                            </div>

                            {/* Concepto */}
                            <div>
                                <label className='block text-sm font-medium text-gray-700 mb-2'>
                                    Concepto
                                </label>
                                <select
                                    className='w-full border border-gray-300 rounded-md px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white'
                                    value={formData.concepto}
                                    onChange={(e) => setFormData({ ...formData, concepto: e.target.value })}
                                    required
                                >
                                    <option value=''>Digite concepto</option>
                                    <option value='gastos-notariales'>Provisión por gastos notariales y registrales</option>
                                    <option value='gastos-bancarios'>Provisión por gastos bancarios</option>
                                    <option value='pago-obligaciones'>Provisión para pago de obligaciones</option>
                                    <option value='comision-estructuracion'>Provisión por comisión de estructuración</option>
                                    <option value='conceptos-varios'>Provisión por conceptos varios</option>
                                </select>
                            </div>

                            {/* Segunda fila - Cuenta de origen y Originador */}
                            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                                {/* Cuenta de Origen */}
                                <div>
                                    <label className='block text-sm font-medium text-gray-700 mb-2'>
                                        Cuenta de origen
                                    </label>

                                    <Select
                                        options={cuentasBancarias}
                                        isLoading={loadingCuentas}
                                        placeholder={
                                            loadingCuentas
                                                ? "Cargando cuentas..."
                                                : cuentasBancarias.length === 0
                                                    ? "No hay cuentas disponibles"
                                                    : "Seleccione una cuenta"
                                        }
                                        value={cuentasBancarias.find(
                                            (c) => c.value === formData.cuentaOrigen
                                        ) || null}
                                        onChange={(selected) => {
                                            const value = selected ? selected.value : "";
                                            handleChangeCuentaBancaria(value);
                                        }}
                                        isClearable
                                        menuPortalTarget={typeof window !== "undefined" ? document.body : null}
                                        formatOptionLabel={(option) => (
                                            <div className="flex items-center gap-2">
                                                <img
                                                    src={getBankLogo(Number(option.banco))}
                                                    alt="Banco"
                                                    className="w-5 h-5 object-contain"
                                                />
                                                <span>{option.label}</span>
                                            </div>
                                        )}
                                        styles={{
                                            control: (base) => ({
                                                ...base,
                                                minHeight: "42px",
                                                borderRadius: "6px",
                                                borderColor: "#d1d5db"
                                            }),
                                            menuPortal: (base) => ({
                                                ...base,
                                                zIndex: 9999
                                            })
                                        }}
                                    />
                                </div>

                                {/* Originador */}
                                <div>
                                    <label className='block text-sm font-medium text-gray-700 mb-2'>
                                        Originador
                                    </label>

                                    <Select
                                        options={originadores}
                                        isLoading={loadingOriginadores}
                                        placeholder="Seleccione Originador"
                                        value={originadores.find(o => o.value === formData.originador) || null}
                                        onChange={(selected) =>
                                            setFormData({
                                                ...formData,
                                                originador: selected ? selected.value : ""
                                            })
                                        }
                                        isClearable
                                        className="react-select-container"
                                        classNamePrefix="react-select"
                                        styles={{
                                            control: (base) => ({
                                                ...base,
                                                minHeight: "42px",
                                                borderRadius: "6px",
                                                borderColor: "#d1d5db"
                                            }),
                                            menu: (base) => ({
                                                ...base,
                                                zIndex: 9999 // MUY IMPORTANTE dentro de modales
                                            })
                                        }}
                                    />
                                </div>
                            </div>

                            {/* Tercera fila - Moneda y Monto */}
                            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                                {/* Moneda */}
                                <div>
                                    <label className='block text-sm font-medium text-gray-700 mb-2'>
                                        Moneda
                                    </label>
                                    <select
                                        className={`w-full border border-gray-300 rounded-md px-3 py-2.5 ${isMonedaAutomatica()
                                            ? 'bg-gray-100 cursor-not-allowed text-gray-600'
                                            : 'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white'
                                            }`}
                                        value={formData.moneda}
                                        onChange={(e) => setFormData({ ...formData, moneda: e.target.value })}
                                        disabled={isMonedaAutomatica()}
                                        required
                                    >
                                        <option value=''>Seleccione</option>
                                        {MONEDAS.map((moneda) => (
                                            <option key={moneda.value} value={moneda.value}>
                                                {moneda.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Monto */}
                                <div>
                                    <label className='block text-sm font-medium text-gray-700 mb-2'>
                                        Monto
                                    </label>
                                    <input
                                        type='text'
                                        className='w-full border border-gray-300 rounded-md px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-right'
                                        value={getDisplayMonto()}
                                        onChange={handleMontoChange}
                                        onFocus={handleMontoFocus}
                                        onBlur={handleMontoBlur}
                                        placeholder='0.00'
                                        required
                                    />
                                </div>
                            </div>

                            {/* Área de adjuntar documento */}
                            <div>
                                <label className='block text-sm font-medium text-gray-700 mb-2'>
                                    Adjuntar documento
                                </label>

                                {/* DROPZONE */}
                                <div className='border-2 border-dashed border-gray-300 rounded-lg p-8 text-center bg-gray-50 hover:bg-gray-100 transition-colors'>
                                    <div className='flex flex-col items-center'>
                                        <svg className='w-12 h-12 text-gray-400 mb-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.5} d='M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12' />
                                        </svg>

                                        <p className='text-lg font-medium text-gray-700 mb-1'>
                                            Arrastra o sube tu archivo
                                        </p>
                                        <p className='text-sm text-gray-500'>
                                            Aceptamos .gif, .jpg, .png, .pdf
                                        </p>

                                        <input
                                            ref={fileInputRef}
                                            type='file'
                                            className='hidden'
                                            id='file-upload'
                                            accept='.gif,.jpg,.jpeg,.png,.pdf,.doc,.docx'
                                            onChange={(e) => {
                                                const selectedFile = e.target.files?.[0];
                                                if (!selectedFile) return;

                                                setFormData({
                                                    ...formData,
                                                    archivo: selectedFile
                                                });

                                                // 🔥 importante para poder volver a subir el mismo archivo
                                                e.target.value = '';
                                            }}
                                        />

                                        <label
                                            htmlFor='file-upload'
                                            className='mt-4 cursor-pointer inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'
                                        >
                                            Seleccionar archivo
                                        </label>
                                    </div>
                                </div>

                                {/* ARCHIVO NUEVO */}
                                {formData.archivo && (
                                    <ArchivoItem
                                        nombre={formData.archivo.name}
                                        tamanio={formData.archivo.size}
                                        onRemove={() => {
                                            setFormData({ ...formData, archivo: null });
                                        }}
                                    />
                                )}

                                {/* ARCHIVO EXISTENTE (modo edición) */}
                                {!formData.archivo && documentoExistente && (
                                    <ArchivoItem
                                        nombre={documentoExistente.nombre}
                                        tamanio={documentoExistente.tamanio}
                                        onRemove={() => {
                                            setDocumentoExistente(null);
                                        }}
                                    />
                                )}
                            </div>
                        </form>

                        {/* Botones */}
                        <div className='flex justify-end space-x-3 mt-8 pt-4 border-t border-gray-200'>
                            <button
                                type='button'
                                onClick={handleCerrarModal}
                                className='px-6 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'
                                disabled={savingProvision}
                            >
                                Cancelar
                            </button>
                            <button
                                type='button'
                                onClick={handleGuardarProvision}
                                className='px-6 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-400 disabled:cursor-not-allowed'
                                disabled={savingProvision}
                            >
                                {savingProvision ? (
                                    <div className='flex items-center'>
                                        <svg className='animate-spin -ml-1 mr-2 h-4 w-4 text-white' xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24'>
                                            <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4'></circle>
                                            <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'></path>
                                        </svg>
                                        {isEditing ? 'Actualizando...' : 'Guardando...'}
                                    </div>
                                ) : (
                                    isEditing ? 'Actualizar' : 'Guardar'
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal de Vista Previa del Documento */}
            <PreviewDocumentoModal
                modalPreview={documento.modalPreview}
                documentUrl={documento.documentUrl}
                loadingDocument={documento.loadingDocument}
                documentError={documento.documentError}
                currentProvision={documento.currentProvision}
                openPreview={documento.openPreview}
                closePreview={documento.closePreview}
                downloadDocument={documento.downloadDocument}
                handleIframeError={documento.handleIframeError}
            />

            <CuentasModal
                show={cuentasModal.showModalCuentas}
                monedaModal={cuentasModal.monedaModal}
                cuentasFiltradas={cuentasModal.cuentasFiltradas}
                formatMonto={formatMonto}
                onClose={cuentasModal.cerrarModalCuentas}
            />

            {loadingEdit && (
                <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-[9999]">
                    <div className="bg-white px-8 py-6 rounded-xl shadow-lg flex flex-col items-center">
                        <div className="animate-spin h-10 w-10 border-4 border-blue-600 border-t-transparent rounded-full mb-4"></div>
                        <span className="text-gray-700 font-medium">
                            Cargando provisión...
                        </span>
                    </div>
                </div>
            )}


            <DetalleProvisionModal
                show={detalleProvisionModal.show}
                detalleProvision={detalleProvisionModal.detalleProvision}
                loadingDetalle={detalleProvisionModal.loadingDetalle}
                puedeAprobar={detalleProvisionModal.puedeAprobar}
                yaAprobo={detalleProvisionModal.yaAprobo}
                onClose={detalleProvisionModal.close}
                onAprobar={detalleProvisionModal.aprobar}
                onPreviewDocumento={() => {
                    if (detalleProvisionModal.detalleProvision) {
                        documento.openPreview({
                            id_proviope: detalleProvisionModal.detalleProvision.idPreviope,
                            concepto: detalleProvisionModal.detalleProvision.concepto
                        } as any);
                    }
                }}
                formatMonto={formatMonto}
            />

            {accionMasiva && (
                <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-[9999]">
                    <div className="bg-white px-10 py-8 rounded-xl shadow-xl flex flex-col items-center w-[350px]">

                        <div className="animate-spin h-12 w-12 border-4 border-blue-600 border-t-transparent rounded-full mb-6"></div>

                        <h3 className="text-lg font-semibold text-gray-800 mb-2">
                            {accionMasiva} provisiones...
                        </h3>

                        <p className="text-sm text-gray-500 text-center">
                            Por favor espere mientras procesamos la operación.
                        </p>

                    </div>
                </div>
            )}

            {showConfirmLiberar && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl shadow-lg w-[400px] p-6 relative">

                        <button
                            onClick={() => setShowConfirmLiberar(false)}
                            className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
                        >
                            ✕
                        </button>

                        <div className="flex flex-col items-center text-center space-y-4">

                            <div className="w-14 h-14 flex items-center justify-center">
                                <ShieldExclamationIcon className="w-12 h-12 text-yellow-500" />
                            </div>

                            <h3 className="text-lg font-semibold text-gray-800">
                                Liberar provisión
                            </h3>

                            <p className="text-sm text-gray-500">
                                Estás liberando {selectedIds.length} provisión(es) seleccionada(s).
                            </p>

                            {esLiberacionIndividual && provisionSeleccionada && (
                                <div className="w-full text-left space-y-3 pt-2">
                                    <div className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm">
                                        <div className="flex justify-between">
                                            <span className="text-gray-500">Monto provisionado</span>
                                            <span className="font-medium">
                                                {provisionSeleccionada.moneda === "Soles" ? "S/ " : "$ "}
                                                {formatMonto(provisionSeleccionada.monto || 0)}
                                            </span>
                                        </div>

                                        <div className="flex justify-between mt-1">
                                            <span className="text-gray-500">Total liberado</span>
                                            <span className="font-medium text-blue-600">
                                                {provisionSeleccionada.moneda === "Soles" ? "S/ " : "$ "}
                                                {formatMonto(provisionSeleccionada.totalLiberado || 0)}
                                            </span>
                                        </div>

                                        <div className="flex justify-between mt-1">
                                            <span className="text-gray-500">Saldo disponible</span>
                                            <span className="font-semibold text-green-600">
                                                {provisionSeleccionada.moneda === "Soles" ? "S/ " : "$ "}
                                                {formatMonto(provisionSeleccionada.saldoDisponible || 0)}
                                            </span>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Monto a liberar
                                        </label>
                                        <input
                                            type="number"
                                            min="0"
                                            step="0.01"
                                            value={montoLiberar}
                                            onChange={(e) => setMontoLiberar(e.target.value)}
                                            className="w-full border border-gray-300 rounded-md px-3 py-2 text-right focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            placeholder="0.00"
                                        />
                                    </div>
                                </div>
                            )}

                            <div className="flex gap-3 w-full pt-4">
                                <button
                                    onClick={() => setShowConfirmLiberar(false)}
                                    className="flex-1 border border-gray-300 text-gray-700 bg-white rounded-md py-2 hover:bg-gray-50"
                                >
                                    Cancelar
                                </button>

                                <button
                                    onClick={confirmarLiberacion}
                                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-md py-2"
                                >
                                    Liberar
                                </button>
                            </div>

                        </div>
                    </div>
                </div>
            )}

            {showConfirmRechazar && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl shadow-lg w-[450px] p-6 relative">

                        <button
                            onClick={() => {
                                setShowConfirmRechazar(false);
                                setRazonRechazo("");
                            }}
                            className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
                        >
                            ✕
                        </button>

                        <div className="flex flex-col space-y-4">

                            <div className="flex flex-col items-center text-center space-y-3">
                                <div className="w-14 h-14 flex items-center justify-center">
                                    <ShieldExclamationIcon className="w-12 h-12 text-red-600" />
                                </div>
                                <h3 className="text-lg font-semibold text-gray-800">
                                    Rechazar
                                </h3>

                                <p className="text-sm text-gray-500">
                                    ¿Estás seguro de rechazar {selectedIds.length} provisión(es)?
                                </p>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Observación
                                </label>

                                <textarea
                                    value={razonRechazo}
                                    onChange={(e) => {
                                        if (e.target.value.length <= 500) {
                                            setRazonRechazo(e.target.value);
                                        }
                                    }}
                                    placeholder="Digite aquí..."
                                    className="w-full border border-gray-300 rounded-md px-3 py-2 resize-none min-h-[110px] focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />

                                <div className="text-xs text-gray-400 text-right mt-1">
                                    {razonRechazo.length} / 500 caracteres
                                </div>
                            </div>

                            <div className="flex gap-3 pt-2">
                                <button
                                    onClick={() => {
                                        setShowConfirmRechazar(false);
                                        setRazonRechazo("");
                                    }}
                                    className="flex-1 border border-gray-300 text-gray-700 bg-white rounded-md py-2 hover:bg-gray-50"
                                >
                                    Cancelar
                                </button>

                                <button
                                    onClick={confirmarRechazo}
                                    disabled={!razonRechazo.trim()}
                                    className={`flex-1 rounded-md py-2 text-white transition ${razonRechazo.trim()
                                        ? "bg-blue-600 hover:bg-blue-700"
                                        : "bg-gray-300 cursor-not-allowed"
                                        }`}
                                >
                                    Rechazar
                                </button>
                            </div>

                        </div>
                    </div>
                </div>
            )}

        </div>

    );
};

export default ProvisionesContainer;