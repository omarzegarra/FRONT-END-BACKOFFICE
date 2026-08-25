export interface ExportSalesRequest {
	librerias: string[],
	tipoVenta: string,
	anio: number,
	mes: number;
}

export type GenerateReportSIRERequest = Omit<ExportSalesRequest, 'tipoVenta'> 