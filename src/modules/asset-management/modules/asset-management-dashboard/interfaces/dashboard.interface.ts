export interface DashboardFilterRequest {
    codempList: number[] | null;
    tipoDocumento: string | null;
    assetTypeId: number | null;
    estado: string | null;
    buscarActivo: string | null;
    pageSize: number;
    pageNumber: number;
}

export interface IDashboardSummary {
    totalActivos: number;
    documentosEsperados: number;
    tasacionesVigentes: number;
    certificacionesVigentes: number;
    polizasVigentes: number;
}

export interface ITipoDocumentoStats {
    total: number;
    vigente: number;
    proximo: number;
    vencido: number;
    pendiente: number;
}

export interface IDashboardStats {
    global: {
        total: number;
        vigente: number;
        pctVigente: number;
        proximo: number;
        pctProximo: number;
        vencido: number;
        pctVencido: number;
        pendiente: number;
        pctPendiente: number;
    };
    tasaciones: ITipoDocumentoStats;
    certificaciones: ITipoDocumentoStats;
    polizas: ITipoDocumentoStats;
}

export interface IAssetDocument {
    assetRegId: number;
    activoNombre: string;
    descripcion: string;
    patrimoniNombre: string;
    patrimonioIniciales: string;
    libreria: string;
    codemp: number;
    tipoActivoNombre: string;
    tipoActivoCode: string;
    patrimonialAssetId: number;
    tipoDocumento: string;
    idDocumento: string;
    fechaEmision: string;
    fechaVencimiento: string;
    estadoDocumento: string;
    marketValue: number;
    auctionValue: number;
    currency: string;
    entidad: string;
}

export interface IPaginatedDocuments {
    items: IAssetDocument[];
    pagination: {
        page: number;
        size: number;
        totalPages: number;
        totalItems: number;
    };
}