import httpClient from "@global/providers/HttpProvider/http.service";
import { MenuResponseSchema, ModuleResponseSchema } from "../schemas/module.schema";


export const getModulesService = (): Promise<ModuleResponseSchema[]> => {
	return httpClient("permiso/buscar-lista/modulo", {
		method: "get",
	});
}

export const getModulesByUserService = (idUser: string): Promise<ModuleResponseSchema[]> => {
	return httpClient(`permiso/${idUser}/modulos`, {
		method: "get",
	});
}

/*export const getModulesByUserService = (idUser: string): Promise<ModuleResponseSchema[]> => {
    return fetch(`http://localhost:8082/permiso/${idUser}/modulos`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    }).then(res => res.json());
};*/

export const getMenuService = (code: number): Promise<MenuResponseSchema[]> => {
	return httpClient(`permiso/buscar-lista/menu?idPadre=${code}`, {
		method: "get",
	});
}

export const getMenuServiceById = (idUser: string, code: number): Promise<MenuResponseSchema[]> => {
	return httpClient(`permiso/${idUser}/menus/${code}`, {
		method: "get",
	});
}

export const getOptionsService = (code: number): Promise<MenuResponseSchema[]> => {
	return httpClient(`permiso/buscar-lista/opcion?idPadre=${code}`, {
		method: "get",
	});
}

export const getOptionsServiceById = (idUser: string, code: number): Promise<MenuResponseSchema[]> => {
	return httpClient(`permiso/${idUser}/opciones/${code}`, {
		method: "get",
	});
}

/*export const getOptionsServiceById = (idUser: string, code: number): Promise<MenuResponseSchema[]> => {
    return fetch(`http://localhost:8082/permiso/${idUser}/opciones/${code}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    }).then(res => res.json());
};*/

export const getSVGService = (icon: string, color?:string): Promise<string> => {
	return httpClient(`permiso/icons/${icon}/${color ? color : "FFFFFF"}`, {
		method: "get",
	});
}