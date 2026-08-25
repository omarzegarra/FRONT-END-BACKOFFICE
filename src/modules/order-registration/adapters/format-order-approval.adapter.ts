import { IOrderApproval, IOrderApprovalFormat } from "../interface/approval.interface";
import { IBaseBodyTableApproval } from "../modules/table-approval/interface/table-approval.interface";

export function formatOrderApprovalAdapter(data: IOrderApproval[]): IOrderApprovalFormat[] {
	return data.map((order: IOrderApproval) => ({
		type: order.tipo,
		orderNumber: order.numOrden,
		orderType: order.tipoOrden,
		securityCode: order.codValor,
		clientCode: order.codCliente,
		clientName: order.nomCliente,
		bursary: order.bursatil,
		transactionCurrency: order.monedaOperacion,
		quantityTitles: order.cantidadTitulos,
		market: order.mercado,
		unitPrice: order.precioUni,
		entryDate: order.fechaIngreso,
		entryTime: order.hora,
		time: order.hora,
		expirationDate: order.fechaVcto,
		// El SP no expone una hora de vencimiento propia (mismo hueco ya documentado en otros
		// puntos de order-registration, ej. ModalDetailOrder.tsx) — se deja vacío en vez de
		// reusar `hora` (que es la de emisión, no correspondería a vencimiento).
		expirationTime: '',
		marketType: order.tipoMerca,
		status: order.estado,
		csec11: order.csec11,
		flagh: order.flagh,
		orderEntryOfficer: order.funcionarioIngresoOrden,
		ctia11: order.ctia11,
		orderStatus: order.estadoOrden,
		tord11: order.tord11,
		flagr11: order.flagr11,
		crep11: order.crep11,
		cmanc11: order.cmanc11,
		mord11: order.mord11,
		tip11: order.tip11,
		idStatus: order.idEstado,
		observation: order.observacion,
		reason: order.motivo,
		user: order.usuario,
		reasonDescription: order.motivoDesc,
		operation: order.operacion,
		// IOrderApproval (aprobación mesa/gerencia) no trae estos datos — solo existen en
		// IOrdenResumenV1 (bandeja de Registrar Órdenes, ver format-order-list-v1.ts). Esta tabla no
		// muestra estas columnas; se completa solo para satisfacer el tipo compartido.
		executedQuantity: '0',
		averagePrice: '0.00',
	}));
}

interface PropsApproval extends IOrderApprovalFormat {
	action: string;
}

export function formatToOrderApprovalPayload(data: PropsApproval): IBaseBodyTableApproval {
	return {
		ordenes: [
			{
				usuario: data.user,
				nroOrden: data.orderNumber,
				idTipoOrden: data.orderType.charAt(0),
				codCli: data.clientCode,
				accion: data.action,
				nroOrdenGen: data.csec11,
			}
		]
	};
}


export function formatArrayToOrderApprovalPayload(data: IOrderApprovalFormat[], action: string, user?: string): IBaseBodyTableApproval {
	return {
		ordenes: data.map((order: IOrderApprovalFormat) => ({
			usuario: user,
			nroOrden: order.orderNumber,
			idTipoOrden: order.orderType.charAt(0),
			codCli: order.clientCode,
			accion: action,
			nroOrdenGen: order.csec11
		}))
	};
}