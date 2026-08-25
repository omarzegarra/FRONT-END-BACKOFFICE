export interface IBodyCustodyRequest {
	codEmpresa?: number;
	codCliente?: number;
	fechaInicio?: string;
	fechaFin?: string;
	codObligado?: number;
	isin?: string;
	numCarta?: string;
	numValor?: string;

	seriFactura?: string;
	reprogramacion?: string;
	fechaVencimiento?: string;
	fechaEmision?: string
	nemonicoVa?: string
}