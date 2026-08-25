import { IErrorFile, IErrorFileFormatted, ILoadedFile, ILoadedFileFormatted } from "../interfaces/interm-file.interface";

export const formatLoadedFilesAdapter = (data: ILoadedFile[]) : ILoadedFileFormatted[] => {
  return data.map(v => (
    {   
        fundCode: v.codFon,
        fundName: v.nombreFondo,
        intermCode: v.codIntermediario,
        intermName: v.nombreIntermediario,
        isin: v.isin,
        numberRecords: v.cantRegistro,
        numberErrors: v.cantError
    }
  ));
}

export const formatLoadedErrorFiles = (data: IErrorFile[]) : IErrorFileFormatted[] => {
  return data.map(v => (
    {   
        intermCode: v.codIntermediario,
        isin: v.isin,
        fundName: v.nombreFondo,
        rut: v.rut,
        participant: v.participe,
        cavali: v.cavali, 
        error: v.error
    }
  ));
}
