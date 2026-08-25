export interface IResultConciliation {
    codIntermediario: string;
    nombreIntermediario: string;
    codRut: string;
    V13NOMINT: string;
    codFondo: string;
    nombreFondo: string;
    codParticipe: string;
    participe: string;
    cantCuotasCavali: string;
    cantCuotasCompra: string;
    cantCuotasVenta: string;
    cantCuotasSaf: string;
    diferenciaCuota: string;
}

export interface IResultConciliationFormatted {
    intermCode: string;
    intermName: string;
    codRut: string;
    V13NOMINT: string;
    fundCode: string;
    fundName: string;
    participantCode: string;
    participant: string;
    quotasCavali: string;
    quotasPurchased: string;
    quotasSold: string;
    quotasSaf: string;
    stockDiff: string;
}

export interface ISummaryConciliation {
    codSaf: string;
    nombreFondo: string;
    isin: string;
    cantCuotasSaf: string;
    cantCuotasCavali: string;
    diferenciaCuota: string;
    existDiferenciaCuota: string;
}

export interface ISummaryConciliationFormatted {
    codSaf: string;
    fundName: string;
    isin: string;
    quotasSaf: string;
    quotasCavali: string;
    stockDiff: string;
    existDiffQuota: boolean;
}