export interface CertificadoItem {
    codigoPatrimonio: string;
    codigoPatrimonioSab: string;
    rucPatrimonio: string;
    nombrePatrimonio: string;
    item: number;
    rucContribuyente: string;
    dniContribuyente: string;
    nombreContribuyente: string;
    porcentajeContribuyente: number;
    rentaNetaPatrimonio: number;
    rentaNetaContribuyente: number;
    importeRetenidoPatrimonio: number;
    fechaEjercicio: string;
    fechaEjercicio2: string;
    estado: string;
    domicilioFiscal: string;
    factorFiduciario: string;
    dniFactorFiduciario: string;
    rentaNetaContribuyentePDF: string;
    rentaNetaContribuyenteAtribuiblePDF: string;
}

export interface CertificadosFiltros {
    patrimonio?: string;
    contribuyente?: string;
    fechaInicio?: string;
    fechaFin?: string;
}

export interface CertificadosResponse {
    lista: CertificadoItem[];
}

