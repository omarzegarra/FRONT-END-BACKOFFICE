import httpClient from '@global/providers/HttpProvider/http.service';
import { BaseResponse } from '@global/global.interface';
import { ClientesResponse, ClientesFiltros, ClienteItem, ClienteSearchBody } from '../interfaces/clientes.interface';

/**
 * Buscar clientes por filtros con paginación
 */
export const getClientesByFiltro = async (filtros: ClientesFiltros, page: number = 0, size: number = 10): Promise<ClientesResponse> => {
    try {
        console.log('🔍 Buscando clientes con filtros:', filtros);
        console.log('📄 Página:', page, 'Tamaño:', size);

        // Mapear el estado del filtro
        // Códigos de estado: PENDIENTE = 1, APROBADO = 2, POR CAMBIAR = 3
        let codEst = '0'; // Por defecto: todos
        if (filtros.estado) {
            switch(filtros.estado) {
                case 'PENDIENTE':
                    codEst = '1';
                    break;
                case 'APROBADO':
                    codEst = '2';
                    break;
                case 'POR CAMBIAR':
                    codEst = '3';
                    break;
                default:
                    codEst = '0';
            }
        }

        // Construir el body según el formato requerido
        const body: ClienteSearchBody = {
            codEst,
            flagCliente: 1,
            maxpage: 17,
            mensaje: '',
            nombre: filtros.nombre || '',
            numDoc: filtros.numDoc || '',
            page: page
        };

        console.log('📦 Body del request:', body);

        const response = await httpClient<BaseResponse<any>>(`facturacion-st/apicorfid/precli/findAll/${page}/${size}`, {
            method: 'post',
            body: body
        });

        const data = response;
        console.log('✅ Clientes encontrados:', data);

        // Adaptar la respuesta al formato esperado
        const content = (data as any).body?.lista?.content || (data as any).body?.content || (data as any).content || [];
        
        // Mapear cada item del backend a nuestro formato de interfaz
        const clientesMapeados = content.map((item: any): ClienteItem => {
            // Construir el label según el tipo de documento
            let label = '';
            let tipDocTrimmed = (item.tipDoc || '').trim();
            const numDoc = (item.numDoc || '').trim();
            
            // CORRECCIÓN: Si el número tiene 11 dígitos, es RUC aunque el backend diga que es DNI
            if (numDoc.length === 11) {
                tipDocTrimmed = '6';
            } else if (numDoc.length === 8 && tipDocTrimmed !== '3') {
                // Si tiene 8 dígitos y no es CE, debe ser DNI
                tipDocTrimmed = '1';
            }
            
            // Mapear descripción del tipo de documento
            let descorTipDoc = '';
            switch(tipDocTrimmed) {
                case '1':
                    descorTipDoc = 'DNI';
                    break;
                case '3':
                    descorTipDoc = 'C.E';
                    break;
                case '6':
                    descorTipDoc = 'RUC';
                    break;
                default:
                    descorTipDoc = item.objTipDoc?.descor || 'DOCUMENTO';
            }
            
            if (tipDocTrimmed === '1' || tipDocTrimmed === '3') {
                // Persona natural: numDoc + apePat + apeMat + nombre
                const apePat = (item.apePat || '').trim();
                const apeMat = (item.apeMat || '').trim();
                const nombre = (item.nombre || '').trim();
                const fullName = `${apePat} ${apeMat} ${nombre}`.trim();
                label = fullName ? `${item.numDoc} - ${fullName}` : item.numDoc;
            } else if (tipDocTrimmed === '6') {
                // Persona jurídica: numDoc + razon
                const razon = (item.razon || '').trim();
                label = razon ? `${item.numDoc} - ${razon}` : item.numDoc;
            } else {
                // Otros casos
                label = item.numDoc || '';
            }

            // Estado
            const estadoDescripcion = (item.objEstado?.descor || '').trim();

            return {
                codPer: item.codPer || 0,
                numDoc: item.numDoc || '',
                label,
                razon: item.razon,
                nombre: item.nombre,
                apePat: item.apePat,
                apeMat: item.apeMat,
                tipDoc: tipDocTrimmed, // Usar el valor corregido
                estado: item.estado || '',
                estadoDescripcion,
                objTipDoc: {
                    ...item.objTipDoc,
                    descor: descorTipDoc
                },
                correos: item.correos,
                telFijo: item.telFijo,
                telCel: item.telCel,
                objEstado: item.objEstado,
                rawData: item
            };
        });

        return {
            status: true,
            message: 'Clientes obtenidos exitosamente',
            data: clientesMapeados,
            totalElements: (data as any).body?.lista?.totalElements || (data as any).body?.totalElements || clientesMapeados.length,
            totalPages: (data as any).body?.lista?.totalPages || (data as any).body?.totalPages || 1,
            currentPage: page,
            hasMore: ((data as any).body?.lista?.totalPages || (data as any).body?.totalPages || 1) > page + 1
        };
    } catch (error) {
        console.error('❌ Error buscando clientes:', error);
        throw error;
    }
};

/**
 * Obtener lista de todos los clientes para el selector
 */
export const getAllClientes = async (): Promise<ClienteItem[]> => {
    try {
        console.log('🔍 Obteniendo todos los clientes...');
        
        const body: ClienteSearchBody = {
            codEst: '0',
            flagCliente: 1,
            maxpage: 17,
            mensaje: '',
            nombre: '',
            numDoc: '',
            page: 0
        };

        const response = await httpClient<BaseResponse<any>>('facturacion-st/apicorfid/precli/findAll/0/100', {
            method: 'post',
            body: body
        });

        const data = response;
        console.log('✅ Clientes obtenidos:', data);

        const content = (data as any).body?.lista?.content || (data as any).body?.content || (data as any).content || [];
        
        return content.map((item: any): ClienteItem => {
            let label = '';
            const tipDocTrimmed = (item.tipDoc || '').trim();
            
            if (tipDocTrimmed === '1' || tipDocTrimmed === '3') {
                // Persona natural: numDoc + apePat + apeMat + nombre
                const apePat = (item.apePat || '').trim();
                const apeMat = (item.apeMat || '').trim();
                const nombre = (item.nombre || '').trim();
                const fullName = `${apePat} ${apeMat} ${nombre}`.trim();
                label = fullName ? `${item.numDoc} - ${fullName}` : item.numDoc;
            } else if (tipDocTrimmed === '6') {
                // Persona jurídica: numDoc + razon
                const razon = (item.razon || '').trim();
                label = razon ? `${item.numDoc} - ${razon}` : item.numDoc;
            } else {
                // Otros casos
                label = item.numDoc || '';
            }

            return {
                codPer: item.codPer || 0,
                numDoc: item.numDoc || '',
                label,
                razon: item.razon,
                nombre: item.nombre,
                apePat: item.apePat,
                apeMat: item.apeMat,
                tipDoc: item.tipDoc || '',
                estado: item.estado || '',
                estadoDescripcion: (item.objEstado?.descor || '').trim(),
                objTipDoc: item.objTipDoc,
                correos: item.correos,
                telFijo: item.telFijo,
                telCel: item.telCel,
                objEstado: item.objEstado,
                rawData: item
            };
        });
    } catch (error) {
        console.error('❌ Error obteniendo clientes:', error);
        return [];
    }
};
