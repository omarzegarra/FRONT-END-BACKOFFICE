"use client";
import React, { useState, useEffect } from 'react';
import { CuentaBancaria, FiltrosBusqueda, Empresa, Banco } from '../interfaces/tesoreria.interface';
import {
    buscarCuentasBancarias,
    sincronizarCuentas,
    exportarCuentasBancarias,
    obtenerReporteSaldos,
    obtenerReporteEstado,
    sincronizarMasivaPrometeo,
    sincronizarArchivoPrometeo,
    obtenerEmpresas,
    obtenerBancos,
    sincronizarMasivaCuentasAS400,
    sincronizarCuentasAS400,
    editarCuentaBancaria,
    obtenerProveedoresBanco,
    registrarCredencial,
    buscarCredencialFiltros,
    obtenerMovimientosPrometeo,
    buscarMovimientosCuentaFechas,
    descargarMovimientosExcel
} from '../services/tesoreria.service';

const TesoreriaSTContainer: React.FC = () => {
    const [cuentas, setCuentas] = useState<CuentaBancaria[]>([]);
    const [empresas, setEmpresas] = useState<Empresa[]>([]);
    const [bancos, setBancos] = useState<Banco[]>([]);
    const [filtros, setFiltros] = useState<FiltrosBusqueda>({
        codigoEmpresa: '',
        codigoBanco: '',
        estado: ''
    });
    const [cargando, setCargando] = useState<boolean>(false);
    const [cargandoEmpresas, setCargandoEmpresas] = useState<boolean>(true);
    const [cargandoBancos, setCargandoBancos] = useState<boolean>(true);
    const [procesando, setProcesando] = useState<boolean>(false);
    const [mostrarModalExito, setMostrarModalExito] = useState<boolean>(false);
    const [mostrarModalConfirmacion, setMostrarModalConfirmacion] = useState<boolean>(false);
    const [mostrarModalRespuesta, setMostrarModalRespuesta] = useState<boolean>(false);
    const [mensajeRespuesta, setMensajeRespuesta] = useState<string>('');
    const [tipoRespuesta, setTipoRespuesta] = useState<'exito' | 'error'>('exito');
    const [recargarTrasExito, setRecargarTrasExito] = useState<boolean>(false);
    const [busquedaEmpresa, setBusquedaEmpresa] = useState<string>('');
    const [mostrarDropdownEmpresa, setMostrarDropdownEmpresa] = useState<boolean>(false);
    const [empresasFiltradas, setEmpresasFiltradas] = useState<Empresa[]>([]);
    const [tipoSincronizacion, setTipoSincronizacion] = useState<'masiva' | 'individual'>('masiva');
    const [mostrarModalSincPrometeo, setMostrarModalSincPrometeo] = useState<boolean>(false);
    const [mostrarModalCredenciales, setMostrarModalCredenciales] = useState<boolean>(false);
    const [cargandoProveedores, setCargandoProveedores] = useState<boolean>(false);
    const [proveedores, setProveedores] = useState<{ codigoProveedor: string; nombreProvider: string }[]>([]);
    const [mostrarPassword, setMostrarPassword] = useState<boolean>(false);
    const [datosCredenciales, setDatosCredenciales] = useState<any>({
        idCredencial: 0,
        idCredencialCuenta: 0,
        codigoCuenta: 0,
        codigoEmpresa: '',
        codigoBanco: 0,
        codigoMoneda: 0,
        cuentaPrometeo: '',
        proveedor: '',
        usuario: '',
        contrasena: '',
        compania: '',
        estado: '',
        replicar: false,
        interactiva: false
    });
    const [mostrarModalMovimientos, setMostrarModalMovimientos] = useState<boolean>(false);
    const [cargandoMovimientos, setCargandoMovimientos] = useState<boolean>(false);
    const [movimientos, setMovimientos] = useState<any[]>([]);
    const [cuentaMovimientos, setCuentaMovimientos] = useState<string>('');
    const [cuentaSeleccionadaMovimientos, setCuentaSeleccionadaMovimientos] = useState<CuentaBancaria | null>(null);
    const [fechaInicioMov, setFechaInicioMov] = useState<string>('');
    const [fechaFinMov, setFechaFinMov] = useState<string>('');
    const [mostrarModalEditar, setMostrarModalEditar] = useState<boolean>(false);
    const [datosEditar, setDatosEditar] = useState<any>({
        codigoCuenta: 0,
        codigoEmpresa: '',
        codigoBanco: 0,
        codigoMoneda: 0,
        codigoTipoCuenta: 0,
        concilia: 0,
        nombreEmpresa: '',
        numeroCuenta: '',
        banco: '',
        cuentaContable: '',
        tipoCuenta: '',
        cuentaPrometeo: '',
        estado: 'ACTIVO'
    });

    // Cargar empresas y bancos al montar el componente
    useEffect(() => {
        const cargarEmpresas = async () => {
            try {
                const response = await obtenerEmpresas();
                setEmpresas(response.lista || []);
            } catch (error) {
                console.error('Error al cargar empresas:', error);
                alert('Error al cargar la lista de empresas');
            } finally {
                setCargandoEmpresas(false);
            }
        };

        const cargarBancos = async () => {
            try {
                const response = await obtenerBancos();
                // Ordenar alfabéticamente por nomreCompletoBanco
                const bancosOrdenados = (response.lista || []).sort((a, b) =>
                    a.nomreCompletoBanco.localeCompare(b.nomreCompletoBanco)
                );
                setBancos(bancosOrdenados);
            } catch (error) {
                console.error('Error al cargar bancos:', error);
                alert('Error al cargar la lista de bancos');
            } finally {
                setCargandoBancos(false);
            }
        };

        cargarEmpresas();
        cargarBancos();
    }, []);

    // Cerrar dropdown al hacer clic fuera
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as HTMLElement;
            if (!target.closest('.empresa-dropdown-container')) {
                setMostrarDropdownEmpresa(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleInputChange = (field: keyof FiltrosBusqueda, value: string) => {
        setFiltros(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleBuscar = async () => {
        // Validar que al menos la empresa esté seleccionada
        if (!filtros.codigoEmpresa) {
            alert('Por favor, seleccione una empresa');
            return;
        }

        setCargando(true);
        try {
            const response = await buscarCuentasBancarias(filtros);
            setCuentas(response.lista || []);
        } catch (error) {
            console.error('Error al buscar:', error);
            alert('Error al buscar cuentas bancarias');
            setCuentas([]);
        } finally {
            setCargando(false);
        }
    };

    const handleLimpiar = () => {
        setFiltros({
            codigoEmpresa: '',
            codigoBanco: '',
            estado: ''
        });
        setBusquedaEmpresa('');
        setCuentas([]);
    };

    const handleSincMasivaCtas = async () => {
        setTipoSincronizacion('masiva');
        setMostrarModalConfirmacion(true);
    };

    const handleSincronizarCuentas = async () => {
        // Validar que estén seleccionados empresa y banco
        if (!filtros.codigoEmpresa || !filtros.codigoBanco) {
            alert('Por favor, seleccione una empresa y un banco');
            return;
        }

        setTipoSincronizacion('individual');
        setMostrarModalConfirmacion(true);
    };

    const confirmarSincronizacion = async () => {
        setMostrarModalConfirmacion(false);
        setProcesando(true);
        try {
            let response;

            if (tipoSincronizacion === 'masiva') {
                response = await sincronizarMasivaCuentasAS400(String(filtros.codigoBanco));
            } else {
                response = await sincronizarCuentasAS400(String(filtros.codigoEmpresa), String(filtros.codigoBanco));
            }

            setProcesando(false);

            console.log('=== DEBUG SINCRONIZACIÓN ===');
            console.log('response.success:', response.success);
            console.log('response.data:', response.data);

            // Verificar que la respuesta sea exitosa en el nivel superior
            if (response.success && response.data) {
                const data = response.data;

                console.log('data.status:', data.status);
                console.log('data.totalNuevos:', data.totalNuevos);
                console.log('data.empresasProcesadas:', data.empresasProcesadas);

                // Verificar el status del backend (puede ser boolean true o undefined)
                const backendSuccess = data.status === true || data.status === undefined;
                console.log('backendSuccess:', backendSuccess);

                if (backendSuccess) {
                    // Analizar los detalles para determinar si hubo actualizaciones
                    const detalles = data.detalles || '';
                    const lineas = detalles.split('\n').filter(l => l.trim());
                    const empresasActualizadas: string[] = [];
                    const empresasSinCambios: string[] = [];

                    console.log('Total líneas en detalles:', lineas.length);

                    lineas.forEach(linea => {
                        if (linea.includes('[INFO]') && linea.includes('Empresa')) {
                            const match = linea.match(/Empresa \d+ \(([^)]+)\)/);
                            if (match) {
                                const nombreEmpresa = match[1];
                                if (linea.includes('Sin cuentas nuevas o modificadas')) {
                                    empresasSinCambios.push(nombreEmpresa);
                                } else {
                                    empresasActualizadas.push(nombreEmpresa);
                                }
                            }
                        }
                    });

                    const totalEmpresas = empresasActualizadas.length + empresasSinCambios.length;

                    console.log('empresasActualizadas:', empresasActualizadas.length);
                    console.log('empresasSinCambios:', empresasSinCambios.length);
                    console.log('totalEmpresas:', totalEmpresas);

                    // Determinar el mensaje según los resultados
                    if (data.totalNuevos > 0 || empresasActualizadas.length > 0) {
                        console.log('Entrando a bloque: CON ACTUALIZACIONES');
                        // Hubo actualizaciones - ÉXITO con cambios
                        let mensaje = `✓ Sincronización completada exitosamente\n\n`;
                        mensaje += `• Total de cuentas nuevas agregadas: ${data.totalNuevos}\n`;
                        mensaje += `• Empresas procesadas: ${totalEmpresas}\n`;
                        mensaje += `• Empresas con cambios: ${empresasActualizadas.length}\n`;

                        if (empresasActualizadas.length > 0) {
                            mensaje += `\n📋 Empresas con actualizaciones:\n`;
                            empresasActualizadas.slice(0, 10).forEach(empresa => {
                                mensaje += `  • ${empresa}\n`;
                            });
                            if (empresasActualizadas.length > 10) {
                                mensaje += `  ... y ${empresasActualizadas.length - 10} más\n`;
                            }
                        }

                        setMensajeRespuesta(mensaje);
                        setTipoRespuesta('exito');

                        // Recargar las cuentas después de la sincronización si hay cambios
                        if (filtros.codigoEmpresa) {
                            await handleBuscar();
                        }
                    } else if (totalEmpresas > 0) {
                        console.log('Entrando a bloque: SIN ACTUALIZACIONES PERO EMPRESAS PROCESADAS');
                        // No hubo actualizaciones pero se procesaron empresas - ÉXITO informativo
                        const mensaje = `✓ Sincronización completada exitosamente\n\n` +
                            `• Empresas procesadas: ${totalEmpresas}\n` +
                            `• Cuentas nuevas: 0\n\n` +
                            `ℹ️ No se encontraron cuentas bancarias nuevas o modificadas para este banco.\n\n` +
                            `Todas las cuentas ya están sincronizadas correctamente.`;
                        setMensajeRespuesta(mensaje);
                        setTipoRespuesta('exito');
                    } else {
                        console.log('Entrando a bloque: CASO GENÉRICO');
                        // Caso genérico - usar mensaje del backend
                        setMensajeRespuesta(data.mensaje || 'Sincronización completada');
                        setTipoRespuesta('exito');
                    }
                } else {
                    console.log('Entrando a bloque: BACKEND STATUS FALSE');
                    // El backend devolvió status: false
                    const tipoMsg = tipoSincronizacion === 'masiva' ? 'sincronización masiva' : 'sincronización';
                    setMensajeRespuesta(data.mensaje || `Error en la ${tipoMsg} de cuentas`);
                    setTipoRespuesta('error');
                }
            } else {
                console.log('Entrando a bloque: ERROR EN RESPONSE');
                // Error en la respuesta del servicio
                const tipoMsg = tipoSincronizacion === 'masiva' ? 'sincronización masiva' : 'sincronización';
                setMensajeRespuesta(response.message || `Error en la ${tipoMsg} de cuentas`);
                setTipoRespuesta('error');
            }
            console.log('Tipo de respuesta final:', tipoRespuesta);
            console.log('=== FIN DEBUG ===');
            setMostrarModalRespuesta(true);
        } catch (error) {
            console.error('Error en sincronización de cuentas:', error);
            setProcesando(false);
            const tipoMsg = tipoSincronizacion === 'masiva' ? 'sincronización masiva' : 'sincronización';
            setMensajeRespuesta(`Error al procesar la ${tipoMsg} de cuentas`);
            setTipoRespuesta('error');
            setMostrarModalRespuesta(true);
        }
    };

    const handleExportar = async () => {
        if (cuentas.length === 0) {
            alert('No hay datos para exportar');
            return;
        }

        setCargando(true);
        try {
            const blob = await exportarCuentasBancarias(filtros);
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `cuentas_bancarias_${new Date().getTime()}.xlsx`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
        } catch (error) {
            console.error('Error al exportar:', error);
            alert('Error al exportar cuentas bancarias');
        } finally {
            setCargando(false);
        }
    };
    const handleActualizar = async (cuenta: CuentaBancaria) => {
        setProcesando(true);
        try {
            const response = await obtenerMovimientosPrometeo({
                codigoEmpresa: String(cuenta.codigoEmpresa),
                codigoBanco: cuenta.codigoBanco,
                codigoCuenta: cuenta.codigoCuenta,
                codigoMoneda: cuenta.codigoMoneda
            });
            if (response.status === false) {
                setMensajeRespuesta(response.mensaje || 'Error al actualizar los movimientos');
                setTipoRespuesta('error');
            } else {
                setMensajeRespuesta('Actualización Exitosa');
                setTipoRespuesta('exito');
                setRecargarTrasExito(true);
            }
        } catch (error) {
            console.error('Error al actualizar:', error);
            setMensajeRespuesta('Error al actualizar los movimientos');
            setTipoRespuesta('error');
        } finally {
            setProcesando(false);
            setMostrarModalRespuesta(true);
        }
    };

    const handleCerrarModalRespuesta = () => {
        setMostrarModalRespuesta(false);
        if (recargarTrasExito) {
            setRecargarTrasExito(false);
            handleBuscar();
        }
    };

    const handleAbrirVerMovimientos = (cuenta: CuentaBancaria) => {
        setCuentaSeleccionadaMovimientos(cuenta);
        const today = new Date().toISOString().split('T')[0];
        setFechaInicioMov(today);
        setFechaFinMov(today);
        setMovimientos([]);
        setMostrarModalMovimientos(true);
    };

    const handleCerrarVerMovimientos = () => {
        setMostrarModalMovimientos(false);
        setCuentaSeleccionadaMovimientos(null);
        setFechaInicioMov('');
        setFechaFinMov('');
        setMovimientos([]);
    };

    const handleBuscarMovimientos = async () => {
        if (!fechaInicioMov || !fechaFinMov || !cuentaSeleccionadaMovimientos) return;
        setCargandoMovimientos(true);
        try {
            const fechaInicioISO = `${fechaInicioMov}T00:00:00.000`;
            const fechaFinISO = `${fechaFinMov}T23:59:59.000`;
            const result = await buscarMovimientosCuentaFechas({
                codigoEmpresa: String(cuentaSeleccionadaMovimientos.codigoEmpresa),
                codigoCuenta: cuentaSeleccionadaMovimientos.codigoCuenta,
                moneda: cuentaSeleccionadaMovimientos.codigoMoneda,
                fechaInicio: fechaInicioISO,
                fechaFin: fechaFinISO
            });
            setMovimientos(result.lista || []);
        } catch (error) {
            console.error('Error al buscar movimientos:', error);
            setMovimientos([]);
        } finally {
            setCargandoMovimientos(false);
        }
    };

    const handleLimpiarMovimientos = () => {
        setFechaInicioMov('');
        setFechaFinMov('');
        setMovimientos([]);
    };

    const handleGenerarExcelMovimientos = async () => {
        if (!fechaInicioMov || !fechaFinMov || !cuentaSeleccionadaMovimientos) return;
        try {
            const blob = await descargarMovimientosExcel({
                fechaInicio: fechaInicioMov,
                fechaFin: fechaFinMov,
                codigoEmpresa: String(cuentaSeleccionadaMovimientos.codigoEmpresa),
                codigoCuenta: cuentaSeleccionadaMovimientos.codigoCuenta,
                moneda: cuentaSeleccionadaMovimientos.codigoMoneda
            });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `movimientos_${cuentaSeleccionadaMovimientos.numeroCuenta}_${fechaInicioMov}_${fechaFinMov}.xlsx`;
            document.body.appendChild(a);
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Error al descargar Excel:', error);
        }
    };

    const handleAbrirCredenciales = async (cuenta: CuentaBancaria) => {
        setDatosCredenciales({
            idCredencial: 0,
            idCredencialCuenta: 0,
            codigoCuenta: cuenta.codigoCuenta,
            codigoEmpresa: cuenta.codigoEmpresa,
            codigoBanco: cuenta.codigoBanco,
            codigoMoneda: cuenta.codigoMoneda,
            cuentaPrometeo: cuenta.cuentaPrometeo || '',
            proveedor: '',
            usuario: '',
            contrasena: '',
            compania: '',
            estado: '',
            replicar: false,
            interactiva: false
        });
        setMostrarPassword(false);
        setMostrarModalCredenciales(true);
        setCargandoProveedores(true);
        try {
            // Cargar proveedores y credencial existente en paralelo
            const [resProveedores, resCredencial] = await Promise.all([
                obtenerProveedoresBanco(cuenta.codigoBanco),
                buscarCredencialFiltros({
                    codigoEmpresa: String(cuenta.codigoEmpresa),
                    codigoBanco: cuenta.codigoBanco,
                    codigoCuenta: cuenta.codigoCuenta,
                    moneda: cuenta.codigoMoneda
                })
            ]);
            setProveedores(resProveedores.lista || []);
            // Precargar datos si existe credencial
            const credencial = resCredencial?.lista?.[0];
            if (credencial) {
                setDatosCredenciales(prev => ({
                    ...prev,
                    idCredencial: credencial.idCredencial,
                    idCredencialCuenta: credencial.idCredencialCuenta,
                    proveedor: String(credencial.codigoProveedor),
                    usuario: credencial.usuario?.trim() || '',
                    contrasena: credencial.contrasena?.trim() || '',
                    compania: credencial.codCompany?.trim() || '',
                    estado: credencial.estado === '1' ? 'ACTIVO' : 'INACTIVO',
                    interactiva: credencial.flagInteractiva === 1
                }));
            }
        } catch (error) {
            console.error('Error al cargar datos del modal:', error);
            setProveedores([]);
        } finally {
            setCargandoProveedores(false);
        }
    };

    const handleCerrarCredenciales = () => {
        setMostrarModalCredenciales(false);
        setProveedores([]);
        setMostrarPassword(false);
        setDatosCredenciales({
            idCredencial: 0,
            idCredencialCuenta: 0,
            codigoCuenta: 0,
            codigoEmpresa: '',
            codigoBanco: 0,
            codigoMoneda: 0,
            cuentaPrometeo: '',
            proveedor: '',
            usuario: '',
            contrasena: '',
            compania: '',
            estado: '',
            replicar: false,
            interactiva: false
        });
    };

    const handleCredencialesInputChange = (field: string, value: string | boolean) => {
        setDatosCredenciales(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleGuardarCredenciales = async () => {
        if (!datosCredenciales.proveedor || !datosCredenciales.usuario || !datosCredenciales.contrasena || !datosCredenciales.estado) {
            setMensajeRespuesta('Por favor, complete todos los campos requeridos');
            setTipoRespuesta('error');
            setMostrarModalRespuesta(true);
            return;
        }
        const estadoVal = datosCredenciales.estado === 'ACTIVO' ? '1' : '0';
        const body = {
            registrarCredencialCuentaDTO: {
                idCredencialCuenta: datosCredenciales.idCredencialCuenta,
                estado: estadoVal,
                codigoEmpresa: String(datosCredenciales.codigoEmpresa),
                codigoCuenta: datosCredenciales.codigoCuenta,
                moneda: datosCredenciales.codigoMoneda,
                usuarioRegistro: 'USERWEB'
            },
            registrarCredencialDTO: {
                idCredencial: datosCredenciales.idCredencial,
                codigoEmpresa: String(datosCredenciales.codigoEmpresa),
                codigoBanco: datosCredenciales.codigoBanco,
                codigoCuenta: datosCredenciales.codigoCuenta,
                codigoProveedor: Number(datosCredenciales.proveedor),
                usuario: datosCredenciales.usuario,
                contrasena: datosCredenciales.contrasena,
                codCompany: datosCredenciales.compania,
                estado: estadoVal,
                usuarioModifico: 'USERWEB',
                replicar: datosCredenciales.replicar,
                interactiva: datosCredenciales.interactiva ? 1 : 0,
                tipoInteractiva: '',
                clienteInteractiva: '',
                usuarioInteractiva: '',
                passInteractiva: ''
            }
        };
        setProcesando(true);
        try {
            await registrarCredencial(body);
            setMensajeRespuesta('Credenciales registradas correctamente');
            setTipoRespuesta('exito');
            handleCerrarCredenciales();
        } catch (error) {
            console.error('Error al registrar credenciales:', error);
            setMensajeRespuesta('Error al registrar las credenciales');
            setTipoRespuesta('error');
            handleCerrarCredenciales();
        } finally {
            setProcesando(false);
            setMostrarModalRespuesta(true);
        }
    };

    const handleAbrirEditar = (cuenta: CuentaBancaria) => {
        setDatosEditar({
            codigoCuenta: cuenta.codigoCuenta,
            codigoEmpresa: cuenta.codigoEmpresa,
            codigoBanco: cuenta.codigoBanco,
            codigoMoneda: cuenta.codigoMoneda,
            codigoTipoCuenta: cuenta.codigoTipoCuenta,
            concilia: cuenta.concilia === 'SI' ? 1 : 0,
            nombreEmpresa: cuenta.nombreEmpresa || '',
            numeroCuenta: cuenta.numeroCuenta || '',
            banco: cuenta.banco || '',
            cuentaContable: cuenta.cuentaContable || '',
            tipoCuenta: cuenta.tipoCuenta || '',
            cuentaPrometeo: cuenta.cuentaPrometeo || '',
            estado: cuenta.estado || 'ACTIVO'
        });
        setMostrarModalEditar(true);
    };

    const handleCerrarEditar = () => {
        setMostrarModalEditar(false);
        setDatosEditar({
            codigoCuenta: 0,
            codigoEmpresa: '',
            codigoBanco: 0,
            codigoMoneda: 0,
            codigoTipoCuenta: 0,
            concilia: 0,
            nombreEmpresa: '',
            numeroCuenta: '',
            banco: '',
            cuentaContable: '',
            tipoCuenta: '',
            cuentaPrometeo: '',
            estado: 'ACTIVO'
        });
    };

    const handleGuardarEditar = async () => {
        setProcesando(true);
        try {
            const body = {
                codigoEmpresa: String(datosEditar.codigoEmpresa),
                codigoCuenta: datosEditar.codigoCuenta,
                codigoMoneda: datosEditar.codigoMoneda,
                numeroCuenta: datosEditar.numeroCuenta,
                tipoCuenta: datosEditar.codigoTipoCuenta,
                cuentaContable: datosEditar.cuentaContable,
                cuentaPrometeo: datosEditar.cuentaPrometeo,
                codigoBanco: datosEditar.codigoBanco,
                estado: datosEditar.estado === 'ACTIVO' ? 1 : 0,
                concilia: datosEditar.concilia,
                usuarioRegistro: 'USERWEB'
            };
            const response = await editarCuentaBancaria(body);
            handleCerrarEditar();
            if (response.status === false) {
                setMensajeRespuesta(response.mensaje || 'Error al actualizar la cuenta bancaria');
                setTipoRespuesta('error');
            } else {
                setMensajeRespuesta('Cuenta bancaria actualizada correctamente');
                setTipoRespuesta('exito');
                // Recargar la tabla si hay búsqueda activa
                if (filtros.codigoEmpresa) {
                    await handleBuscar();
                }
            }
        } catch (error) {
            console.error('Error al editar cuenta:', error);
            handleCerrarEditar();
            setMensajeRespuesta('Error al actualizar la cuenta bancaria');
            setTipoRespuesta('error');
        } finally {
            setProcesando(false);
            setMostrarModalRespuesta(true);
        }
    };

    const handleEditarInputChange = (field: string, value: string) => {
        setDatosEditar(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleReporteSaldos = async () => {
        setCargando(true);
        try {
            const blob = await obtenerReporteSaldos();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `reporte_saldos_${new Date().getTime()}.xlsx`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
            setCargando(false);
            setMostrarModalExito(true);
        } catch (error) {
            console.error('Error al generar reporte:', error);
            setCargando(false);
            alert('Error al generar reporte de saldos');
        }
    };

    const handleReporteEstado = async () => {
        setCargando(true);
        try {
            const blob = await obtenerReporteEstado();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `reporte_estado_${new Date().getTime()}.xlsx`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
            setCargando(false);
            setMostrarModalExito(true);
        } catch (error) {
            console.error('Error al generar reporte de estado:', error);
            setCargando(false);
            alert('Error al generar reporte de estado');
        }
    };

    const handleSincMasivaPrometeo = async () => {
        try {
            await sincronizarArchivoPrometeo({ usuario: 'IVELASQUEZ' });
        } catch (error) {
            console.error('Error al disparar sincronización masiva Prometeo:', error);
        } finally {
            setMostrarModalSincPrometeo(true);
        }
    };

    const formatearSaldo = (saldo: number): string => {
        return new Intl.NumberFormat('es-PE', {
            style: 'currency',
            currency: 'PEN',
            minimumFractionDigits: 2
        }).format(saldo);
    };

    const formatearFecha = (fecha: string): string => {
        if (!fecha) return '-';
        const date = new Date(fecha);
        const datePart = date.toLocaleDateString('es-PE', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        });
        const timePart = date.toLocaleTimeString('es-PE', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        });
        return `${datePart} ${timePart}`;
    };

    return (
        <>
            {/* Loading Overlay */}
            {(cargando || procesando) && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-8 flex flex-col items-center">
                        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mb-4"></div>
                        <p className="text-lg font-semibold text-gray-700">
                            {cargando ? 'Descargando reporte...' : 'Procesando...'}
                        </p>
                    </div>
                </div>
            )}

            {/* Modal de Éxito */}
            {mostrarModalExito && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-8 shadow-2xl max-w-md w-full mx-4">
                        <div className="flex flex-col items-center">
                            {/* Icono de éxito */}
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                                <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            {/* Mensaje */}
                            <h3 className="text-xl font-bold text-gray-800 mb-2">¡Éxito!</h3>
                            <p className="text-gray-600 text-center mb-6">SE DESCARGO CON ÉXITO</p>
                            {/* Botón cerrar */}
                            <button
                                onClick={() => setMostrarModalExito(false)}
                                className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors font-semibold"
                            >
                                Aceptar
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal de Confirmación */}
            {mostrarModalConfirmacion && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-8 shadow-2xl max-w-md w-full mx-4">
                        <div className="flex flex-col items-center">
                            {/* Icono de pregunta */}
                            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                                <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            {/* Mensaje */}
                            <h3 className="text-xl font-bold text-gray-800 mb-2">Confirmación</h3>
                            <p className="text-gray-600 text-center mb-6">
                                {tipoSincronizacion === 'masiva'
                                    ? '¿Está seguro de realizar la sincronización masiva de cuentas?'
                                    : '¿Está seguro de sincronizar las cuentas de esta empresa y banco?'}
                            </p>
                            {/* Botones */}
                            <div className="flex gap-3">
                                <button
                                    onClick={() => setMostrarModalConfirmacion(false)}
                                    className="px-6 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors font-semibold"
                                >
                                    Cancelar
                                </button>
                                <button
                                    onClick={confirmarSincronizacion}
                                    className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-semibold"
                                >
                                    Confirmar
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal de Respuesta (Éxito/Error) */}
            {mostrarModalRespuesta && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-8 shadow-2xl max-w-md w-full mx-4">
                        <div className="flex flex-col items-center">
                            {/* Icono dinámico */}
                            <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${tipoRespuesta === 'exito' ? 'bg-green-100' : 'bg-red-100'
                                }`}>
                                {tipoRespuesta === 'exito' ? (
                                    <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                    </svg>
                                ) : (
                                    <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                )}
                            </div>
                            {/* Mensaje */}
                            <h3 className={`text-xl font-bold mb-2 ${tipoRespuesta === 'exito' ? 'text-green-600' : 'text-red-600'
                                }`}>
                                {tipoRespuesta === 'exito' ? '¡Éxito!' : 'Error'}
                            </h3>
                            <p className="text-gray-600 text-center mb-6">{mensajeRespuesta}</p>
                            {/* Botón cerrar */}
                            <button
                                onClick={handleCerrarModalRespuesta}
                                className={`px-6 py-2 text-white rounded-md transition-colors font-semibold ${tipoRespuesta === 'exito'
                                    ? 'bg-green-600 hover:bg-green-700'
                                    : 'bg-red-600 hover:bg-red-700'
                                    }`}
                            >
                                Aceptar
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="w-full bg-white rounded-lg shadow-md">
                {/* Header */}
                <div className="border-blue-300 bg-blue-500 text-white px-6 py-4 rounded-t-lg">
                    <h1 className="text-xl font-semibold">Saldos Bancos Por Patrimonio</h1>
                </div>

                {/* Filtros */}
                <div className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                        {/* Empresa */}
                        <div className="relative empresa-dropdown-container">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Empresa
                                <span className="text-red-500 ml-1">*</span>
                            </label>
                            <input
                                type="text"
                                value={busquedaEmpresa}
                                onChange={(e) => {
                                    setBusquedaEmpresa(e.target.value);
                                    if (filtros.codigoEmpresa) {
                                        handleInputChange('codigoEmpresa', '');
                                    }
                                    setMostrarDropdownEmpresa(true);
                                    const filtradas = empresas.filter(emp =>
                                        `${emp.codlib} - ${emp.nomemp}`.toLowerCase().includes(e.target.value.toLowerCase())
                                    );
                                    setEmpresasFiltradas(filtradas);
                                }}
                                onFocus={(e) => {
                                    e.target.select();
                                    setMostrarDropdownEmpresa(true);
                                    setEmpresasFiltradas(empresas);
                                }}
                                placeholder="Buscar empresa..."
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                disabled={cargandoEmpresas}
                            />
                            {mostrarDropdownEmpresa && empresasFiltradas.length > 0 && (
                                <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
                                    {empresasFiltradas.map((empresa) => (
                                        <div
                                            key={empresa.codemp}
                                            onClick={() => {
                                                handleInputChange('codigoEmpresa', String(empresa.codemp));
                                                setBusquedaEmpresa(`${empresa.codlib} - ${empresa.nomemp}`);
                                                setMostrarDropdownEmpresa(false);
                                            }}
                                            className="px-3 py-2 hover:bg-blue-50 cursor-pointer text-sm"
                                        >
                                            {empresa.codlib} - {empresa.nomemp}
                                        </div>
                                    ))}
                                </div>
                            )}
                            <small className="text-gray-500 text-xs mt-1 block">Requerido</small>
                        </div>

                        {/* Entidad Bancaria */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Entidad Bancaria
                                <span className="text-red-500 ml-1">*</span>
                            </label>
                            <select
                                value={filtros.codigoBanco}
                                onChange={(e) => handleInputChange('codigoBanco', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                                disabled={cargandoBancos}
                            >
                                <option value="">Seleccione...</option>
                                {bancos.map((banco) => (
                                    <option key={banco.codigoRegistro} value={banco.codigoRegistro}>
                                        {banco.nomreCompletoBanco}
                                    </option>
                                ))}
                            </select>
                            <small className="text-gray-500 text-xs mt-1 block">Requerido</small>
                        </div>

                        {/* Estado */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Estado
                                <span className="text-red-500 ml-1">*</span>
                            </label>
                            <select
                                value={filtros.estado}
                                onChange={(e) => handleInputChange('estado', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            >
                                <option value="">-- Todos --</option>
                                <option value="ACTIVO">Activo</option>
                                <option value="INACTIVO">Inactivo</option>
                            </select>
                            <small className="text-gray-500 text-xs mt-1 block">Requerido</small>
                        </div>
                    </div>

                    {/* Botones de Acción */}
                    <div className="flex flex-wrap gap-3 mb-6">
                        <button
                            onClick={handleBuscar}
                            disabled={cargando || procesando || !filtros.codigoEmpresa}
                            className="px-10 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                        >
                            <svg
                                className="w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                />
                            </svg>
                            <span>BUSCAR</span>
                        </button>

                        <button
                            onClick={handleSincronizarCuentas}
                            disabled={cargando || procesando}
                            className="px-8 py-3 border border-blue-400 text-blue-400 rounded-lg hover:bg-blue-50 transition-colors disabled:opacity-50 flex items-center gap-2"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                            <span>SINC. CUENTAS</span>
                        </button>

                        <button
                            onClick={handleReporteSaldos}
                            disabled={cargando || procesando}
                            className="px-8 py-3 border border-blue-400 text-blue-400 rounded-lg hover:bg-blue-50 transition-colors disabled:opacity-50 flex items-center gap-2"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            <span>REPORTE SALDOS</span>
                        </button>

                        <button
                            onClick={handleReporteEstado}
                            disabled={cargando || procesando}
                            className="px-8 py-3 border border-blue-400 text-blue-400 rounded-lg hover:bg-blue-50 transition-colors disabled:opacity-50 flex items-center gap-2"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            <span>REPORTE ESTADO</span>
                        </button>

                        <button
                            onClick={handleSincMasivaPrometeo}
                            disabled={cargando || procesando}
                            className="px-8 py-3 border border-blue-400 text-blue-400 rounded-lg hover:bg-blue-50 transition-colors disabled:opacity-50 flex items-center gap-2"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                            <span>SINC. MASIVA PROMETEO</span>
                        </button>

                        <button
                            onClick={handleSincMasivaCtas}
                            disabled={cargando || procesando || !filtros.codigoBanco}
                            className="px-10 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                            <span>SINC. MASIVA DE CTAS</span>
                        </button>
                    </div>

                    {/* Tabla de Resultados */}
                    {cargando ? (
                        <div className="flex justify-center items-center py-12">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-800"></div>
                            <span className="ml-3 text-gray-600">Cargando...</span>
                        </div>
                    ) : (
                        <div className="overflow-x-auto rounded-xl overflow-hidden border border-blue-300">
                            <table className="min-w-full border-collapse">
                                <thead>
                                    <tr className="bg-sky-50 text-blue-900 text-sm">
                                        <th className="px-4 py-3 text-left text-sm font-semibold border border-blue-300 first:rounded-tl-xl">Banco</th>
                                        <th className="px-4 py-3 text-center text-sm font-semibold border border-blue-300">Tipo de Cuenta</th>
                                        <th className="px-4 py-3 text-center text-sm font-semibold border border-blue-300">Moneda</th>
                                        <th className="px-4 py-3 text-center text-sm font-semibold border border-blue-300">Nro Cuenta</th>
                                        <th className="px-4 py-3 text-center text-sm font-semibold border border-blue-300">Estado</th>
                                        <th className="px-4 py-3 text-center text-sm font-semibold border border-blue-300">Conf. Prometeo</th>
                                        <th className="px-4 py-3 text-center text-sm font-semibold border border-blue-300">Saldo</th>
                                        <th className="px-4 py-3 text-center text-sm font-semibold border border-blue-300">Fecha Actualización</th>
                                        <th className="px-4 py-3 text-center text-sm font-semibold border border-blue-300 last:rounded-tr-xl">Acciones</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white">
                                    {cuentas.length === 0 ? (
                                        <tr>
                                            <td colSpan={9} className="px-4 py-8 text-center text-gray-500 border border-gray-300">
                                                {filtros.codigoEmpresa ? 'No se encontraron resultados' : 'Seleccione los filtros y presione BUSCAR'}
                                            </td>
                                        </tr>
                                    ) : (
                                        cuentas.map((cuenta, index) => (
                                            <tr
                                                key={`${cuenta.codigoCuenta}-${index}`}
                                                className="hover:bg-blue-50 transition-colors"
                                            >
                                                <td className="px-4 py-3 text-sm text-left border border-gray-200">{cuenta.banco}</td>
                                                <td className="px-4 py-3 text-sm text-left border border-gray-200">{cuenta.tipoCuenta}</td>
                                                <td className="px-4 py-3 text-sm text-center border border-gray-200">{cuenta.moneda}</td>
                                                <td className="px-4 py-3 text-sm text-left border border-gray-200">{cuenta.numeroCuenta}</td>
                                                <td className="px-4 py-3 text-sm text-center border border-gray-200">
                                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${cuenta.estado === 'ACTIVO'
                                                        ? 'bg-green-500 text-white'
                                                        : 'bg-red-500 text-white'
                                                        }`}>
                                                        {cuenta.estado}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3 text-sm text-center border border-gray-200">{cuenta.indicadorPrometeo}</td>
                                                <td className="px-4 py-3 text-sm text-right font-semibold border border-gray-200">
                                                    {cuenta.saldo}
                                                </td>
                                                <td className="px-4 py-3 text-sm text-center border border-gray-200">
                                                    {formatearFecha(cuenta.fechaActualizacion)}
                                                </td>
                                                <td className="px-4 py-3 text-center border border-gray-200">
                                                    <div className="flex justify-center gap-3">
                                                        <button
                                                            onClick={() => handleAbrirEditar(cuenta)}
                                                            title="Editar"
                                                            className="text-blue-600 hover:text-blue-800 transition-colors"
                                                        >
                                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                            </svg>
                                                        </button>
                                                        <button
                                                            onClick={() => handleAbrirCredenciales(cuenta)}
                                                            title="Actualizar credenciales"
                                                            className="text-amber-600 hover:text-amber-800 transition-colors"
                                                        >
                                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                                                            </svg>
                                                        </button>
                                                        <button
                                                            onClick={() => handleAbrirVerMovimientos(cuenta)}
                                                            title="Ver movimientos"
                                                            className="text-cyan-600 hover:text-cyan-800 transition-colors"
                                                        >
                                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                                                            </svg>
                                                        </button>
                                                        <button
                                                            onClick={() => handleActualizar(cuenta)}
                                                            title="Actualizar"
                                                            className="text-purple-600 hover:text-purple-800 transition-colors"
                                                        >
                                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.658 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                                                            </svg>
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {/* Información de resultados */}
                    {cuentas.length > 0 && (
                        <div className="mt-4 text-sm text-gray-600">
                            Total de registros: <span className="font-semibold">{cuentas.length}</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Modal Configuración de Credenciales */}
            {mostrarModalCredenciales && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center z-50 pt-24 pb-8 px-4 overflow-y-auto">
                    <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl flex flex-col max-h-full my-auto">
                        {/* Header fijo */}
                        <div className="flex justify-between items-center px-6 py-4 border-b border-gray-200 flex-shrink-0">
                            <h2 className="text-xl font-semibold text-gray-800">Configuración de credenciales de bancos</h2>
                            <button onClick={handleCerrarCredenciales} className="text-gray-500 hover:text-gray-700 ml-4">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        {/* Cuerpo scrollable */}
                        <div className="p-6 space-y-4 overflow-y-auto flex-1">
                            {/* COD.CUENTA + CUENTA PROMETEO */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm text-gray-600 mb-1">COD.CUENTA</label>
                                    <input
                                        type="text"
                                        value={datosCredenciales.codigoCuenta}
                                        disabled
                                        className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded text-gray-600 cursor-not-allowed"
                                    />
                                    <p className="text-xs text-gray-500 mt-1">Requerido</p>
                                </div>
                                <div>
                                    <label className="block text-sm text-gray-600 mb-1">CUENTA PROMETEO</label>
                                    <input
                                        type="text"
                                        value={datosCredenciales.cuentaPrometeo}
                                        disabled
                                        className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded text-gray-600 cursor-not-allowed"
                                    />
                                    <p className="text-xs text-gray-500 mt-1">Requerido</p>
                                </div>
                            </div>

                            {/* PROVEEDOR */}
                            <div>
                                <label className="block text-sm text-gray-600 mb-1">PROVEEDOR</label>
                                <select
                                    value={datosCredenciales.proveedor}
                                    onChange={(e) => handleCredencialesInputChange('proveedor', e.target.value)}
                                    disabled={cargandoProveedores}
                                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 disabled:bg-gray-100"
                                >
                                    <option value="">-- Seleccione --</option>
                                    {proveedores.map((p) => (
                                        <option key={p.codigoProveedor} value={p.codigoProveedor}>
                                            {p.nombreProvider}
                                        </option>
                                    ))}
                                </select>
                                <p className="text-xs text-gray-500 mt-1">Requerido</p>
                            </div>

                            {/* USUARIO */}
                            <div>
                                <label className="block text-sm text-gray-600 mb-1">USUARIO</label>
                                <input
                                    type="text"
                                    value={datosCredenciales.usuario}
                                    onChange={(e) => handleCredencialesInputChange('usuario', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                />
                                <p className="text-xs text-gray-500 mt-1">Requerido</p>
                            </div>

                            {/* CONTRASEÑA + MOSTRAR */}
                            <div className="grid grid-cols-2 gap-4 items-end">
                                <div>
                                    <label className="block text-sm text-gray-600 mb-1">CONTRASEÑA</label>
                                    <input
                                        type={mostrarPassword ? 'text' : 'password'}
                                        value={datosCredenciales.contrasena}
                                        onChange={(e) => handleCredencialesInputChange('contrasena', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                    />
                                    <p className="text-xs text-gray-500 mt-1">Requerido</p>
                                </div>
                                <div className="flex items-center gap-2 mb-5">
                                    <input
                                        type="checkbox"
                                        id="mostrarPassword"
                                        checked={mostrarPassword}
                                        onChange={(e) => setMostrarPassword(e.target.checked)}
                                        className="w-4 h-4 accent-blue-600"
                                    />
                                    <label htmlFor="mostrarPassword" className="text-sm font-semibold text-gray-700 cursor-pointer select-none">
                                        MOSTRAR
                                    </label>
                                </div>
                            </div>

                            {/* COMPAÑIA */}
                            <div>
                                <label className="block text-sm text-gray-600 mb-1">COMPAÑIA</label>
                                <input
                                    type="text"
                                    value={datosCredenciales.compania}
                                    onChange={(e) => handleCredencialesInputChange('compania', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                />
                                <p className="text-xs text-gray-500 mt-1">Requerido</p>
                            </div>

                            {/* ESTADO + REPLICAR */}
                            <div className="grid grid-cols-2 gap-4 items-end">
                                <div>
                                    <label className="block text-sm text-gray-600 mb-1">ESTADO</label>
                                    <select
                                        value={datosCredenciales.estado}
                                        onChange={(e) => handleCredencialesInputChange('estado', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                    >
                                        <option value="">-- Seleccione --</option>
                                        <option value="ACTIVO">ACTIVO</option>
                                        <option value="INACTIVO">INACTIVO</option>
                                    </select>
                                    <p className="text-xs text-gray-500 mt-1">Requerido</p>
                                </div>
                                <div className="flex items-center gap-2 mb-5">
                                    <input
                                        type="checkbox"
                                        id="replicar"
                                        checked={datosCredenciales.replicar}
                                        onChange={(e) => handleCredencialesInputChange('replicar', e.target.checked)}
                                        className="w-4 h-4 accent-blue-600"
                                    />
                                    <label htmlFor="replicar" className="text-sm font-semibold text-gray-700 cursor-pointer select-none">
                                        REPLICAR
                                    </label>
                                </div>
                            </div>

                            {/* INTERACTIVA */}
                            <div className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    id="interactiva"
                                    checked={datosCredenciales.interactiva}
                                    onChange={(e) => handleCredencialesInputChange('interactiva', e.target.checked)}
                                    className="w-4 h-4 accent-blue-600"
                                />
                                <label htmlFor="interactiva" className="text-sm font-semibold text-gray-700 cursor-pointer select-none">
                                    INTERACTIVA
                                </label>
                            </div>

                            {/* Aviso */}
                            <div className="border-t border-gray-200 pt-3">
                                <p className="text-sm font-semibold text-red-600">Código Credencial:</p>
                                <p className="text-sm text-red-500 mt-1">
                                    Si Ud. inactiva la credencial entonces obligatoriamente tendrá que crear una nueva credencial
                                </p>
                            </div>
                        </div>

                        {/* Footer fijo */}
                        <div className="flex justify-end gap-3 px-6 py-3 border-t border-blue-200 bg-blue-50 flex-shrink-0 rounded-b-lg">

                            <button
                                onClick={handleCerrarCredenciales}
                                disabled={procesando}
                                className="px-4 py-2 border border-blue-400 text-blue-500 rounded-md hover:bg-blue-100 transition-colors disabled:opacity-50 flex items-center gap-2 text-sm font-medium"
                            >
                                Cancelar
                            </button>

                            <button
                                onClick={handleGuardarCredenciales}
                                disabled={procesando}
                                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium disabled:opacity-75 disabled:cursor-not-allowed flex items-center gap-2 text-sm"
                            >
                                {procesando && (
                                    <svg className="animate-spin w-4 h-4 text-white" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                                    </svg>
                                )}
                                {procesando ? 'Guardando...' : 'Guardar Cambios'}
                            </button>

                        </div>
                    </div>
                </div>
            )}

            {/* Modal Editar Datos Cuentas de Bancos */}
            {mostrarModalEditar && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center z-50 pt-24 pb-8 px-4 overflow-y-auto">
                    <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl flex flex-col max-h-full my-auto">
                        {/* Header fijo */}
                        <div className="flex justify-between items-center px-6 py-4 border-b border-gray-200">
                            <h2 className="text-xl font-semibold text-gray-800">Editar-Datos Cuentas de Bancos</h2>
                            <button
                                onClick={handleCerrarEditar}
                                className="text-gray-500 hover:text-gray-700 ml-4"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        {/* Cuerpo scrollable */}
                        <div className="p-4 space-y-4 overflow-y-auto flex-1">
                            {/* Número de Cuenta */}
                            <div>
                                <label className="block text-sm text-gray-600 mb-1">NUMERO DE CUENTA</label>
                                <input
                                    type="text"
                                    value={datosEditar.numeroCuenta}
                                    disabled
                                    className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded text-gray-600 cursor-not-allowed"
                                />
                                <p className="text-xs text-gray-500 mt-1">Requerido</p>
                            </div>

                            {/* Banco y Cuenta Contable */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm text-gray-600 mb-1">Banco</label>
                                    <input
                                        type="text"
                                        value={datosEditar.banco}
                                        disabled
                                        className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded text-gray-600 cursor-not-allowed"
                                    />
                                    <p className="text-xs text-gray-500 mt-1">Requerido</p>
                                </div>

                                {/* Cuenta Contable */}
                                <div>
                                    <label className="block text-sm text-gray-600 mb-1">CUENTA CONTABLE</label>
                                    <input
                                        type="text"
                                        value={datosEditar.cuentaContable}
                                        disabled
                                        className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded text-gray-600 cursor-not-allowed"
                                    />
                                    <p className="text-xs text-gray-500 mt-1">Requerido</p>
                                </div>
                            </div>

                            {/* Tipo de Cuenta */}
                            <div>
                                <label className="block text-sm text-gray-600 mb-1">Tipo de Cuenta</label>
                                <input
                                    type="text"
                                    value={datosEditar.tipoCuenta}
                                    disabled
                                    className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded text-gray-600 cursor-not-allowed"
                                />
                                <p className="text-xs text-gray-500 mt-1">Requerido</p>
                            </div>

                            {/* Cuenta Prometeo */}
                            <div>
                                <label className="block text-sm text-blue-600 font-semibold mb-1">CUENTA PROMETEO</label>
                                <input
                                    type="text"
                                    value={datosEditar.cuentaPrometeo}
                                    onChange={(e) => handleEditarInputChange('cuentaPrometeo', e.target.value)}
                                    placeholder="Ingrese la cuenta prometeo"
                                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                />
                                <p className="text-xs text-gray-500 mt-1">Opcional</p>
                            </div>

                            {/* Estado */}
                            <div>
                                <label className="block text-sm text-gray-600 mb-1">Estado</label>
                                <select
                                    value={datosEditar.estado}
                                    onChange={(e) => handleEditarInputChange('estado', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                >
                                    <option value="ACTIVO">ACTIVO</option>
                                    <option value="INACTIVO">INACTIVO</option>
                                </select>
                                <p className="text-xs text-gray-500 mt-1">Requerido</p>
                            </div>
                        </div>

                        {/* Footer fijo */}
                        <div className="flex justify-end gap-3 px-6 py-3 border-t border-blue-200 bg-blue-50 flex-shrink-0 rounded-b-lg">

                            <button
                                onClick={handleCerrarEditar}
                                disabled={procesando}
                                className="px-4 py-2 border border-blue-400 text-blue-500 rounded-md hover:bg-blue-100 transition-colors disabled:opacity-50 flex items-center gap-2 text-sm font-medium"
                            >
                                Cancelar
                            </button>

                            <button
                                onClick={handleGuardarEditar}
                                disabled={procesando}
                                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium disabled:opacity-75 disabled:cursor-not-allowed flex items-center gap-2 text-sm"
                            >
                                {procesando && (
                                    <svg className="animate-spin w-4 h-4 text-white" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                                    </svg>
                                )}
                                {procesando ? 'Guardando...' : 'Guardar Cambios'}
                            </button>

                        </div>
                    </div>
                </div>
            )}

            {/* Modal Warning - Sinc. Masiva Prometeo en segundo plano */}
            {mostrarModalSincPrometeo && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-8 shadow-2xl max-w-md w-full mx-4">
                        <div className="flex flex-col items-center">
                            <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mb-4">
                                <svg className="w-10 h-10 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-amber-600 mb-2">Procesando</h3>
                            <p className="text-gray-600 text-center mb-2">
                                La sincronización masiva con Prometeo se está ejecutando en segundo plano.
                            </p>
                            <p className="text-gray-500 text-center text-sm mb-6">
                                El resultado será enviado al correo electrónico una vez finalizado el proceso.
                            </p>
                            <button
                                onClick={() => setMostrarModalSincPrometeo(false)}
                                className="px-6 py-2 bg-amber-500 text-white rounded-md hover:bg-amber-600 transition-colors font-semibold"
                            >
                                Aceptar
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal Ver Movimientos */}
            {mostrarModalMovimientos && cuentaSeleccionadaMovimientos && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-6">
                    <div className="bg-white rounded-lg shadow-2xl w-full max-w-6xl flex flex-col max-h-[85vh] mt-10">
                        {/* Header */}
                        <div className="bg-sky-50 border-b border-blue-300 px-6 py-4 rounded-t-lg flex items-center justify-between flex-shrink-0">
                            <button
                                onClick={handleGenerarExcelMovimientos}
                                disabled={!fechaInicioMov || !fechaFinMov}
                                className="flex items-center gap-2 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm font-semibold"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                </svg>
                                GENERAR EXCEL
                            </button>
                            <button
                                onClick={handleCerrarVerMovimientos}
                                className="text-blue-900 hover:text-blue-600 transition-colors text-2xl leading-none"
                            >
                                ✕
                            </button>
                        </div>

                        {/* Info de la cuenta */}
                        <div className="px-6 py-4 border-b border-gray-200 flex-shrink-0">
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-x-8 gap-y-1 text-sm mb-1">
                                <div><span className="text-gray-500 italic">Empresa : </span><span className="font-medium">{cuentaSeleccionadaMovimientos.nombreEmpresa}</span></div>
                                <div><span className="text-gray-500 italic">Cod.Cuenta: </span><span className="font-medium">{cuentaSeleccionadaMovimientos.codigoCuenta}</span></div>
                                <div><span className="text-gray-500 italic">Banco: </span><span className="font-medium">{cuentaSeleccionadaMovimientos.banco}</span></div>
                            </div>
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-x-8 gap-y-1 text-sm">
                                <div><span className="text-gray-500 italic">Nro.Cuenta: </span><span className="font-medium">{cuentaSeleccionadaMovimientos.numeroCuenta}</span></div>
                                <div><span className="text-gray-500 italic">Tipo Cuenta: </span><span className="font-medium">{cuentaSeleccionadaMovimientos.tipoCuenta}</span></div>
                                <div><span className="text-gray-500 italic">Moneda: </span><span className="font-medium">{cuentaSeleccionadaMovimientos.moneda}</span></div>
                            </div>
                        </div>

                        {/* Filtros de fecha */}
                        <div className="px-6 py-4 border-b border-gray-200 flex items-end gap-3 lg:gap-6 flex-wrap flex-shrink-0">
                            <div className="flex flex-col gap-1">
                                <label className="text-sm text-gray-500 italic">FechaInicio</label>
                                <input
                                    type="date"
                                    value={fechaInicioMov}
                                    onChange={(e) => setFechaInicioMov(e.target.value)}
                                    className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                />
                                <span className="text-xs text-gray-400">Requerido</span>
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className="text-sm text-gray-500 italic">FechaFin</label>
                                <input
                                    type="date"
                                    value={fechaFinMov}
                                    onChange={(e) => setFechaFinMov(e.target.value)}
                                    className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                />
                                <span className="text-xs text-gray-400">Requerido</span>
                            </div>
                            <div className="flex gap-3 pb-5">
                                <button
                                    onClick={handleBuscarMovimientos}
                                    disabled={cargandoMovimientos || !fechaInicioMov || !fechaFinMov}
                                    className="px-6 lg:px-10 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                    <span>BUSCAR</span>
                                </button>
                                <button
                                    onClick={handleLimpiarMovimientos}
                                    className="px-6 lg:px-10 py-3 border border-blue-400 text-blue-400 rounded-lg hover:bg-blue-50 transition-colors flex items-center gap-2"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                    <span>LIMPIAR</span>
                                </button>
                            </div>
                        </div>

                        {/* Tabla de movimientos — solo esta sección scrollea */}
                        <div className="flex-1 overflow-auto px-6 pb-6">
                            <table className="w-full text-sm" style={{ minWidth: '700px', borderCollapse: 'separate', borderSpacing: 0 }}>
                                <thead>
                                    <tr className="bg-sky-50 text-blue-900">
                                        <th className="sticky top-0 z-20 px-4 py-3 text-center font-semibold border-t border-b border-l border-r border-blue-300 bg-sky-50">
                                            NroMov.
                                        </th>
                                        <th className="sticky top-0 z-20 px-4 py-3 text-center font-semibold border-t border-b border-r border-blue-300 bg-sky-50">
                                            Moneda
                                        </th>
                                        <th className="sticky top-0 z-20 px-4 py-3 text-center font-semibold border-t border-b border-r border-blue-300 bg-sky-50 whitespace-nowrap">
                                            Fecha de Mov.
                                        </th>
                                        <th className="sticky top-0 z-20 px-4 py-3 text-center font-semibold border-t border-b border-r border-blue-300 bg-sky-50 whitespace-nowrap">
                                            Nro. Referencia
                                        </th>
                                        <th className="sticky top-0 z-20 px-4 py-3 text-left font-semibold border-t border-b border-r border-blue-300 bg-sky-50">
                                            Glosa
                                        </th>
                                        <th className="sticky top-0 z-20 px-4 py-3 text-right font-semibold border-t border-b border-r border-blue-300 bg-sky-50 whitespace-nowrap">
                                            Importe débito
                                        </th>
                                        <th className="sticky top-0 z-20 px-4 py-3 text-right font-semibold border-t border-b border-r border-blue-300 bg-sky-50 whitespace-nowrap">
                                            Importe crédito
                                        </th>
                                        <th className="sticky top-0 z-20 px-4 py-3 text-right font-semibold border-t border-b border-r border-blue-300 bg-sky-50">
                                            ITF
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white">
                                    {cargandoMovimientos ? (
                                        <tr>
                                            <td colSpan={8} className="px-4 py-10 text-center text-gray-500 border border-gray-200">
                                                <div className="flex items-center justify-center gap-2">
                                                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
                                                    Cargando movimientos...
                                                </div>
                                            </td>
                                        </tr>
                                    ) : movimientos.length === 0 ? (
                                        <tr>
                                            <td colSpan={8} className="px-4 py-10 text-center text-gray-500 border border-gray-200">
                                                {fechaInicioMov && fechaFinMov
                                                    ? 'No se encontraron movimientos para el rango seleccionado'
                                                    : 'Seleccione un rango de fechas y presione BUSCAR'}
                                            </td>
                                        </tr>
                                    ) : (
                                        movimientos.map((mov, idx) => (
                                            <tr key={idx} className="hover:bg-blue-50 transition-colors">
                                                <td className="px-4 py-3 text-sm text-center border-b border-l border-r border-gray-200 whitespace-nowrap">{mov.contadorRegistro ?? '-'}</td>
                                                <td className="px-4 py-3 text-sm text-center border-b border-r border-gray-200">{mov.moneda ?? '-'}</td>
                                                <td className="px-4 py-3 text-sm text-center border-b border-r border-gray-200 whitespace-nowrap">{mov.fechaMovimiento ?? '-'}</td>
                                                <td className="px-4 py-3 text-sm text-center border-b border-r border-gray-200 whitespace-nowrap">{mov.referencia ?? '-'}</td>
                                                <td className="px-4 py-3 text-sm text-left border-b border-r border-gray-200">{mov.glosa ?? '-'}</td>
                                                <td className="px-4 py-3 text-sm text-right font-semibold border-b border-r border-gray-200 whitespace-nowrap">{mov.montoDebito != null ? Number(mov.montoDebito).toLocaleString('es-PE', { minimumFractionDigits: 2 }) : '-'}</td>
                                                <td className="px-4 py-3 text-sm text-right font-semibold border-b border-r border-gray-200 whitespace-nowrap">{mov.montoCredito != null ? Number(mov.montoCredito).toLocaleString('es-PE', { minimumFractionDigits: 2 }) : '-'}</td>
                                                <td className="px-4 py-3 text-sm text-right border-b border-r border-gray-200 whitespace-nowrap">{mov.montoITF != null ? Number(mov.montoITF).toLocaleString('es-PE', { minimumFractionDigits: 2 }) : '-'}</td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default TesoreriaSTContainer;
