export interface MassPaymentOperation {
	id: number;
	codigoEmpresa: number;
	codigoCuenta: number | null;
	codigoMoneda: string | null;
	numeroOperacion: string;
	fechaMovimiento: string | null;
	referencia: string | null;
	referenciaAbono: string | null;
	glosa: string | null;
	numeroCuenta: string | null;
	fechaRegistro: string | null;
	horaRegistro: string | null;
	codigoTipoMovimiento: number | null;
	tipoMovimiento: string | null;
	monto: number;
	codigoBanco: number | null;
	nombreBanco: string | null;
	codigoPrometeo: number | null;
	codigoVinculacion: number | null;
	flagEstadoProceso: string | null;
	estado: string | null;
	estadoDescripcion: string | null;
	esCargaMasiva: boolean;
	procesadoAs400: boolean;
	seleccionable: boolean;
	puedeEliminar: boolean;
	puedeProcesar: boolean;
}