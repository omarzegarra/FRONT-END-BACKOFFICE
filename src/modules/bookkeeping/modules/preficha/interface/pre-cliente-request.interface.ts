import { ITipoDocumento } from "../../operaciones-fideicomiso/interface/operaciones-fideicomiso.interface";
import { FilterPrefichaFideicomisoSchema } from "../schema/filter-preficha-fideicomiso.schema";

export interface PreClienteRequest {
    numDoc?: string;
    nombre?: string;
    flagCliente?: number;
    codEst?: string;
    arrEstados?: IEstados[],
    arrPreficha?: [];
    mensaje?: string;
    page?: number;
    maxpage?: number;
    openNuevo?: boolean;
    accesos?: string;
    openSnack?: boolean;
    snackMensaje?: string;
    snackClass?: string;
    snackIcon?: string;
    openDatos?: boolean;
    idctaDatos?: number;
    objNew?: {
        "codPer": 0
    },
    obj?: {
        "codPer": 0
    },
    openUpdStt?: boolean;
    opcAprobar?: boolean;
}

export interface IEstados {
    tipoDocumento?: ITipoDocumento[]
}

export interface IEmpresaPrefichaResponse {
    lista: IEmpresa[];
}

export interface IEmpresa {
    estado?: string,
    libreria?: string,
    ruc?: string,
    libficha?: string,
    selected?: boolean,
    codemp?: string,
    nomemp?: string,
    codlib?: string
}

export interface IPaisesPrefichaResponse {
    lista: IPaises[];
}

export interface IPaises {
    codPais: string,
    nomPais: string,
    codMoneda: string
}

export interface IDepartamento {
    id: {
        digide: string;
        codtab: string;
    };
    descor: string;
    deslar: string;
}

export interface IDepartamentoResponse {
    lista: IDepartamento[];
}

export interface IProvinciasResponse {
    lista: IProvincia[];
}

export interface IProvincia {
    codtab: string,
    nombre: string,
    capital: string,
    region: string
}

export interface IDistritosResponse {
    lista: IDistrito[];
}

export interface IDistrito {
    codtab: string,
    nombre: string,
    capital: string,
    region: string
}

export interface IRolesResponse {
    lista: IRol[];
}

export interface IRol {
    codROl: string,
    descrip: string,
    estadoR: number,
    modulos: string[]
}

export interface IPreClienteRequest {
    numDoc: string;
    codlib: string;
    codROl: string;
    orden_v: number;
    nombre: string;
    apePat: string;
    apeMat: string;
    codPais: string;
    codPaisNac: string;
    correos: string;
    codDpto: string | null;
    digDpto: string | null;
    codProv: string | null;
    ubigeo: string | null;
    dir: string;
    telCel: string;
}

export interface IPreClienteTestRequest {
    numDoc: string;
    nombre: string;
    flagCliente: number;
    codEst: string;
    // arrEstados: [];
    // arrPreficha: [];
    // mensaje: string;
    // page: number;
    // maxpage: number;
    // openNuevo: false,
    // accesos: string;
    // openSnack: false,
    // snackMensaje: string;
    // snackClass: string;
    // snackIcon: string;
    // openDatos: false,
    // idctaDatos: number;
}

export interface PreClienteResponse {
    estado: string;
    nombre: string;
    codPer: number;
    numDoc: string;
    correos: string;
    telCel: string;

    apePat?: string;                                                                                                                                                                                                                                                         
    apeMat?: string;                                                                                                                                                                                                                                                         
    telFijo?: string;                                                                                                                                                                                                                                                        
    codPaisNac?: string;                                                                                                                                                                                                                                                     
    codPais?: string;                                                                                                                                                                                                                                                        
    codDpto?: string | null;                                                                                                                                                                                                                                                 
    codProv?: string | null;                                                                                                                                                                                                                                                 
    ubigeo?: string | null;                                                                                                                                                                                                                                                  
    dir?: string;                                                                                                                                                                                                                                                            
    codlib?: string;                                                                                                                                                                                                                                                         
    orderValidador?: string;                                                                                                                                                                                                                                                 
    codROl?: string;
}

export interface ApiCustomResponse {
    statusCodeValue: number;
    body: {
        lista: {
            content: PreClienteResponse[];
            totalElements: number;
            totalPages: number;
            number: number;
        }
    }
}

export const mapPreClienteResponse = (response: ApiCustomResponse) => {
    const lista = response.body.lista;

    return {
        data: lista.content.map(item => ({
            ...item,
            estado: item.estado?.trim(),
            nombre: item.nombre?.trim(),
            numDoc: item.numDoc,
            correos: item.correos,
            telCel: item.telCel,

            apePat: item.apePat?.trim(),                                                                                                                                                                                                                                   
            apeMat: item.apeMat?.trim(),
            dir: item.dir?.trim(),                                                                                                                                                                                                                                         
            codPais: item.codPais?.trim(),                                                                                                                                                                                                                                 
            codPaisNac: item.codPaisNac?.trim(),                                                                                                                                                                                                                           
            codDpto: item.codDpto?.trim(),                                                                                                                                                                                                                                 
            codProv: item.codProv?.trim(),                                                                                                                                                                                                                                 
            ubigeo: item.ubigeo?.trim(),                                                                                                                                                                                                                                   
            codlib: item.codlib?.trim(),                                                                                                                                                                                                                                   
            codROl: item.codROl?.trim(),

        })),
        total: lista.totalElements,
        page: lista.number,
        totalPages: lista.totalPages
    };
};

export const mapToPreClienteRequest = (
    data: FilterPrefichaFideicomisoSchema
): IPreClienteTestRequest => {
    return {
        numDoc: data.numDocumento ?? "",
        nombre: data.nombre ?? "",
        codEst: data.estado ?? "0",
        flagCliente: 1
    };
};

export interface IRolPreCliente {
    idProd: number;
    desc: string;
    nomFide: string;
    tipoCliente: string;
    tipoDocumento: string;
    idCliente: number;
    nombre: string;
    descTipoDocumento: string;
    orderValidador: string;
    nDoc: string;
}

export interface IRolPreClienteResponse {
    statusCodeValue: number;
    body: {
        lista: IRolPreCliente[];
    };
}

export interface PersonaReniecResponse {
    numero: string;
    nombreCompleto: string;
    nombres: string;
    apellidoPaterno: string;
    apellidoMaterno: string;
}