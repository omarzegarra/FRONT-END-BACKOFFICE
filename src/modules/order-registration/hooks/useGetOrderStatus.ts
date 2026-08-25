const ORDER_STATUS_LIST = [
	{ value: 'NEW', label: 'Ingresada' },
	{ value: 'PARTIALLY_FILLED', label: 'Parcialmente Ejecutada' },
	{ value: 'FILLED', label: 'Ejecutada' },
	{ value: 'CANCELLED', label: 'Anulada' },
	{ value: 'REJECTED', label: 'Rechazada' },
	{ value: 'EXPIRED', label: 'Expirada' },
];

export const useGetOrderStatus = () => {
	return {
		orderStatusList: ORDER_STATUS_LIST,
		isFetchingOrderStatus: false,
	};
};
