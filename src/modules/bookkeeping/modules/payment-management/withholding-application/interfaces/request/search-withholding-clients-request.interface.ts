export interface SearchWithholdingClientsRequest {
	codEmp: number;
	codigoFideicomiso?: string | null;
	nombreCliente?: string | null;
	tipoConsulta?: 'PENDIENTES' | 'APLICADAS';
	page: number;
	size: number;
}