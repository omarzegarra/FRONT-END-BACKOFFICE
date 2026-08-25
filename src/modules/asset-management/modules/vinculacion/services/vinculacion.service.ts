import { CompanyResponse, Company, CompanyOption, Participant, VinculationData, Role, RoleResponse, AssetOwner, AssetOwnerResponse, ParticipantResponse, Interviniente } from '../interfaces/vinculacion.interface';
import httpClient from "@global/providers/HttpProvider/http.service";
import { BaseResponse } from "@global/global.interface";

const BASE_URL = 'http://localhost:8081';

// Función para formatear el número de patrimonio con 3 dígitos
const formatPatrimonyNumber = (number: number): string => {
    return number.toString().padStart(3, '0');
};

// Servicio para obtener todas las empresas con patrimonio
export const getAllCompaniesWithPatrimony = async (): Promise<CompanyOption[]> => {
    console.log('🚀 Obteniendo todas las empresas con patrimonio via gateway...');
    
    try {
        const data: CompanyResponse = await httpClient("companies/patrimony", {
            method: "get",
        });
        
        console.log('✅ Respuesta del API via gateway:', data);
        
        if (!data.success) {
            throw new Error(data.message);
        }
        
        // Transformar los datos al formato de opciones para el dropdown
        const companies = data.data.map((company: Company) => ({
            value: company.companyCode,
            label: `${formatPatrimonyNumber(company.subGroupCode)} - ${company.companyName}`, // Mostrar código formateado y nombre
            companyCode: company.companyCode,
            companyName: company.companyName,
            ruc: company.ruc,
            subGroupCode: company.subGroupCode
        }));

        // Ordenar por subGroupCode de menor a mayor
        companies.sort((a, b) => a.subGroupCode - b.subGroupCode);
        
        console.log('✅ Empresas procesadas y ordenadas por subGroupCode:', companies);
        return companies;
    } catch (error) {
        console.error('❌ Error obteniendo empresas:', error);
        throw error;
    }
};

// Servicio para obtener patrimonio por código de empresa
export const getPatrimonyByCompanyCode = async (companyCode: number): Promise<Company[]> => {
    console.log('🚀 Obteniendo patrimonio para empresa via gateway:', companyCode);
    
    try {
        const data: CompanyResponse = await httpClient(`companies/patrimony?companyCode=${companyCode}`, {
            method: "get",
        });
        
        console.log('✅ Respuesta del API para empresa específica via gateway:', data);
        
        if (!data.success) {
            throw new Error(data.message);
        }

        // Ordenar por subGroupCode de menor a mayor
        const sortedData = data.data.sort((a: Company, b: Company) => a.subGroupCode - b.subGroupCode);
        
        console.log('✅ Patrimonio obtenido y ordenado por subGroupCode:', sortedData);
        return sortedData;
    } catch (error) {
        console.error('❌ Error obteniendo patrimonio por empresa:', error);
        throw error;
    }
};

// Servicio para obtener todos los patrimonios (sin filtrar por empresa)
export const getAllPatrimonies = async (): Promise<Company[]> => {
    console.log('🚀 Obteniendo todos los patrimonios via gateway...');
    
    try {
        const data: CompanyResponse = await httpClient("companies/patrimony", {
            method: "get",
        });
        
        console.log('✅ Respuesta del API para todos los patrimonios via gateway:', data);
        
        if (!data.success) {
            throw new Error(data.message);
        }

        // Ordenar por subGroupCode de menor a mayor
        const sortedData = data.data.sort((a: Company, b: Company) => a.subGroupCode - b.subGroupCode);
        
        console.log('✅ Todos los patrimonios obtenidos y ordenados por subGroupCode:', sortedData);
        return sortedData;
    } catch (error) {
        console.error('❌ Error obteniendo todos los patrimonios:', error);
        throw error;
    }
};

// Servicios para el modal de vinculación
export const getParticipantsByPatrimony = async (companyCode: number): Promise<Participant[]> => {
    console.log('🚀 Obteniendo participantes para codemp via gateway:', companyCode);
    console.log('🔗 Endpoint:', `companies/vincu-patrim/search?codemp=${companyCode}`);
    
    try {
        const response: ParticipantResponse = await httpClient(`companies/vincu-patrim/search?codemp=${companyCode}`, {
            method: "get",
        });
        
        console.log('✅ Respuesta del API de participantes via gateway:', response);
        
        if (!response.success) {
            console.error('❌ API respondió con error:', response.message);
            throw new Error(response.message);
        }
        
        console.log('✅ Participantes del API:', response.data?.length || 0, 'participantes encontrados');
        return response.data || [];
    } catch (error) {
        console.error('❌ Error obteniendo participantes:', error);
        // Retornar datos de ejemplo en caso de error
        return [
            {
                ccli01: 12346,
                ndoc01: "67890123",
                nomCli: "Juan Carlos Perez",
                rol: "PROPIETARIO",
                codemp: companyCode,
                nomemp: "Empresa de Pruebas S.A.",
                libreria: `PATRIM${companyCode.toString().padStart(3, '0')}`
            },
            {
                ccli01: 12347,
                ndoc01: "98765432",
                nomCli: "María González López",
                rol: "BENEFICIARIO",
                codemp: companyCode,
                nomemp: "Empresa de Pruebas S.A.",
                libreria: `PATRIM${companyCode.toString().padStart(3, '0')}`
            }
        ];
    }
};

export const addParticipantToPatrimony = async (participant: Participant): Promise<Participant> => {
    console.log('🚀 Agregando participante al API via gateway:', participant);
    console.log('🔗 Endpoint:', 'companies/vincu-patrim');
    console.log('📋 Body enviado:', JSON.stringify(participant, null, 2));
    
    try {
        const response: any = await httpClient("companies/vincu-patrim", {
            method: "post",
            body: participant,
        });
        
        console.log('✅ Respuesta del API al agregar participante via gateway:', response);
        
        if (!response.success) {
            console.error('❌ Error del API al agregar participante:', response.message);
            throw new Error(response.message);
        }
        
        console.log('🎉 Participante agregado exitosamente');
        return participant; // Retornamos el participante original ya que el API confirma la creación
    } catch (error) {
        console.error('❌ Error agregando participante:', error);
        throw error;
    }
};

export const removeParticipantFromPatrimony = async (companyCode: number, clientId: number, rol: string): Promise<void> => {
    console.log('🚀 Removiendo participante via gateway:', { companyCode, clientId, rol });
    const endpoint = `companies/vincu-patrim/participant?ccli01=${clientId}&rol=${encodeURIComponent(rol)}&codemp=${companyCode}&libreria=PATRIM000`;
    console.log('🔗 Endpoint:', endpoint);
    
    try {
        const response: any = await httpClient(endpoint, {
            method: "delete",
        });
        
        console.log('✅ Respuesta del API al remover participante via gateway:', response);
        
        if (!response.success) {
            throw new Error(response.message);
        }
        
        console.log('✅ Participante removido exitosamente');
    } catch (error) {
        console.error('❌ Error removiendo participante:', error);
        throw error;
    }
};

// Servicio para obtener roles desde la API
export const getRoles = async (): Promise<Role[]> => {
    console.log('🚀 Obteniendo roles via gateway...');
    
    try {
        const data: RoleResponse = await httpClient("companies/roles", {
            method: "get",
        });
        
        console.log('✅ Respuesta del API de roles via gateway:', data);
        
        if (!data.success) {
            throw new Error(data.message);
        }
        
        console.log('✅ Roles obtenidos:', data.data);
        return data.data;
    } catch (error) {
        console.error('❌ Error obteniendo roles:', error);
        // Fallback con roles de ejemplo
        return [
            { idrol: 1, descripcion: 'ADMINISTRADOR' },
            { idrol: 2, descripcion: 'INVERSIONISTA' },
            { idrol: 3, descripcion: 'BENEFICIARIO' }
        ];
    }
};

// Servicio para obtener clientes (asset owners)
export const getAssetOwners = async (ownerCode: string = ""): Promise<AssetOwner[]> => {
    console.log('🚀 Obteniendo asset owners via gateway...');
    
    try {
        const response: any = await httpClient("asset-owner/search", {
            method: "post",
            body: { ownerCode },
        });
        
        if (!response.success) {
            console.warn('⚠️ API response success es false, mensaje:', response.message);
            throw new Error(response.message);
        }
        
        console.log('✅ Asset owners obtenidos del API:', response.data?.length || 0, 'clientes');
        
        // Verificar que response.data sea un array válido
        if (!Array.isArray(response.data)) {
            console.warn('⚠️ response.data no es un array válido, usando fallback');
            throw new Error('Datos inválidos del API');
        }
        
        return response.data;
    } catch (error) {
        console.error('❌ Error obteniendo asset owners, usando fallback data:', error);
        // Fallback con clientes de ejemplo
        const fallbackData = [
            { 
                id: 1,
                code: '001', 
                typeDocument: '6', 
                numberDocument: '20123456789',
                fullName: 'CLIENTE EJEMPLO UNO S.A.C.', 
                accountingAccount: '1000',
                participationPercentage: 100,
                isLegalEntity: true,
                typeEntity: 'JURIDICO',
                email: null,
                phone: '',
                address: 'Dirección ejemplo 1',
                status: true
            },
            { 
                id: 2,
                code: '002', 
                typeDocument: '6', 
                numberDocument: '20987654321',
                fullName: 'CLIENTE EJEMPLO DOS LTDA', 
                accountingAccount: '2000',
                participationPercentage: 100,
                isLegalEntity: true,
                typeEntity: 'JURIDICO',
                email: null,
                phone: '',
                address: 'Dirección ejemplo 2',
                status: true
            },
            { 
                id: 3,
                code: '003', 
                typeDocument: '1', 
                numberDocument: '10123456789',
                fullName: 'PERSONA NATURAL EJEMPLO', 
                accountingAccount: '3000',
                participationPercentage: 100,
                isLegalEntity: false,
                typeEntity: 'NATURAL',
                email: null,
                phone: '',
                address: 'Dirección ejemplo 3',
                status: true
            }
        ];
        console.log('🔄 Retornando fallback data:', fallbackData.length, 'clientes');
        return fallbackData;
    }
};

// Función para obtener intervinientes
export const getIntervinientes = async (): Promise<Interviniente[]> => {
    console.log('🚀 Obteniendo intervinientes via gateway...');
    
    try {
        const response: any = await httpClient('/inter01/activos', {
            method: 'get',
        });
        
        console.log('✅ Respuesta del API de intervinientes via gateway:', response);
        
        if (Array.isArray(response)) {
            return response;
        }
        
        if (response.data && Array.isArray(response.data)) {
            return response.data;
        }
        
        console.warn('⚠️ Respuesta del API no es un array válido');
        return [];
    } catch (error) {
        console.error('❌ Error obteniendo intervinientes via gateway:', error);
        // Fallback con intervinientes de ejemplo
        return [
            {
                cper01: 1,
                nbr01: "EMPRESA INTERVINIENTE UNO",
                tdoc01: 6,
                ndoc01: "20111222333    ",
                ureg01: "SISTEMA",
                freg01: null,
                hreg01: null,
                umod01: null,
                fmod01: null,
                hmod01: null,
                est01: "1",
                odoc01: "",
                rol: null
            },
            {
                cper01: 2,
                nbr01: "MINERA INTERVINIENTE DOS",
                tdoc01: 6,
                ndoc01: "20555999128    ",
                ureg01: "CGONZALES",
                freg01: null,
                hreg01: null,
                umod01: null,
                fmod01: null,
                hmod01: null,
                est01: "1",
                odoc01: "",
                rol: null
            }
        ];
    }
};

// Función para crear un nuevo interviniente
export const createInterviniente = async (intervinienteData: {
    nbr01: string;
    tdoc01: number;
    ndoc01: string;
    rol: string;
    ureg01: string;
    odoc01: string;
}): Promise<any> => {
    console.log('🚀 Creando interviniente via gateway...', intervinienteData);
    
    try {
        const response: any = await httpClient('/inter01', {
            method: 'post',
            body: intervinienteData,
        });
        
        console.log('✅ Respuesta del API crear interviniente via gateway:', response);
        console.log('🔍 Estructura completa de respuesta:', JSON.stringify(response, null, 2));
        
        // Para esta API específica, si no hay error, consideramos que fue exitoso
        // Solo lanzamos error si explícitamente hay un error
        if (response?.error || (response?.success === false && response?.message)) {
            throw new Error(response.message || response.error || 'Error al crear interviniente');
        }
        
        return response;
    } catch (error) {
        console.error('❌ Error creando interviniente via gateway:', error);
        throw error;
    }
};