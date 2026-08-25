export interface Company {
    companyCode: number;
    subGroupCode: number;
    companyName: string;
    library: string;
    ruc: string;
}

export interface CompanyResponse {
    success: boolean;
    message: string;
    data: Company[];
}

export interface VinculacionItem {
    nroPatrimonio: number;
    patrimonio: string;
    ruc: string;
}

export interface CompanyOption {
    value: number;
    label: string;
    companyCode: number;
    companyName: string;
    ruc: string;
    subGroupCode: number;
}

// Interfaces para el modal de vinculación
export interface Participant {
    ccli01: number;
    ndoc01: string;
    nomCli: string;
    rol: string;
    codemp: number;
    nomemp: string;
    libreria: string;
    origen?: 'cliente' | 'interviniente'; // Campo opcional para identificar el origen
}

export interface ParticipantResponse {
    success: boolean;
    message: string;
    data: Participant[];
}

export interface VinculationData {
    patrimonyId: number;
    participants: Participant[];
}

// Interfaces para roles de la API
export interface Role {
    idrol: number;
    descripcion: string;
}

export interface RoleResponse {
    success: boolean;
    message: string;
    data: Role[];
}

// Interfaces para clientes (asset owners)
export interface AssetOwner {
    id: number;
    code: string;
    typeDocument: string;
    numberDocument: string;
    fullName: string;
    accountingAccount: string | null;
    participationPercentage: number;
    isLegalEntity: boolean;
    typeEntity: string;
    email: string | null;
    phone: string;
    address: string;
    status: boolean;
}

export interface AssetOwnerResponse {
    status: boolean;
    message: string;
    data: AssetOwner[];
}

// Interfaces para intervinientes
export interface Interviniente {
    cper01: number;
    nbr01: string;
    tdoc01: number;
    ndoc01: string;
    ureg01: string;
    freg01: string | null;
    hreg01: string | null;
    umod01: string | null;
    fmod01: string | null;
    hmod01: string | null;
    est01: string;
    odoc01: string;
    rol: string | null;
}