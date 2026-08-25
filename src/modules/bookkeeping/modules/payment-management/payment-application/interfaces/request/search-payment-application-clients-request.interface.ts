export interface SearchPaymentApplicationClientsRequest {
	codEmp: number;
	codigoFideicomiso?: string | null;
	nombreCliente?: string | null;
	codigoMoneda?: number | null;
	page: number;
	size: number;
}