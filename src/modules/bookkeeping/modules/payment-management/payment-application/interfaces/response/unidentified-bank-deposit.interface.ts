export interface UnidentifiedBankDeposit {
	idRegistro: number;
	fechaDeposito: string;
	numeroOperacion: string;
	codigoBanco: number;
	nombreBanco: string;
	codigoMoneda: number;
	moneda: string;
	cuenta: string;
	importeDepositado: number;
	idVueltoActivo?: number | null;
	saldoDisponibleOperacion?: number | null;
	codigoCliente: number | null;
	secuencia: number;
	clientePrincipalTexto: string | null;
	totalClientesAsignados: number | null;
	estadoProceso: string | null;
}