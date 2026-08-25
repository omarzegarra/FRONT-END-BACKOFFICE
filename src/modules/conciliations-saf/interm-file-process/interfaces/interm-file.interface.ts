export interface ILoadedFile {
    codFon: string;
    nombreFondo: string;
    isin: string;
    codIntermediario: string;
    nombreIntermediario: string;
    cantRegistro: string;
    cantError: string;
}


export interface ILoadedFileFormatted {
    fundCode: string;
    fundName: string;
    isin: string;
    intermCode: string;
    intermName: string;
    numberRecords: string;
    numberErrors: string;
}


export interface IErrorFile {
    codIntermediario: string;
    isin: string;
    nombreFondo: string;
    rut: string;
    participe: string;
    cavali: string;
    error: string;
}

export interface IErrorFileFormatted {
    intermCode: string;
    isin: string;
    fundName: string;
    rut: string;
    participant: string;
    cavali: string;
    error: string;
}