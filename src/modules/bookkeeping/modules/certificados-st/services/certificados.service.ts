import httpClient from '@global/providers/HttpProvider/http.service';
import { BaseResponse } from '@global/global.interface';
import { CertificadosResponse, CertificadoItem } from '../interfaces/certificados.interface';

/**
 * Leer plantilla de certificados desde archivo Excel
 */
export const leerPlantillaCertificados = async (file: File): Promise<CertificadosResponse> => {
    console.log('📤 Leyendo plantilla de certificados:', file.name);
    
    const formData = new FormData();
    formData.append('file', file);

    const response = await httpClient<CertificadosResponse>(`certificados-st/certificados/leerPlantilla`, {
        method: 'post',
        body: formData,
        config: {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        },
    });

    console.log('✅ Plantilla leída:', response);
    return response;
};

/**
 * Procesar certificados seleccionados
 */
export const procesarCertificados = async (certificados: CertificadoItem[]): Promise<CertificadosResponse> => {
    console.log('📤 Procesando certificados:', certificados.length);
    
    const response = await httpClient<CertificadosResponse>(`certificados-st/certificados/procesar`, {
        method: 'post',
        body: certificados,
    });

    console.log('✅ Certificados procesados:', response);
    return response;
};

/**
 * Sanitizar parámetros para prevenir SSRF
 */
const sanitizeParam = (param: string | number): string => {
    // Convertir a string y remover caracteres potencialmente peligrosos
    const sanitized = String(param)
        .replace(/[^a-zA-Z0-9_\-\.]/g, '') // Solo caracteres alfanuméricos, guiones, guiones bajos y puntos
        .substring(0, 255); // Limitar longitud
    
    if (!sanitized) {
        throw new Error('Parámetro inválido');
    }
    
    return sanitized;
};

/**
 * Validar extensión de archivo
 */
const validarExtension = (extension: string): string => {
    const extensionesPermitidas = ['pdf', 'xlsx', 'xls', 'doc', 'docx'];
    const ext = extension.toLowerCase();
    
    if (!extensionesPermitidas.includes(ext)) {
        throw new Error('Extensión de archivo no permitida');
    }
    
    return ext;
};

/**
 * Descargar certificado de forma segura
 */
export const descargarCertificado = async (
    fecha: string,
    patrim: string,
    siteFile: string,
    extension: string
): Promise<Blob> => {
    console.log('📥 Descargando certificado:', siteFile);
    
    try {
        // Validar y sanitizar parámetros
        const fechaSanitizada = sanitizeParam(fecha);
        const patrimSanitizado = sanitizeParam(patrim);
        const siteFileSanitizado = sanitizeParam(siteFile);
        const extensionValidada = validarExtension(extension);
        
        // Construir query params de forma segura
        const params = new URLSearchParams({
            fecha: fechaSanitizada,
            patrim: patrimSanitizado,
            siteFile: siteFileSanitizado,
            extension: extensionValidada
        });
        
        // Usar httpClient en lugar de fetch directo
        const response = await httpClient<Blob>(
            `certificados-st/certificados/descargarArchivo?${params.toString()}`,
            {
                method: 'get',
                config: {
                    responseType: 'blob'
                }
            }
        );
        
        console.log('✅ Certificado descargado exitosamente');
        return response;
    } catch (error) {
        console.error('❌ Error descargando certificado:', error);
        throw new Error('Error al descargar el certificado');
    }
};
