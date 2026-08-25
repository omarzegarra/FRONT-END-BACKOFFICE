export const ASSET_MANAGEMENT_COLUMNS = [
	{
		key: 'productCode', label: 'Código del patrimonio'
	},
	{ 
		key: 'subCode', label: 'Sub - código del patrimonio' 
	},
	{
		key: 'assetCode', label: 'Código del bien'
	},
	{ 
		key: 'assetName', label: 'Detalle del bien' 
	},
	{
		key: 'ownerDocument', label: 'Fecha de ingreso del bien'
	},
	{ 
		key: 'valuationAmount', label: 'Valor del bien' 
	},
	{ 
		key: 'status', label: 'Estado' 
	},
	{ 
		key: 'statusTasacion', label: 'Estado Tasación' 
	},
	{ 
		key: 'statusPolizaSeguro', label: 'Estado Póliza de Seguro' 
	},
	{ 
		key: 'revaluation', label: 'Revaluación' 
	},
	{ 
		key: 'regularizar', label: 'Regularizar' 
	},
	{ 
		key: 'actions', label: 'Acciones' 
	}
];

export const ASSET_DETAILS_COLUMNS = [
	{ key: 'patrimonyCode', label: 'Código del producto' },
	{ key: 'patrimonySubCode', label: 'Sub - código' },
	{ key: 'productCode', label: 'Código de bien' },
	{ key: 'productName', label: 'Nombre del bien' },
	{ key: 'address', label: 'Dirección' },
	{ key: 'currencyIso', label: 'Moneda' },
	// { key: 'valuationAmount', label: 'Valor comercial' },
	{ key: 'netValue', label: 'Valor comercial' },
	{ key: 'productTransactionCode', label: 'Código de transacción' },

	{ key: 'detalle', label: 'Detalle' },
	{ key: 'descripcion', label: 'Descripción' },
	{ key: 'ubigeo', label: 'Ubigeo' },
	{ key: 'placa', label: 'Placa' }
];
