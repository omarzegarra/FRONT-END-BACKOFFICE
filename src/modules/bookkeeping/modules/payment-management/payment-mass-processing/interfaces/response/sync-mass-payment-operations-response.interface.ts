export interface SyncMassPaymentOperationsError {
	id: number;
	message: string;
}

export interface SyncMassPaymentOperationsResponse {
	procId: string;
	totalSolicitados: number;
	totalExitosos: number;
	totalFallidos: number;
	totalOmitidos: number;
	estado: string;
	message: string;
	errors: SyncMassPaymentOperationsError[];
}