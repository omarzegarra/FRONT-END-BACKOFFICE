import httpClient from "@global/providers/HttpProvider/http.service";
import { IObligacionesEmpresaResponse, IObligacionesResponse } from "../interface/obligaciones.interface";

export const findEmp = async (): Promise<IObligacionesEmpresaResponse> => {
    return httpClient("https://apps.grupocorilst.com/st-spring-boot-new/apicorfid/permisos/findEmp", {
        method: "get",
    });
};

export const findEmpPatrim = async () => {
    return httpClient("crono-operaciones/permisos/findEmpPatrim", {
        method: "get",
    });
};

/*export const findEmpPatrim = async () => {
    return fetch("http://localhost:8384/permisos/findEmpPatrim", {
        method: "get",
         headers: {
        "Content-Type": "application/json",
         }
    });
};*/

export const findObligacionesByCodemp = async (params: {
    codemp: string;
    codusu: string;
    ccli01: string;
    idestado: string;
    codsubfun: string;
    codapp: string;
}) => {
    const queryParams = new URLSearchParams({
        codemp: params.codemp,
        codusu: params.codusu,
        ccli01: params.ccli01,
        idestado: params.idestado,
        codsubfun: params.codsubfun,
        codapp: params.codapp
    });
    
    return httpClient(`crono-operaciones/obligaciones/findObligacionesByCodemp?${queryParams.toString()}`, {
        method: "get",
    });
    /*return fetch(`http://localhost:8384/obligaciones/findObligacionesByCodemp?${queryParams.toString()}`, {
        method: "get",
         headers: {
        "Content-Type": "application/json",
         }
    });*/
};

export const findCronogramas = async (cobl02: string) => {
    return httpClient(`crono-operaciones/obligaciones/findCronogramas?cobl02=${cobl02}`, {
        method: "get",
    });
};

// Servicio para actualizar el estado de un detalle de cronograma
export const actualizarEstadoDetalle = async (data: {
    cobl02: string | number;
    ncuo05: number;
    est05: string;
}): Promise<any> => {
    return httpClient("crono-operaciones/obligaciones/actualizar-estado-detalle", {
        method: "post",
        body: data,
    });
};

/*export const findCronogramas = async (cobl02: string) => {
    return httpClient(`http://localhost:8384/obligaciones/findCronogramas?cobl02=${cobl02}`, {
        method: "get",
         headers: {
        "Content-Type": "application/json",
         }
    });
};*/

/*export const registrarObligacion = async (data: any) => {
    return fetch("http://localhost:8384/obligaciones/registrarObligacion", 
       {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                // "Authorization": `Bearer ${token}`, // si usas seguridad
            },
            body: JSON.stringify(data),
        }
    );
};*/

export const registrarObligacion = async (data: any) => {
    return httpClient("crono-operaciones/obligaciones/registrarObligacion", {
        method: "post",
        body: data,
    });
};

/*export const getModulesByUserService = (idUser: string): Promise<ModuleResponseSchema[]> => {
    return fetch(`http://localhost:8082/permiso/${idUser}/modulos`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    }).then(res => res.json());
};*/


export const uploadSt = async (formData: FormData) => {
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:9090/';
    const url = `${baseUrl}crono-operaciones/archivos/uploadSt`;
    
    // Obtener el token de las cookies usando la misma función que httpClient
    let token: string | null = null;
    if (typeof window !== 'undefined') {
        // En el cliente, obtener token de las cookies del navegador
        const cookies = document.cookie.split(';');
        const tokenCookie = cookies.find(cookie => cookie.trim().startsWith('token='));
        token = tokenCookie ? tokenCookie.split('=')[1] : null;
    }
    
    const headers: HeadersInit = {};
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }
    
    return fetch(url, {
        method: "POST",
        headers: headers,
        body: formData,
        // No establecer Content-Type manualmente, fetch lo hará automáticamente para FormData
    });
};

export const importObligacion = async (data: any) => {
    return httpClient("crono-operaciones/obligaciones/import", {
        method: "post",
        body: data,
    });
};

export const actualizarObligacion = async (data: any) => {
    return httpClient("crono-operaciones/obligaciones/actualizar", {
        method: "put",
        body: data,
    });
};

export const saveAprobacion = async (data: any) => {
    return httpClient("crono-operaciones/obligaciones/saveAprob", {
        method: "post",
        body: data,
    });
};

export const getObligaciones = (params: Record<string, number>): Promise<IObligacionesResponse> => {
    const { page, size } = params;
    return httpClient(`http://localhost:8081/backoffice-accouting-service/api/obligaciones?page=${page}&size=${size}`, {
        method: "get",
    });
};

export const getObligacionesByCodemp = (params: Record<string, number>, codemp: string): Promise<IObligacionesResponse> => {
    const { page, size } = params;
    return httpClient(`http://localhost:8081/backoffice-accouting-service/api/obligaciones/findByCodemp?page=${page}&size=${size}&codemp=${codemp}`, {
        method: "get",
    });
};

export const getObligacionesByFilters = (params: Record<string, any>): Promise<IObligacionesResponse> => {
    return httpClient("http://localhost:8081/backoffice-accouting-service/api/obligaciones/filter", {
        method: "post",
        body: params,
    });
};