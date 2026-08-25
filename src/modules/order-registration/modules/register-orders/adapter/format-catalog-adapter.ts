import { createSelectAdapter } from "@global/adapters/create-select-adapter";
import { IEmisorV1 } from "../interfaces/register-orders.interface";

export const formatCatalogOrderAdapter = createSelectAdapter("descripcion", "codigo");

export const formatCatalogClientAdapter = createSelectAdapter("nombres", "codCliente");

export const formatCatalogClientByCartaAdapter = createSelectAdapter("nombre", "codigo");

export const formatCatalogIssuerAdapter = createSelectAdapter("nombre", "codigoPais");

export const formatIssuerAdapter = (asset: IEmisorV1[]) => {
	return asset.map((item) => ({
		label: item.nombre,
		value: item.nemonico,
		data: item,
	}));
};

export const formatCatalogBrokerAdapter = createSelectAdapter("descripcion", "descripcion");

// codigo = id numérico del catálogo (1-6), usado como estadoIds en POST /ordenes/ordenes/buscar.
export const formatCatalogEstadoAdapter = createSelectAdapter("descripcion", "codigo");

// codigo = id numérico del catálogo (1-4: Desestimiento/Falta dinero/Falta acciones/Falta firma),
// usado como motivoAnulacionId en PUT /ordenes/ordenes/{id}/anular.
export const formatCatalogMotivoAnulacionAdapter = createSelectAdapter("descripcion", "codigo");
