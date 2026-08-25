export interface PaymentMassProcessingRow {
	id: string;
	nro: string;
	numeroOperacion: string;
	referenciaAs400: string;
	fecha: string;
	glosa: string;
	banco: string;
	cuenta: string;
	codigoMoneda: string | null;
	monto: number;
	estado: 'Pendiente' | 'Procesado';
	seleccionable: boolean;
	puedeEliminar: boolean;
	puedeProcesar: boolean;
}