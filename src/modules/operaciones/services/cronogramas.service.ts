import httpClient from '@global/providers/HttpProvider/http.service';
import { 
    CronogramaFormData, 
    PatrimonioOption, 
    ClienteOption, 
    ConsultaCronogramaResponse,
    SimulacionFormData,
    SimulacionAmortizacionResponse 
} from '../interfaces/cronogramas.interface';

// Servicio para obtener IDs de cronogramas disponibles por patrimonio
export const getCronogramaIdsByPatrimonio = async (codPatrim: number): Promise<number[]> => {
    try {
        console.log('🔍 Obteniendo IDs de cronogramas para patrimonio:', codPatrim);
        
        const data = await httpClient(`crono-operaciones/repCronograma/ids?codPatrim=${codPatrim}`, {
            method: "get",
        });
        
        console.log('✅ IDs de cronogramas obtenidos:', data);
        
        // La API devuelve un array directo de números
        return Array.isArray(data) ? data : [];
    } catch (error) {
        console.error('❌ Error obteniendo IDs de cronogramas:', error);
        return [];
    }
};

// Servicio para obtener patrimonios
export const getPatrimonios = async (): Promise<PatrimonioOption[]> => {
    try {
        console.log('🚀 Llamando API de patrimonios via httpClient...');
        
        const data = await httpClient("crono-operaciones/permisos/findEmpPatrim", {
            method: "get",
        });
        
        console.log('✅ Respuesta API patrimonios:', data);
        
        // Verificar estructura de respuesta y extraer datos
        const responseData = data as any;
        let patrimoniosArray = [];
        
        // Intentar múltiples rutas para extraer los datos
        if (responseData?.body?.lista) {
            patrimoniosArray = responseData.body.lista;
        } else if (responseData?.data) {
            patrimoniosArray = responseData.data;
        } else if (Array.isArray(responseData)) {
            patrimoniosArray = responseData;
        } else if (responseData?.lista) {
            patrimoniosArray = responseData.lista;
        }
        
        console.log('📊 Patrimonios array extraído:', patrimoniosArray);
        console.log('📊 Primer elemento de ejemplo:', patrimoniosArray[0]);
        
        // No filtrar, mostrar todos los patrimonios disponibles
        const patrimoniosFiltered = Array.isArray(patrimoniosArray) ? patrimoniosArray : [];
        
        console.log('🔍 Patrimonios a procesar:', patrimoniosFiltered);
        
        const patrimoniosFormatted = patrimoniosFiltered.map((item: any) => {
            // Mapear diferentes posibles nombres de campos - USAR CODLIB como valor
            const value = item.codlib || item.codigoLibreria || item.codigo || item.id; // CODLIB es el valor correcto
            let nombre = item.nomemp || item.nombre || item.descripcion || item.nombreEmpresa || item.razonSocial;
            
            // Si el nombre ya contiene el código, usar solo el nombre sin código
            if (nombre && typeof nombre === 'string') {
                // Verificar si empieza con el código seguido de guión
                if (nombre.startsWith(`${value} - `)) {
                    nombre = nombre.substring(`${value} - `.length);
                }
                // Verificar patrón "643 - 643 - TEXTO" y extraer solo TEXTO
                const doublePattern = `${value} - ${value} - `;
                if (nombre.startsWith(doublePattern)) {
                    nombre = nombre.substring(doublePattern.length);
                }
            }
            
            // Formato final: "codigo - nombre"
            const label = nombre ? `${value} - ${nombre}` : `Patrimonio ${value}`;
            
            return {
                value: String(value),
                label: label,
                libreria: item.libreria || item.codigoLibreria || '',
                nomemp: nombre,
                codemp: value
            };
        });
        
        console.log('✨ Patrimonios formateados para selector:', patrimoniosFormatted);
        
        return patrimoniosFormatted;
    } catch (error) {
        console.error('❌ Error fetching patrimonios:', error);
        return [];
    }
};

// Servicio para obtener clientes
export const getClientes = async (searchTerm: string = ''): Promise<ClienteOption[]> => {
    try {
        console.log('🚀 Llamando API de clientes via httpClient con POST...');
        
        const data = await httpClient("asset-owner/search", {
            method: "post",
            body: {
                ownerCode: ""
            }
        });
        
        console.log('✅ Respuesta API clientes:', data);
        
        // Verificar estructura de respuesta y extraer datos
        const responseData = data as any;
        let clientesArray = [];
        
        // Intentar múltiples rutas para extraer los datos
        if (responseData?.body?.lista) {
            clientesArray = responseData.body.lista;
        } else if (responseData?.data) {
            clientesArray = responseData.data;
        } else if (Array.isArray(responseData)) {
            clientesArray = responseData;
        } else if (responseData?.lista) {
            clientesArray = responseData.lista;
        }
        
        console.log('📊 Clientes array extraído:', clientesArray);
        console.log('📊 Primer elemento de ejemplo:', clientesArray[0]);
        
        const clientesFormatted = clientesArray.map((item: any) => {
            // Usar la estructura exacta de la API: id y fullName - USAR ID como valor
            const codigo = item.code || item.customerCode || item.codigo;
            const nombre = item.fullName || item.customerName || item.nombre || item.razonSocial;
            const id = item.id || item.clienteId; // ID es el valor correcto para enviar a la API
            
            // Formato: "code - fullName" para fácil búsqueda (mostrar code pero guardar id)
            const label = codigo && nombre 
                ? `${codigo} - ${nombre}` 
                : nombre || `Cliente ${codigo}`;
            
            return {
                value: String(id), // Guardar ID como valor
                label: label,
                customerCode: codigo,
                customerName: nombre
            };
        });
        
        console.log('✨ Clientes formateados para selector:', clientesFormatted);
        
        return clientesFormatted;
    } catch (error) {
        console.error('❌ Error fetching clientes:', error);
        return [];
    }
};

// Servicio para consultar cronogramas
export const consultarCronograma = async (codigoPatrimonio: number, idCronograma: number): Promise<ConsultaCronogramaResponse> => {
    try {
        console.log('🔍 Consultando cronograma:', { codigoPatrimonio, idCronograma });
        
        const requestBody = {
            codigoPatrimonio,
            idCronograma
        };
        
        console.log('📊 Request body para consulta:', requestBody);
        
        const response = await httpClient("crono-operaciones/repCronograma/consultarCronograma", {
            method: "post",
            body: requestBody,
        });
        
        console.log('✅ Respuesta de consulta de cronograma:', response);
        
        return response as ConsultaCronogramaResponse;
    } catch (error) {
        console.error('❌ Error consultando cronograma:', error);
        throw {
            exito: false,
            mensaje: 'Error al consultar el cronograma. Intente nuevamente.',
            error: error
        };
    }
};

// Servicio para generar cronogramas (API real)
// Función helper para transformar datos del formulario al formato de API
const transformarDatosCronograma = (data: CronogramaFormData) => {
    return {
        codigoPatrimonio: parseInt(data.patrimonio) || 0, // patrimonio contiene codlib
        codigoCliente: parseInt(data.cliente) || 0, // cliente contiene id
        numeroEmision: parseInt(data.numCronograma) || 0,
        diaFijo: parseInt((data as any).diaFijo) || 1,
        tipoMoneda: data.moneda === 'PEN' ? "01" : data.moneda === 'USD' ? "02" : "01",
        tipoMonedaObligacion: data.monedaObligacion === 'PEN' ? "01" : data.monedaObligacion === 'USD' ? "02" : "01",
        montoEmision: parseFloat(data.montoEmision) || 0.0,
        cantidadBonos: parseInt(data.nroBonos) || 0,
        numeroPeriodos: parseInt(data.plazo) || 0,
        tipo: data.tipoPorcentaje,
        porcentaje: parseFloat(data.porcentaje) || 0.0,
        fechaInicio: data.fechaInicio,
        periodoInicioAmortizacion: parseInt(data.periodoInicioAmortizacion) || 0,
        montoAmortizacion: parseFloat(data.montoAmortizacion) || 0.0,
        comisionAdministracion: parseFloat(data.comisionAdministracion) || 0.0,
        periodicidad: data.periodicidad === 'Mensual' ? 1 : data.periodicidad === 'Bimestral' ? 2 : data.periodicidad === 'Trimestral' ? 3 : data.periodicidad === 'Cuatrimestral' ? 4 : data.periodicidad === 'Semestral' ? 5 : data.periodicidad === 'Anual' ? 6 : 1,
        opcionFecha: data.opcionFecha === 'Fijo' ? 1 : data.opcionFecha === 'Nro_Dias' ? 2 : data.opcionFecha === 'Dias_Habiles' ? 3 : 1,
        tipoCronograma: data.tipoCronograma === 'Frances' ? 1 : data.tipoCronograma === 'Aleman' ? 2 : data.tipoCronograma === 'Americano' ? 3 : data.tipoCronograma === 'Coril' ? 4 : 1,
        opcionInteres: (data as any).opcionesInteres || 1,
        periodoGracia: (data as any).periodoGracia || 0,
        amortizacionCero: (data as any).amortizacionCero || false,
        usuarioRegistro: (data as any).usuarioRegistro || 'USRWEB00',
        // Campos específicos para tipo Coril
        amortizacionConstante: (data as any).amortizacionConstante || false,
        interesConstante: (data as any).interesConstante || false,
        cuotaConstante: (data as any).cuotaConstante || false
    };
};

export const generarCronograma = async (data: CronogramaFormData): Promise<any> => {
    try {
        console.log('🚀 Generando cronograma con datos:', data);
        
        // Mapear los datos del formulario al formato requerido por la API
        const requestBody = transformarDatosCronograma(data);
        
        console.log('📊 Request body mapeado:', requestBody);
        
        const response = await httpClient("crono-operaciones/repCronograma/generarCronograma", {
            method: "post",
            body: requestBody,
        });
        
        console.log('✅ Respuesta de generación de cronograma:', response);
        
        return {
            success: true,
            message: 'Cronograma generado exitosamente',
            data: response
        };
    } catch (error) {
        console.error('❌ Error generando cronograma:', error);
        throw {
            success: false,
            message: 'Error al generar el cronograma. Intente nuevamente.',
            error: error
        };
    }
};

// Servicio para simular cronograma (vista previa)
export const simularCronograma = async (data: CronogramaFormData): Promise<any> => {
    try {
        console.log('🔄 Simulando cronograma con datos:', data);
        
        // Usar la misma transformación que generarCronograma
        const requestBody = transformarDatosCronograma(data);
        
        console.log('📊 Request body mapeado para simulación:', requestBody);
        
        const response = await httpClient("crono-operaciones/repCronograma/simularCronograma", {
            method: "post",
            body: requestBody,
        });
        
        console.log('✅ Respuesta de simulación de cronograma:', response);
        
        return response;
    } catch (error) {
        console.error('❌ Error simulando cronograma:', error);
        throw {
            success: false,
            message: 'Error al simular el cronograma. Intente nuevamente.',
            error: error
        };
    }
};

// Servicio para modificar fecha de un periodo específico
export const modificarFechaPeriodo = async (data: {
    codigoPatrimonio: number;
    idCronograma: number;
    periodo: number;
    nuevaFecha: string;
    usuarioModificacion: string;
}): Promise<ConsultaCronogramaResponse> => {
    try {
        console.log('📅 Modificando fecha de periodo:', data);
        
        const requestBody = {
            codigoPatrimonio: data.codigoPatrimonio,
            idCronograma: data.idCronograma,
            periodo: data.periodo,
            nuevaFecha: data.nuevaFecha,
            usuarioModificacion: data.usuarioModificacion
        };
        
        console.log('📊 Request body para modificación de fecha:', requestBody);
        
        const response = await httpClient("crono-operaciones/repCronograma/modificar-fecha-periodo", {
            method: "post",
            body: requestBody,
        });
        
        console.log('✅ Respuesta de modificación de fecha:', response);
        
        return response as ConsultaCronogramaResponse;
    } catch (error) {
        console.error('❌ Error modificando fecha de periodo:', error);
        throw {
            exito: false,
            mensaje: 'Error al modificar la fecha del periodo. Intente nuevamente.',
            error: error
        };
    }
};

// Servicio para amortizar un periodo específico
export const amortizarPeriodo = async (data: {
    codPatrim?: number; // Código del patrimonio (opcional pero recomendado)
    idCronograma: number;
    periodo: number;
    moneda: string;
    monto: number;
    tipoReduccion: number; // 1 = Reducir Capital, 2 = Reducir Cuota
    usuarioModificacion?: string; // Usuario que realiza la modificación
}): Promise<ConsultaCronogramaResponse> => {
    try {
        console.log('💰 Amortizando periodo:', data);
        
        // Si es Reducir Capital (tipoReduccion = 1), usar el endpoint modificar-monto-amortizacion
        if (data.tipoReduccion === 1) {
            const requestBody = {
                ...(data.codPatrim && { codPatrim: data.codPatrim }),
                idCronograma: data.idCronograma,
                periodo: data.periodo,
                nuevoMontoAmortizacion: data.monto,
                usuarioModificacion: data.usuarioModificacion || 'USRWEB00'
            };
            
            console.log('📊 Request body para modificar monto amortización:', requestBody);
            
            const response = await httpClient("crono-operaciones/repCronograma/modificar-monto-amortizacion", {
                method: "post",
                body: requestBody,
            });
            
            console.log('✅ Respuesta de modificar monto amortización:', response);
            
            return response as ConsultaCronogramaResponse;
        }
        
        // Si es Reducir Cuota (tipoReduccion = 2), usar el endpoint original
        const requestBody = {
            idCronograma: data.idCronograma,
            periodo: data.periodo,
            moneda: data.moneda,
            monto: data.monto,
            tipoReduccion: data.tipoReduccion,
            usuarioModificacion: data.usuarioModificacion || 'USRWEB00'
        };
        
        console.log('📊 Request body para amortización de periodo:', requestBody);
        
        const response = await httpClient("crono-operaciones/repCronograma/amortizar-periodo", {
            method: "post",
            body: requestBody,
        });
        
        console.log('✅ Respuesta de amortización de periodo:', response);
        
        return response as ConsultaCronogramaResponse;
    } catch (error) {
        console.error('❌ Error amortizando periodo:', error);
        throw {
            exito: false,
            mensaje: 'Error al amortizar el periodo. Intente nuevamente.',
            error: error
        };
    }
};

// Servicio para simular amortización extraordinaria
export const simularAmortizacionExtraordinaria = async (data: SimulacionFormData): Promise<SimulacionAmortizacionResponse> => {
    try {
        console.log('🎯 Simulando amortización extraordinaria:', data);
        
        const requestBody = {
            idCronograma: parseInt(data.idCronograma || '0'),
            montoAmortizacion: parseFloat(data.montoAmortizacion || '0'),
            periodoActual: 6, // Valor fijo por ahora
            opcion: 1, // Valor fijo por ahora
            periodicidad: 1 // Valor fijo por ahora

        };
        
        const result = await httpClient('crono-operaciones/repCronograma/simular-amortizacion-extraordinaria', {
            method: 'post',
            body: requestBody,
        });
        
        console.log('✅ Simulación realizada exitosamente:', result);
        return result as SimulacionAmortizacionResponse;
        
    } catch (error: any) {
        console.error('❌ Error en simulación de amortización:', error);
        throw {
            exito: false,
            mensaje: 'Error al simular la amortización. Intente nuevamente.',
            error: error
        };
    }
};

// Servicio para exportar cronograma a Excel
export const exportarCronogramaExcel = async (codigoPatrimonio: number, idCronograma: number): Promise<Blob> => {
    try {
        console.log('📈 Exportando cronograma a Excel:', { codigoPatrimonio, idCronograma });
        
        const requestBody = {
            codigoPatrimonio,
            idCronograma
        };
        
        const blob = await httpClient('crono-operaciones/repCronograma/exportar-excel', {
            method: 'post',
            body: requestBody,
            config: {
                responseType: 'blob',
            },
        });
        
        console.log('✅ Archivo Excel generado exitosamente');
        return blob as Blob;
        
    } catch (error: any) {
        console.error('❌ Error exportando a Excel:', error);
        throw {
            exito: false,
            mensaje: 'Error al exportar el cronograma a Excel. Intente nuevamente.',
            error: error
        };
    }
};

// Servicio para exportar cronograma a PDF
export const exportarCronogramaPDF = async (codPatrimonio: number, idCronograma: number): Promise<Blob> => {
    try {
        console.log('📋 Exportando cronograma a PDF:', { codPatrimonio, idCronograma });
        
        const requestBody = {
            codPatrimonio,
            idCronograma
        };
        
        const blob = await httpClient('crono-operaciones/repCronograma/exportar-pdf', {
            method: 'post',
            body: requestBody,
            config: {
                responseType: 'blob',
            },
        });
        
        console.log('✅ Archivo PDF generado exitosamente');
        return blob as Blob;
        
    } catch (error: any) {
        console.error('❌ Error exportando a PDF:', error);
        throw {
            exito: false,
            mensaje: 'Error al exportar el cronograma a PDF. Intente nuevamente.',
            error: error
        };
    }
};



// Servicio para amortización prepago
export const amortizacionPrepago = async (data: {
    idCronograma: number;
    montoPrepago: number;
    tipoReprogramacion: 'mantener_cuota' | 'mantener_tiempo'; // mantener_cuota = reduce tiempo, mantener_tiempo = reduce cuota
}): Promise<ConsultaCronogramaResponse> => {
    try {
        console.log('💰 Procesando amortización prepago:', data);
        
        const requestBody = {
            idCronograma: data.idCronograma,
            montoPrepago: data.montoPrepago,
            tipoReprogramacion: data.tipoReprogramacion
        };
        
        console.log('📊 Request body para amortización prepago:', requestBody);
        
        const response = await httpClient("crono-operaciones/repCronograma/amortizacion-prepago", {
            method: "post",
            body: requestBody,
        });
        
        console.log('✅ Respuesta de amortización prepago:', response);
        
        return response as ConsultaCronogramaResponse;
    } catch (error) {
        console.error('❌ Error en amortización prepago:', error);
        throw {
            exito: false,
            mensaje: 'Error al procesar la amortización prepago. Intente nuevamente.',
            error: error
        };
    }
};

// Servicio para cambiar el estado del cronograma (aprobar/rechazar)
export const cambiarEstadoCronograma = async (data: {
    codPatrim?: number;
    idCronograma: number;
    nuevoEstado: number; // 0 = Pendiente, 1 = Aprobado
    usuarioModificacion: string;
    glsa02?: string; // Emisión
    ttra02?: string; // Tipo de intermediario (SAB o TERCERO)
    terc02?: string; // Intermediario (si es TERCERO)
}): Promise<any> => {
    try {
        console.log('✅ Cambiando estado de cronograma:', data);
        
        const requestBody = {
            ...(data.codPatrim !== undefined && { codPatrim: data.codPatrim }),
            idCronograma: data.idCronograma,
            nuevoEstado: data.nuevoEstado,
            usuarioModificacion: data.usuarioModificacion,
            ...(data.glsa02 && { glsa02: data.glsa02 }),
            ...(data.ttra02 && { ttra02: data.ttra02 }),
            ...(data.terc02 !== undefined && { terc02: data.terc02 })
        };
        
        console.log('📊 Request body para cambio de estado:', requestBody);
        
        const response = await httpClient("crono-operaciones/repCronograma/cambiar-estado", {
            method: "post",
            body: requestBody,
        });
        
        console.log('✅ Respuesta de cambio de estado:', response);
        
        return response;
    } catch (error) {
        console.error('❌ Error cambiando estado del cronograma:', error);
        throw {
            exito: false,
            mensaje: 'Error al cambiar el estado del cronograma. Intente nuevamente.',
            error: error
        };
    }
};

// Servicio para generar PDF de simulación de cronograma
export const generarPDFSimulacion = async (payload: any): Promise<Blob> => {
    try {
        console.log('📄 Generando PDF de simulación:', payload);
        
        const blob = await httpClient("crono-operaciones/repCronograma/simuCrono/pdf", {
            method: "post",
            body: payload,
            config: {
                responseType: 'blob',
            },
        });
        
        console.log('✅ PDF generado exitosamente');
        
        return blob as Blob;
    } catch (error) {
        console.error('❌ Error generando PDF:', error);
        throw {
            exito: false,
            mensaje: 'Error al generar el PDF. Intente nuevamente.',
            error: error
        };
    }
};