export interface DepositCurrentDetailDocument {
	codigoCliente: number | null;
	nombreCliente: string | null;
	codigoFideicomiso: number | null;
	nombreFideicomiso: string | null;
	libreria: string | null;
	tipoDocumento: string | null;
	numeroDocumento: string | null;
	referenciaDocumento: number | null;
	fechaEmision: string | null;
	fechaAplicacion: string | null;
	importeAplicadoVigente: number | null;        // en moneda de la operación
	importeDocumentoMonedaOriginal: number | null; // en moneda propia del documento
	codigoMonedaDocumento: number | null;          // 1=Soles, 2=USD
	tipoCambioUsado: number | null;                // TC de la fecha de aplicación (0 si misma moneda)
	estadoDocumento: string | null;
	origenAplicacion: string | null;               // "Directo" | "Devolucion"
}

export interface DepositCurrentDetail {
	idRegistro: number;
	fechaDeposito: string | null;
	numeroOperacion: string | null;
	codigoBanco: number | null;
	nombreBanco: string | null;
	codigoMoneda: number | null;
	moneda: string | null;
	cuenta: string | null;
	importeOperacion: number | null;
	estadoProceso: string | null;
	clientePrincipalTexto: string | null;
	totalClientesVigentes: number | null;
	importeAplicadoVigente: number | null;
	saldoDisponibleActual: number | null;
	facturasVigentes: DepositCurrentDetailDocument[];
}