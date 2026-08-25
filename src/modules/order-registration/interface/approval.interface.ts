export type ModalApprovalType = "approve" | "reject";


export interface IOrderApprovalFilter {
	codCliente: string;
	codSecuencial: string;
	idEstado: string | null;
	tipoAprobacion: string | null;
	params: Record<string, number>;
	usuario: string
}

export interface IOrderApproval {
	tipo: string;
	numOrden: string;
	tipoOrden: string;
	codValor: string;
	codCliente: string;
	nomCliente: string;
	bursatil: string;
	monedaOperacion: string;
	cantidadTitulos: string;
	mercado: string;
	precioUni: string;
	fechaIngreso: string;
	hora: string;
	fechaVcto: string;
	tipoMerca: string;
	estado: string;
	csec11: string;
	flagh: string;
	funcionarioIngresoOrden: string;
	ctia11: string;
	estadoOrden: string;
	tord11: string;
	flagr11: string;
	crep11: string;
	cmanc11: string;
	mord11: string;
	tip11: string;
	idEstado: string;
	observacion: string;
	motivo: string;
	motivoDesc: string;
	usuario: string;
	operacion: string;
	moneda: string;
}

export interface IOrderApprovalResponse {
	content: IOrderApproval[];
	totalPages: number,
	totalElements: number,
}

export interface IOrderApprovalFormat {
	type: string;
	orderNumber: string;
	orderType: string;
	securityCode: string;
	clientCode: string;
	clientName: string;
	bursary: string;
	transactionCurrency: string;
	quantityTitles: string;
	market: string;
	unitPrice: string;
	entryDate: string;
	entryTime: string;
	time: string;
	expirationDate: string;
	expirationTime: string;
	marketType: string;
	status: string;
	csec11: string;
	flagh: string;
	orderEntryOfficer: string;
	ctia11: string;
	orderStatus: string;
	tord11: string;
	flagr11: string;
	crep11: string;
	cmanc11: string;
	mord11: string;
	tip11: string;
	idStatus: string;
	observation: string;
	reason: string;
	reasonDescription: string;
	user: string
	operation: string
	// Columnas agregadas 2026-08-19 (Jira PYMS-1715 §3.2, ya documentadas ahí desde el principio,
	// nunca implementadas en la grilla — el dato ya venía en IOrdenResumenV1.cantidadEjecutada/
	// precioPromedio, solo faltaba mapearlo y mostrarlo).
	executedQuantity: string;
	averagePrice: string;
	// Fila optimista creada en el cliente al confirmar una orden nueva (antes de que la API/SSE
	// confirmen el resultado real) — ver useModalManageOrder.ts + useGetListOrdersTotal.ts. Nunca
	// viene del backend; se usa solo para deshabilitar Ver/Editar/Anular mientras no hay `csec11`
	// real todavía.
	isOptimistic?: boolean;
}
