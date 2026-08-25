import httpClient from '@global/providers/HttpProvider/http.service';
import {
    FiltrosBusqueda,
    ResponseCuentasBancarias,
    SincronizacionResponse,
    ResponseEmpresas,
    ResponseBancos
} from '../interfaces/bam.interface';

/**
 * Obtener todas las empresas disponibles
 */
export const obtenerEmpresas = (): Promise<ResponseEmpresas> => {
    return httpClient('conciliaciones-corp/permisos/findEmpAll', { method: 'get' });
};

/**
 * Obtener todos los bancos disponibles
 */
export const obtenerBancos = (): Promise<ResponseBancos> => {
    return httpClient('conciliaciones-corp/bancos/findBancos', { method: 'get' });
};

/**
 * Buscar cuentas bancarias con filtros
 */
export const buscarCuentasBancarias = (filtros: FiltrosBusqueda): Promise<ResponseCuentasBancarias> => {
    let estadoValue: string | number = '%';
    if (filtros.estado === 'ACTIVO') estadoValue = 1;
    else if (filtros.estado === 'INACTIVO') estadoValue = 0;

    const body = {
        codigoEmpresa: Number(filtros.codigoEmpresa) || 0,
        codigoBanco: filtros.codigoBanco ? Number(filtros.codigoBanco) : -1,
        estado: estadoValue,
        indicadorPrometeo: '%'
    };

    return httpClient('conciliaciones-corp/bancos/findCuentasBancosFiltros', { method: 'post', body });
};

/**
 * Sincronizar cuentas bancarias
 */
export const sincronizarCuentas = (): Promise<SincronizacionResponse> => {
    return httpClient('conciliaciones-corp/bancos/sincronizarCuentas', { method: 'post' });
};

/**
 * Exportar cuentas bancarias
 */
export const exportarCuentasBancarias = (filtros: FiltrosBusqueda): Promise<Blob> => {
    return httpClient('conciliaciones-corp/bancos/exportarCuentas', {
        method: 'post',
        body: filtros,
        config: { responseType: 'blob' },
    });
};

/**
 * Obtener reporte de saldos
 */
export const obtenerReporteSaldos = (): Promise<Blob> => {
    return httpClient('conciliaciones-corp/bancos/download/SaldoGeneral', {
        method: 'get',
        config: { responseType: 'blob' },
    });
};

/**
 * Obtener reporte de estado completo
 */
export const obtenerReporteEstado = (): Promise<Blob> => {
    return httpClient('conciliaciones-corp/bancos/sincronizador/reporteCompleto', {
        method: 'get',
        config: { responseType: 'blob' },
    });
};

/**
 * Enviar empresa a conciliar
 */
export const enviarAConciliacion = (codigoEmpresa: string): Promise<SincronizacionResponse> => {
    return httpClient(`conciliaciones-corp/bancos/enviarAConciliacion?entorno=INTRANET&codigoEmpresa=${codigoEmpresa}`, { method: 'post' });
};

/**
 * Sincronización masiva con Prometeo
 */
export const sincronizarMasivaPrometeo = (filtros?: FiltrosBusqueda): Promise<SincronizacionResponse> => {
    return httpClient('conciliaciones-corp/bancos/sincronizarMasivaPrometeo', {
        method: 'post',
        body: filtros || {},
    });
};

/**
 * Sincronización masiva Prometeo (ejecuta en segundo plano, envía resultado por correo)
 */
export const sincronizarArchivoPrometeo = (usuario: string): Promise<SincronizacionResponse> => {
    return httpClient('conciliaciones-corp/bancos/sincronizador/start', { method: 'post', body: { usuario } });
};

/**
 * Sincronización masiva de cuentas AS400
 */
export const sincronizarMasivaCuentasAS400 = async (codigoBanco: string): Promise<{ success: boolean; data: SincronizacionResponse }> => {
    const data = await httpClient<SincronizacionResponse>(
        `conciliaciones-corp/bancos/sincronizaCuentasAS400Masivo?usuario=USERWEB&codigoBanco=${codigoBanco}`,
        { method: 'post' }
    );
    return { success: true, data };
};

/**
 * Sincronización de cuentas AS400 por empresa y banco
 */
export const sincronizarCuentasAS400 = async (codigoEmpresa: string, codigoBanco: string): Promise<{ success: boolean; data: SincronizacionResponse }> => {
    const data = await httpClient<SincronizacionResponse>(
        `conciliaciones-corp/bancos/sincronizaCuentasAS400?usuario=USERWEB&codigoEmpresa=${codigoEmpresa}&codigoBanco=${codigoBanco}`,
        { method: 'post' }
    );
    return { success: true, data };
};

/**
 * Obtener proveedores de un banco
 */
export const obtenerProveedoresBanco = (
    codigoBanco: number
): Promise<{ lista: { codigoProveedor: string; codigoBanco: number; nombreProvider: string; estadoProveedor: string }[] }> => {
    return httpClient(`conciliaciones-corp/bancos/findProviderBancosAll?codigoBanco=${codigoBanco}`, { method: 'get' });
};

/**
 * Obtener movimientos Prometeo de una cuenta (POST con query params)
 */
export const obtenerMovimientosPrometeo = (params: {
    codigoEmpresa: string;
    codigoBanco: number;
    codigoCuenta: number;
    codigoMoneda: number;
}): Promise<{ lista: any[]; status: boolean; mensaje: string }> => {
    const query = new URLSearchParams({
        entorno: 'INTRANET',
        codigoEmpresa: params.codigoEmpresa,
        codigoBanco: String(params.codigoBanco),
        codigoCuenta: String(params.codigoCuenta),
        codigoMoneda: String(params.codigoMoneda)
    }).toString();

    return httpClient(`conciliaciones-corp/bancos/findMovimientosPrometeo?${query}`, { method: 'post' });
};

/**
 * Buscar credencial existente por filtros
 */
export const buscarCredencialFiltros = (params: {
    codigoEmpresa: string;
    codigoBanco: number;
    codigoCuenta: number;
    moneda: number;
}): Promise<{
    accion: string;
    status: boolean;
    lista: {
        idCredencial: number;
        idCredencialCuenta: number;
        codigoEmpresa: number;
        codigoBanco: number;
        codigoCuenta: number;
        codigoProveedor: number;
        usuario: string;
        contrasena: string;
        codCompany: string;
        estado: string;
        flagInteractiva: number;
        tipoInteractiva: string | null;
        clienteInteractiva: string | null;
        usuarioInteractiva: string | null;
        passInteractiva: string | null;
    }[];
}> => {
    return httpClient('conciliaciones-corp/bancos/findCredencialBancosFiltros', { method: 'post', body: params });
};

/**
 * Registrar/actualizar credenciales de una cuenta bancaria
 */
export const registrarCredencial = (body: {
    registrarCredencialCuentaDTO: {
        idCredencialCuenta: number;
        estado: string;
        codigoEmpresa: string;
        codigoCuenta: number;
        moneda: number;
        usuarioRegistro: string;
    };
    registrarCredencialDTO: {
        idCredencial: number;
        codigoEmpresa: string;
        codigoBanco: number;
        codigoCuenta: number;
        codigoProveedor: number;
        usuario: string;
        contrasena: string;
        codCompany: string;
        estado: string;
        usuarioModifico: string;
        replicar: boolean;
        interactiva: number;
        tipoInteractiva: string;
        clienteInteractiva: string;
        usuarioInteractiva: string;
        passInteractiva: string;
    };
}): Promise<{ success: boolean; message?: string }> => {
    return httpClient('conciliaciones-corp/bancos/registrarCredencial', { method: 'post', body });
};

/**
 * Editar datos de una cuenta bancaria
 */
export const editarCuentaBancaria = (body: {
    codigoEmpresa: string;
    codigoCuenta: number;
    codigoMoneda: number;
    numeroCuenta: string;
    tipoCuenta: number;
    cuentaContable: string;
    cuentaPrometeo: string;
    codigoBanco: number;
    estado: number;
    concilia: number;
    usuarioRegistro: string;
}): Promise<{ status: boolean; mensaje: string }> => {
    return httpClient('conciliaciones-corp/bancos/editarCuenta', { method: 'post', body });
};

/**
 * Buscar movimientos de una cuenta por rango de fechas
 */
export const buscarMovimientosCuentaFechas = (params: {
    codigoEmpresa: string;
    codigoCuenta: number;
    moneda: number;
    fechaInicio: string;
    fechaFin: string;
}): Promise<{ lista: any[] }> => {
    return httpClient('conciliaciones-corp/bancos/findMovimientosFiltros', { method: 'post', body: params });
};

/**
 * Descargar Excel de movimientos de una cuenta
 */
export const descargarMovimientosExcel = (params: {
    fechaInicio: string;
    fechaFin: string;
    codigoEmpresa: string;
    codigoCuenta: number;
    moneda: number;
}): Promise<Blob> => {
    const query = new URLSearchParams({
        fechaInicio: params.fechaInicio,
        fechaFin: params.fechaFin,
        codigoEmpresa: params.codigoEmpresa,
        codigoCuenta: String(params.codigoCuenta),
        moneda: String(params.moneda)
    }).toString();

    return httpClient(`conciliaciones-corp/bancos/descargarMovimientos?${query}`, {
        method: 'get',
        config: { responseType: 'blob' },
    });
};
