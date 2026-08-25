export const ASSET_MANAGEMENT_DATA = [
	{
		productCode: '1782',
		subCode: '1782.1',
		assetCode: 'O1',
		assetName: 'Terreno',
		address: 'Av. Javier Prado Este 248',
		ownerDocument: '20516390060',
		ownershipPercentage: '100%',
		accountingAccount: '3311010000',
		currency: 'PEN',
		marketValue: '8,726.100.S8',
		transactionCode: '50005841',
		status: 'Activo'
	},
	{
		productCode: '1782',
		subCode: '1782.1',
		assetCode: 'O2',
		assetName: 'Edificación',
		address: 'Av. Javier Prado Este 248 ópto 123',
		ownerDocument: '20516390060',
		ownershipPercentage: '100%',
		accountingAccount: '3312010000',
		currency: 'PEN',
		marketValue: '8,726.100.S8',
		transactionCode: '50005841',
		status: 'Operativo'
	},
	{
		productCode: '1782',
		subCode: '1782.1',
		assetCode: 'O3',
		assetName: 'Vehículo',
		address: '-',
		ownerDocument: '20516390060',
		ownershipPercentage: '100%',
		accountingAccount: '3314010000',
		currency: 'USD',
		marketValue: '8,726.100.S8',
		transactionCode: '50005841',
		status: 'Liquidado'
	},
	{
		productCode: '1782',
		subCode: '1782.1',
		assetCode: 'O4',
		assetName: 'Carta Fianza',
		address: '-',
		ownerDocument: '20516390060',
		ownershipPercentage: '100%',
		accountingAccount: '3311010000',
		currency: 'USD',
		marketValue: '8,726.100.S8',
		transactionCode: '50005841',
		status: 'Operativo'
	},
	{
		productCode: '1782',
		subCode: '1782.1',
		assetCode: 'O5',
		assetName: 'Activos fijos',
		address: 'Av. Javier Prado Este 248 ópto 123',
		ownerDocument: '20516390060',
		ownershipPercentage: '100%',
		accountingAccount: '30122010000',
		currency: 'PEN',
		marketValue: '8,726.100.S8',
		transactionCode: '50005841',
		status: 'Liquidado'
	},
	{
		productCode: '1782',
		subCode: '1782.1',
		assetCode: 'O6',
		assetName: 'Maquinaria',
		address: '-',
		ownerDocument: '20516390060',
		ownershipPercentage: '100%',
		accountingAccount: '33131010000',
		currency: 'PEN',
		marketValue: '8,726.100.S8',
		transactionCode: '50005841',
		status: 'Activo'
	}
];

export const MOCK_ASSET_DATA = {
	productCode: '1782',
	subCode: '1782.1',
	assetCode: 'O1',
	assetName: 'Terreno',
	address: 'Av. Javier Prado Este 248',
	ownerDocument: '20516390060',
	ownershipPercentage: '100%',
	accountingAccount: '323311101000',
	currency: 'PEN',
	marketValue: '8,726,100.58',
	transactionCode: '50005841'
};

export const statusOptions = [
	{
		label: 'Registrado',
		value: 'REGISTRADO',
	},
	{
		label: 'Activo',
		value: 'ACTIVO',
	},
	{
		label: 'Operativo',
		value: 'OPERATIVO',
	},
	{
		label: 'Liquidado',
		value: 'LIQUIDADO',
	},
	{ 
		label: "Restitución", 
		value: "RESTITUCION" 
	},
  	{ label: "Reversión", 
		value: "REVERSION" },
];