export interface IBodyDownloadOrderReport {
	fechaInicio: string;
	fechaFin: string;
	tipoOperacion: 'C' | 'V' | '';
	tipoInstrumento: 'AC' | 'COUPA' | '';
	broker: 'L' | 'V' | '';
}