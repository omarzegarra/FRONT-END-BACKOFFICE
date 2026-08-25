import httpClient from '@global/providers/HttpProvider/http.service';
import { BaseResponse } from '@global/global.interface';
import { ConvenioResponse, ConvenioFiltros, PatrimonioOption, ConvenioSearchBody, ComprobanteItem } from '../interfaces/convenios.interface';

/**
 * Obtener lista de patrimonios para el selector desde el endpoint real
 */
export const getPatrimoniosConvenios = async (): Promise<PatrimonioOption[]> => {
    try {
        console.log('🔍 Obteniendo patrimonios para convenios...');
        
        const data = await httpClient<BaseResponse<any>>('facturacion-st/apicorfid/permisos/findEmp', {
            method: 'get',
        });

        console.log('✅ Patrimonios obtenidos:', data);

        // Formatear la respuesta según la estructura de la API
        const patrimonios = (data as any).body?.lista || (data as any).lista || [];

        return patrimonios.map((item: any) => ({
            value: item.codlib,
            label: `${item.codlib} - ${item.nomemp}`,
            codemp: item.codemp,
            libreria: item.libreria
        }));
    } catch (error) {
        console.error('❌ Error obteniendo patrimonios:', error);
        // Retornar array vacío en caso de error
        return [];
    }
};

/**
 * Buscar convenios por filtros
 */
export const getConveniosByFiltro = async (filtros: ConvenioFiltros, codFide: string, page: number = 0, size: number = 10): Promise<ConvenioResponse> => {
    try {
        console.log('🔍 Buscando convenios con filtros:', filtros);
        console.log('🏢 Código fideicomiso:', codFide);
        console.log('📄 Página:', page, 'Tamaño:', size);

        // Mapear el estado del filtro al código de estado del backend
        let codEst = '0'; // Por defecto: todos
        if (filtros.estado) {
            switch(filtros.estado) {
                case 'POR_APROBAR':
                    codEst = '1';
                    break;
                case 'RECHAZADO':
                    codEst = '2';
                    break;
                case 'APROBADO':
                    codEst = '3';
                    break;
                case 'REEMPLAZADO':
                    codEst = '4';
                    break;
                default:
                    codEst = '0';
            }
        }

        // Construir el body según el formato requerido
        const body: ConvenioSearchBody = {
            codEst,
            codFide,
            maxpage: 1,
            mensaje: '',
            nombrePer: filtros.nombrePer || '',
            nomfideicomiso: '',
            numDoc: filtros.numDoc || '',
            page: page
        };

        console.log('📦 Body del request:', body);

        const response = await httpClient<BaseResponse<any>>(`facturacion-st/apicorfid/convenio/findAll/${page}/${size}`, {
            method: 'post',
            body: body
        });

        const data = response;
        console.log('✅ Convenios encontrados:', data);

        // Adaptar la respuesta al formato esperado
        const content = (data as any).body?.lista?.content || (data as any).body?.content || (data as any).content || [];
        
        // Mapear cada item del backend a nuestro formato de interfaz
        const conveniosMapeados = content.map((item: any) => {
            // DEBUG: Ver estructura completa del item
            console.log('🔍 Item completo:', JSON.stringify(item, null, 2));
            console.log('🔍 relPreCli:', item.relPreCli);
            console.log('🔍 clienteAdm:', item.relPreCli?.clienteAdm);
            console.log('🔍 nombre:', item.relPreCli?.clienteAdm?.nombre);
            
            // Construir fideicomitente: nombre (de relPreCli.clienteAdm.nombre) + tipo doc + num doc
            // Probar múltiples rutas para obtener el nombre y eliminar espacios en blanco
            const nombre = (
                item.relPreCli?.clienteAdm?.nombre || 
                item.objPreCli?.relPreCli?.clienteAdm?.nombre ||
                item.objPreCli?.razon || 
                ''
            ).trim();
            
            const tipoDocDescor = (item.objPreCli?.objTipDoc?.descor || '').trim();
            const numDoc = (item.objPreCli?.numDoc || '').trim();
            const fideicomitente = `${nombre}\n${tipoDocDescor}: ${numDoc}`;
            
            // Tipo de comisión
            const tipoComi = (item.objTipComi?.deslar || '').trim();
            
            // Monto: moneda + importe
            const monedaDescor = (item.objMoneda?.descor || '').trim();
            const importe = parseFloat(item.importe || 0).toFixed(2);
            const monto = `${monedaDescor} ${importe}`;
            
            // Estado: incluir objActv si no está vacío
            const estadoBase = (item.objEstado?.descor || '').trim();
            const actv = (item.objActv?.descor || '').trim();
            const estado = actv && actv !== '' ? `${estadoBase}/${actv}` : estadoBase;
            
            return {
                id: item.codConv?.toString() || '',
                fideicomitente,
                tipoComi,
                monto,
                estado,
                rawData: item // Guardamos los datos originales por si se necesitan
            };
        });

        return {
            status: true,
            message: 'Convenios obtenidos exitosamente',
            data: conveniosMapeados,
            totalElements: (data as any).body?.lista?.totalElements || (data as any).body?.totalElements || conveniosMapeados.length,
            totalPages: (data as any).body?.lista?.totalPages || (data as any).body?.totalPages || 1,
            currentPage: page,
            hasMore: ((data as any).body?.lista?.totalPages || (data as any).body?.totalPages || 1) > page + 1
        };
    } catch (error) {
        console.error('❌ Error buscando convenios:', error);
        throw error;
    }
};

/**
 * Obtener comprobantes de un convenio
 */
export const getComprobantesByConvenio = async (codConv: number): Promise<ComprobanteItem[]> => {
    try {
        console.log('🔍 Obteniendo comprobantes del convenio:', codConv);

        const body = {
            arrComprobantes: [],
            codConv: codConv,
            maxpage: 0,
            page: 0
        };

        console.log('📦 Body del request:', body);

        const response = await httpClient<BaseResponse<any>>('facturacion-st/apicorfid/convenio/findAllCrono/0/20', {
            method: 'post',
            body: body
        });

        const data = response;
        console.log('✅ Comprobantes encontrados:', data);

        // Adaptar la respuesta al formato esperado
        const content = (data as any).body?.lista?.content || (data as any).body?.content || (data as any).content || [];
        
        // Mapear cada comprobante
        const comprobantesMapeados = content.map((item: any) => {
            const fecha = item.fchEvt || '';
            const tipoDoc = (item.objTipComp?.descor || '').trim();
            const nroFactura = `${item.serComp || ''}-${item.numComp || ''}`;
            const concepto = item.glosa || '';
            const monedaDescor = (item.objMoneda?.descor || '').trim();
            const monto = `${monedaDescor} ${item.strTotal || item.total || '0.00'}`;
            const estado = (item.objEstado?.descor || '').trim();
            
            return {
                fecha,
                tipoDoc,
                nroFactura,
                concepto,
                monto,
                estado,
                rawData: item
            };
        });

        return comprobantesMapeados;
    } catch (error) {
        console.error('❌ Error obteniendo comprobantes:', error);
        throw error;
    }
};

/**
 * Obtener detalle de un convenio por ID
 */
export const getConvenioById = async (id: string): Promise<any> => {
    try {
        console.log('🔍 Obteniendo detalle del convenio:', id);

        const response = await httpClient(`convenios/${id}`, {
            method: 'get',
        });

        console.log('✅ Detalle del convenio obtenido:', response);
        return response;
    } catch (error) {
        console.error('❌ Error obteniendo detalle del convenio:', error);
        throw error;
    }
};

/**
 * Iniciar comisión de un convenio
 */
export const iniciarComision = async (convenioData: any, fchMinuta: string, usuario: string): Promise<any> => {
    try {
        console.log('🚀 Iniciando comisión del convenio:', convenioData);

        const rawData = convenioData.rawData || {};
        
        // Construir el body según el formato requerido
        const body = {
            actv: rawData.objActv?.codActv?.toString() || "1",
            btnguardar: false,
            codConv: parseInt(convenioData.id) || 0,
            codFrecuencia: rawData.objFrecuencia?.codFrecuencia?.toString() || "",
            codPeriodicidad: rawData.objPeriodicidad?.codPeriodicidad?.toString() || "",
            fchEmision: rawData.fchEmision || "",
            fchMinuta: fchMinuta,
            glosa: rawData.glosa || "",
            importe: parseFloat(rawData.importe) || 0,
            mntValor: parseFloat(rawData.mntValor || rawData.importe) || 0,
            nomfideicomiso: rawData.nomfideicomiso || "",
            porc: parseFloat(rawData.porc) || 0,
            tipCalc: rawData.objTipCalc?.codTipCalc?.toString() || "1",
            tipComi: rawData.objTipComi?.codTipComi?.toString() || "",
            uplContrato: false,
            usrMod: usuario
        };

        console.log('📦 Body del request iniciar comisión:', body);

        const data = await httpClient<BaseResponse<any>>('facturacion-st/apicorfid/convenio/iniComision', {
            method: 'post',
            body: body
        });

        console.log('✅ Comisión iniciada exitosamente:', data);

        return data;
    } catch (error) {
        console.error('❌ Error iniciando comisión:', error);
        throw error;
    }
};

/**
 * Detener comisión de un convenio
 */
export const detenerComision = async (convenioData: any, usuario: string): Promise<any> => {
    try {
        console.log('🛑 Deteniendo comisión del convenio:', convenioData);

        const rawData = convenioData.rawData || {};
        
        // Construir el body según el formato requerido
        const body = {
            actv: "2",
            btnguardar: false,
            codActv: rawData.objActv?.codActv?.toString() || "",
            codConv: parseInt(convenioData.id) || 0,
            codConvReemp: 0,
            codDiaEmision: rawData.codDiaEmision?.toString() || "0",
            codEstado: rawData.objEstado?.codEstado?.toString() || "",
            codFide: rawData.codFide || 0,
            codFrecuencia: rawData.objFrecuencia?.codFrecuencia?.toString() || "",
            codMoneda: rawData.objMoneda?.codMoneda || "",
            codPer: rawData.objPreCli?.codPer || 0,
            codPeriodicidad: rawData.objPeriodicidad?.codPeriodicidad?.toString() || "",
            codTipCalc: rawData.objTipCalc?.codTipCalc?.toString() || "",
            codTipComi: rawData.objTipComi?.codTipComi?.toString() || "",
            digDiaEmision: rawData.digDiaEmision?.toString() || "",
            digFrecuencia: rawData.digFrecuencia?.toString() || "",
            digImpuesto: rawData.digImpuesto?.toString() || "",
            digMoneda: rawData.digMoneda?.toString() || "",
            digPeriodicidad: rawData.digPeriodicidad?.toString() || "",
            estado: "3",
            fchEmision: rawData.fchEmision || "",
            fileConvenio: null,
            filename: "",
            glosaAdic: "",
            importe: parseFloat(rawData.importe) || 0,
            newFide: false,
            nomfideicomiso: "",
            nomfideicomitente: rawData.objPreCli ? 
                `${rawData.objPreCli.numDoc || ''} - ${rawData.objPreCli.razon || ''}` : "",
            obs: "",
            opcAprobar: false,
            opcDetener: true,
            opcRechazar: false,
            opcReemp: false,
            plazo: parseInt(rawData.plazo) || 0,
            porc: parseFloat(rawData.porc) || 0,
            subTipFide: "0",
            subTipoActivo: false,
            tipCalc: rawData.objTipCalc?.codTipCalc?.toString() || "1",
            tipComi: rawData.objTipComi?.codTipComi?.toString() || "",
            tipFide: rawData.tipFide || "",
            tipImpuesto: rawData.tipImpuesto?.toString() || "1",
            uplConvenio: false,
            usrMod: usuario,
            usrReg: rawData.usrReg || usuario
        };

        console.log('📦 Body del request detener comisión:', body);

        const data = await httpClient<BaseResponse<any>>('facturacion-st/apicorfid/convenio/detComision', {
            method: 'post',
            body: body
        });

        console.log('✅ Comisión detenida exitosamente:', data);

        return data;
    } catch (error) {
        console.error('❌ Error deteniendo comisión:', error);
        throw error;
    }
};
