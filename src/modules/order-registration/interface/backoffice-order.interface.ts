export interface IBackofficeOrderResponse {
  orderId: string;
  orderNumber: string;
  clientCode: string;
  operatorId: string;
  symbol: string;
  side: '1' | '2';
  quantity: number;
  cumulativeQuantity: number;
  price: number;
  averagePrice: number;
  market: 'PER' | 'USA';
  status: 'PENDING' | 'NEW' | 'PARTIALLY_FILLED' | 'FILLED' | 'CANCELLED' | 'REJECTED';
  orderType: 'LIMIT' | 'MARKET';
  modality: string;
  observation: string;
  expireDate: string;
  updatedAt: string;
  issueDate: string | null;
}

export interface IBackofficeOrderPagedResponse {
  content: IBackofficeOrderResponse[];
  totalElements: number;
  totalPages: number;
}
