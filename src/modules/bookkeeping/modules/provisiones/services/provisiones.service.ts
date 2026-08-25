import httpClient from "@global/providers/HttpProvider/http.service";
import { ProvisionItem, ProvisionResponse, PatrimonioOption, OriginadorOption, CuentaBancariaOption } from '../interfaces/provisiones.interface';

// Servicio para obtener patrimonios (usando el mismo endpoint que obligaciones)
export const getPatrimoniosProvisiones = async (): Promise<PatrimonioOption[]> => {
    try {
        const response = await httpClient("st-provisiones/api/permisos/findEmpPatrim", {
            method: "get"
        });

        console.log('Response from patrimonios API:', response);

        // Procesar la respuesta siguiendo el patrón de obligaciones
        const responseData = response as any;
        const empresasData = responseData.body?.lista || responseData.lista || responseData || [];

        const patrimoniosFormateados = empresasData.map((emp: any) => ({
            value: emp.codemp || emp.codigo || emp.id || '',
            label: `${emp.libreria?.replace('PATRIM', '') || emp.codigo || ''} - ${emp.nomemp || emp.nombre || ''}`,
            codemp: emp.codemp || emp.codigo || emp.id || '',
            libreria: emp.libreria || emp.codigo || '',
            nomemp: emp.nomemp || emp.nombre || ''
        }));

        return patrimoniosFormateados;
    } catch (error) {
        console.error('Error fetching patrimonios:', error);
        // En caso de error, usar datos mock
        return [
            {
                value: '058',
                label: '058 - PAT. JOCKEY CLUB',
                codemp: '058',
                libreria: 'PATRIM058',
                nomemp: 'PAT. JOCKEY CLUB'
            },
            {
                value: '537',
                label: '537 - PAT. EN FID. CONDOMINIO CASTILLA',
                codemp: '537',
                libreria: 'PATRIM537',
                nomemp: 'PAT. EN FID. CONDOMINIO CASTILLA'
            }
        ];
    }
};

// Servicio para obtener originadores (usando la nueva API de clientes directamente en localhost)
export const getOriginadoresProvisiones = async (): Promise<OriginadorOption[]> => {
    console.log('🚀 Iniciando llamada a API de clientes en localhost:8389...');

    try {
        const response = await httpClient("st-provisiones/api/clientes", {
            method: "get"
        });


        // Procesar la respuesta de la nueva API de clientes
        const responseData = response as any;
        const clientesData = responseData || [];

        // Si la respuesta es un array, usarlo directamente; si no, buscar en body o lista
        const data = Array.isArray(clientesData) ? clientesData :
            (clientesData.body?.lista || clientesData.body || clientesData.lista || []);


        if (data.length > 0) {
            const originadores = data.map((cliente: any) => ({
                value: cliente.ccli01 || '',
                label: `${(cliente.ndoc01 || '').trim()} - ${(cliente.nbr101 || '').trim()}`,
                fullName: (cliente.nbr101 || '').trim(),
                numberDocument: (cliente.ndoc01 || '').trim(),
                typeDocument: 'RUC',
                email: (cliente.email201 || '').trim()
            }));

            return originadores;
        } else {
            return [];
        }
    } catch (error) {
        console.error('❌ Error fetching originadores from localhost clientes API:', error);
        console.log('🔄 Devolviendo array vacío debido al error');
        return [];
    }
};

// Servicio para obtener provisiones por filtros usando la API real
export const getProvisionesByFiltro = async (params: {
    estado?: string;
    fechaInicio?: string;
    fechaFin?: string;
    codEmp?: string; // Agregar parámetro para código de empresa
}): Promise<ProvisionResponse> => {

    try {
        // Construir query parameters
        const queryParams = new URLSearchParams();

        if (params.estado && params.estado !== 'Todos los estados') {
            queryParams.append('estado', params.estado);
        }

        if (params.fechaInicio) {
            queryParams.append('fechaInicio', params.fechaInicio);
        }

        if (params.fechaFin) {
            queryParams.append('fechaFin', params.fechaFin);
        }

        // Agregar código de empresa al filtro
        if (params.codEmp) {
            queryParams.append('codEmp', params.codEmp);
        }

        const queryString = queryParams.toString();
        const endpoint = `st-provisiones/api/provisiones/filtro${queryString ? `?${queryString}` : ''}`;


        const response = await httpClient(endpoint, {
            method: "get"
        });

        // Procesar la respuesta
        const responseData = response as any;
        const provisionesData = responseData || [];

        // Si la respuesta es un array, usarlo directamente; si no, buscar en body o lista
        const data = Array.isArray(provisionesData) ? provisionesData :
            (provisionesData.body?.lista || provisionesData.body || provisionesData.lista || []);

        // Debug: Mostrar la estructura de los primeros elementos para identificar el campo ID
        if (data.length > 0) {

            // Buscar cualquier campo que pueda ser un ID
            Object.keys(data[0]).forEach(key => {
                const value = data[0][key];
                console.log(`  - ${key}: ${value} (tipo: ${typeof value})`);
            });
        }

        // Transformar los datos al formato esperado si es necesario
        const provisionesTransformadas = data.map((provision: any, index: number) => {
            // Ahora el backend devuelve el campo "id" ✅
            const id = provision.id || provision.id_proviope || '';

            return {
                id_proviope: id, // Usar el ID real del backend
                fechaRegistro: provision.fechaRegistro || '',
                fechaVencimiento: provision.fechaVencimiento || '',
                cuentaOrigen: provision.cuentaOrigen || provision.cuenta || '',
                concepto: provision.concepto || '',
                moneda: provision.moneda || '',
                monto: provision.monto || 0,
                documento: `Provisión ${id}`, // Nombre amigable para el documento
                estado: provision.estado || 'Pendiente',
                _originalData: provision, // Guardar datos originales para debug
                codigoBanco: provision.codigoBanco,
                cantidadAprobaciones: provision.cantidadAprobaciones,
                cantidadAprobadores: provision.cantidadAprobadores,
                saldoDisponible: provision.saldoDisponible,
                totalLiberado: provision.totalLiberado
            };
        });

        return {
            body: {
                lista: provisionesTransformadas,
                totalElements: provisionesTransformadas.length,
                totalPages: 1
            }
        };
    } catch (error) {
        console.error('❌ Error fetching provisiones with filtro API:', error);
        // En caso de error, devolver estructura vacía
        return {
            body: {
                lista: [],
                totalElements: 0,
                totalPages: 0
            }
        };
    }
};

// Servicio para rechazar provisión
export const rechazarProvision = async (id: string): Promise<boolean> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(true);
        }, 500);
    });
};

// Servicio para liberar provisión
export const liberarProvision = async (id: string): Promise<boolean> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(true);
        }, 500);
    });
};

// Servicio para obtener cuentas bancarias por esquema/librería
export const getCuentasBancarias = async (schema: string): Promise<CuentaBancariaOption[]> => {
    console.log('🚀 Iniciando llamada a API de cuentas bancarias...');

    // Limpiar espacios en blanco del schema
    const cleanSchema = schema.replace(/\s+/g, '').toUpperCase();
    console.log(`📡 Schema limpio: "${cleanSchema}" (original: "${schema}")`);

    try {
        const response = await httpClient(`st-provisiones/api/cuentas-bancarias?schema=${cleanSchema}`, {
            method: "get"
        });

        // Procesar la respuesta
        const responseData = response as any;
        const cuentasData = responseData || [];

        // Si la respuesta es un array, usarlo directamente; si no, buscar en body o lista
        const data = Array.isArray(cuentasData) ? cuentasData :
            (cuentasData.body?.lista || cuentasData.body || cuentasData.lista || []);

        console.log('📊 Cuentas bancarias data received:', data);

        // Transformar los datos al formato esperado
        const cuentasTransformadas = data.map((cuenta: any) => ({
            value: cuenta.cuentaBancaria || '', // Usar el número de cuenta real como value
            label: cuenta.cuentaBancaria || '',
            numero: cuenta.cuentaBancaria || '',
            banco: cuenta.codigoBanco,
            codigoCuenta: cuenta.codigoCuenta,
            tipo: '',
            moneda: cuenta.moneda || '',
            monedaNombre: cuenta.moneda === 'S/' ? 'PEN' : cuenta.moneda === '$' ? 'USD' : 'PEN'
        }));
        return cuentasTransformadas;
    } catch (error) {
        return [];
    }
};

// Servicio para registrar nueva provisión
export const registrarProvision = async (data: {
    codEmp: string;
    concepto: string;
    cuenta: string;
    codCliente: string;
    originador: string;
    moneda: string;
    monto: string;
    archivo: File;
    codigoBanco: number;
    fechaVencimiento: string;
}): Promise<any> => {

    try {
        // Crear FormData para envío multipart
        const formData = new FormData();
        formData.append('codEmp', data.codEmp);
        formData.append('concepto', data.concepto);
        formData.append('cuenta', data.cuenta);
        formData.append('codCliente', data.codCliente);
        formData.append('originador', data.originador);
        formData.append('moneda', data.moneda);
        formData.append('monto', data.monto);
        formData.append('archivo', data.archivo);
        formData.append('codigoBanco', String(data.codigoBanco));
        formData.append('fechaVencimiento', data.fechaVencimiento);
        console.log(formData);
        for (const [key, value] of formData.entries()) {
            if (value instanceof File) {
                console.log(`  ${key}: [File] ${value.name} (${value.size} bytes, type: ${value.type})`);
            } else {
                console.log(`  ${key}: ${value}`);
            }
        }


        // Para FormData, necesitamos eliminar el Content-Type para que el navegador lo establezca automáticamente
        const response = await httpClient("st-provisiones/api/provisiones/registrar", {
            method: "post",
            body: formData,
            config: {
                headers: {
                    'Content-Type': undefined // Esto permite que axios establezca automáticamente multipart/form-data
                }
            }
        });
        //console.log('✅ Provisión registrada exitosamente:', response);
        return response;
    } catch (error) {
        throw error;
    }
};

// Servicio para obtener documento de provisión
export const getDocumentoProvision = async (idProviope: string): Promise<any> => {

    try {

        const documentUrl = `${process.env.NEXT_PUBLIC_API_URL}st-provisiones/api/provisiones/${idProviope}/documento`;
        console.log('✅ URL del documento construida:', documentUrl);

        return { url: documentUrl };
    } catch (error) {
        throw error;
    }
};

export const getResumenCuentasBancarias = async (
    schema: string,
    codEmp: string
): Promise<{
    cuentasBancarias: any[];
    totalSolesDisponibles: number;
    totalDolaresDisponibles: number;
}> => {

    const cleanSchema = schema.replace(/\s+/g, '').toUpperCase();

    const endpoint = `st-provisiones/api/cuentas-bancarias/resumen?schema=${cleanSchema}&codEmp=${codEmp}`;

    const response = await httpClient(endpoint, {
        method: "get"
    });

    return response as any;
};

export const getProvisionById = async (id: number): Promise<any> => {
    try {
        const response = await httpClient(`st-provisiones/api/provisiones/${id}`, {
            method: "get"
        });

        return response;
    } catch (error) {
        console.error("Error obteniendo provisión:", error);
        throw error;
    }
};


export const actualizarProvision = async (
    id: number,
    data: {
        codEmp: string;
        concepto: string;
        cuenta: string;
        codCliente: string;
        originador: string;
        moneda: string;
        monto: string;
        archivo?: File | null;
        codigoBanco: number;
        fechaVencimiento: string;
    }
): Promise<any> => {

    const formData = new FormData();

    const provisionJson = {
        codEmp: Number(data.codEmp),
        concepto: data.concepto,
        cuenta: data.cuenta,
        codCliente: Number(data.codCliente),
        originador: data.originador,
        moneda: Number(data.moneda),
        monto: Number(data.monto),
        codigoBanco: data.codigoBanco,
        fechaVencimiento: data.fechaVencimiento
    };

    formData.append(
        "provision",
        new Blob([JSON.stringify(provisionJson)], {
            type: "application/json"
        })
    );

    if (data.archivo) {
        formData.append("archivo", data.archivo);
    }

    const response = await httpClient(`st-provisiones/api/provisiones/${id}`, {
        method: "put",
        body: formData,
        config: {
            headers: {
                'Content-Type': undefined
            }
        }
    });

    return response;
};

export const actualizarEstadoMasivo = async (data: {
    ids: number[];
    estado: "Retenido" | "Liberado" | "Rechazado";
    razonRechazo: string;
    montoLiberar?: number
}) => {
    try {
        const response = await httpClient("st-provisiones/api/provisiones/estado-masivo", {
            method: "put",
            body: data,
            config: {
                headers: {
                    "Content-Type": "application/json"
                }
            }
        });

        return response;
    } catch (error) {
        console.error("Error actualizando estado masivo:", error);
        throw error;
    }
};

export const aprobarProvision = async (
    id: number,
    codUser: number
) => {
    try {
        const response = await httpClient(`st-provisiones/api/provisiones/${id}/aprobar/${codUser}`, {
            method: "post",
            config: {
                headers: {
                    "Content-Type": "application/json"
                }
            }
        });

        return response;

    } catch (error) {
        console.error("Error aprobando provisión:", error);
        throw error;
    }
};

export const getAuthUsuario = async (
    idUser: number
): Promise<{
    idUser: number;
    auth: number | null;
    esAprobador: boolean;
}> => {
    try {
        const response = await httpClient<{
            idUser: number;
            auth: number | null;
            esAprobador: boolean;
        }>(`st-provisiones/api/aprobadores/auth/${idUser}`, {
            method: "get"
        });

        return response;
    } catch (error) {
        console.error("Error obteniendo auth del usuario:", error);
        throw error;
    }
};
