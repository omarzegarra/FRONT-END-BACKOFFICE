import { FilterRegisterOrdersSchema } from "../schema/filter-register-orders.schema";
import { ManageOrderModalSchema } from "../schema/manage-order-modal.schema";

export const DEFAULT_VALUES_FILTER_REGISTER_ORDERS: FilterRegisterOrdersSchema =
{
  customer: "",
  issueDate: "",
  expirationDate: "",
  value: "",
  broker: [],
  priceType: "",
  status: [],
};

export const TABLE_REGISTER_ORDERS_COLUMNS = [
  {
    id: "customer",
    label: "Código del cliente",
  },
  {
    id: "issueDate",
    label: "Fecha/Hora de emisión",
  },
  {
    id: "expirationDate",
    label: "Fecha/Hora de vencimiento",
  },
  {
    id: "market",
    label: "Broker",
  },
  {
    id: "operation",
    label: "Operación",
  },
  {
    id: "executedQuantity",
    label: "Cantidad ejecutada",
  },
  {
    id: "averagePrice",
    label: "Precio promedio",
  },
  {
    id: "status",
    label: "Estado",
  },
  {
    id: "actions",
    label: "Acciones",
  },
];

export const MOCK_ROWS_REGISTER_ORDERS = [
  {
    id: "1",
    customer: "27347 ASTOCONDOR JOSUE GARCIA",
    issueDate: "18/10/2024",
    expirationDate: "18/10/2024",
    negotiation: "ALICORCI",
    market: "Bursátil",
    operation: "C 4,336 FICRPS17 a $103.770",
    status: "Vigente",
    observation: "Lorem ipsum dolor sit amet consecte tur adipiscing elit.",
    orderType: "Compra",
    orderMode: "Escritas",
    emitter: "BBVA",
    quantity: "1",
    typePrice: "Fijo",
    typeValidity: "Dias",
    date: "18/10/2024",
    broker: "Viewtrade",
  },
  {
    id: "2",
    customer: "27347 ASTOCONDOR JOSUE GARCIA",
    issueDate: "18/10/2024",
    expirationDate: "18/10/2024",
    negotiation: "ALICORCI",
    market: "Bursátil",
    operation: "C 4,336 FICRPS17 a $103.770",
    status: "Vigente",
    observation: "Lorem ipsum dolor sit amet consecte tur adipiscing elit.",
    orderType: "Compra",
    orderMode: "Escritas",
    emitter: "BBVA",
    quantity: "1",
    typePrice: "Fijo",
    typeValidity: "Dias",
    date: "18/10/2024",
    broker: "Viewtrade",
  },
  {
    id: "3",
    customer: "27347 ASTOCONDOR JOSUE GARCIA",
    issueDate: "18/10/2024",
    expirationDate: "18/10/2024",
    negotiation: "ALICORCI",
    market: "Bursátil",
    operation: "C 4,336 FICRPS17 a $103.770",
    status: "Vigente",
    observation: "Lorem ipsum dolor sit amet consecte tur adipiscing elit.",
    orderType: "Compra",
    orderMode: "Escritas",
    emitter: "BBVA",
    quantity: "1",
    typePrice: "Fijo",
    typeValidity: "Dias",
    date: "18/10/2024",
    broker: "Viewtrade",
  },
  {
    id: "4",
    customer: "27347 ASTOCONDOR JOSUE GARCIA",
    issueDate: "18/10/2024",
    expirationDate: "18/10/2024",
    negotiation: "ALICORCI",
    market: "Bursátil",
    operation: "C 4,336 FICRPS17 a $103.770",
    status: "Vigente",
    observation: "Lorem ipsum dolor sit amet consecte tur adipiscing elit.",
    orderType: "Compra",
    orderMode: "Escritas",
    emitter: "BBVA",
    quantity: "1",
    typePrice: "Fijo",
    typeValidity: "Dias",
    date: "18/10/2024",
    broker: "Viewtrade",
  },
  {
    id: "5",
    customer: "27347 ASTOCONDOR JOSUE GARCIA",
    issueDate: "18/10/2024",
    expirationDate: "18/10/2024",
    negotiation: "ALICORCI",
    market: "Bursátil",
    operation: "C 4,336 FICRPS17 a $103.770",
    status: "Vigente",
    observation: "Lorem ipsum dolor sit amet consecte tur adipiscing elit.",
    orderType: "Compra",
    orderMode: "Escritas",
    emitter: "BBVA",
    quantity: "1",
    typePrice: "Fijo",
    typeValidity: "Dias",
    date: "18/10/2024",
    broker: "Viewtrade",
  },
];

// orderMode con default (confirmado con el PO, 2026-07-24): "Nueva orden" abre con
// Modalidad="Escritas" ya seleccionada, en vez de vacía.
//
// typeValidity/date/quantityDays (reunión PO, 2026-08-14 — reemplaza el default anterior de
// "Fecha exacta" del rediseño de vigencia 2026-07-22): "Nueva orden" abre con "Solo hoy" ya
// seleccionada, sin Fecha/Días (mismo criterio que ya usaba "Sin plazo" antes del rediseño) —
// Fecha/Días quedan vacíos y deshabilitados igual que cuando el usuario elige "Solo hoy" a mano
// (ver useModalManageOrder.ts).
export const DEFAULT_VALUES_MANAGE_ORDER: ManageOrderModalSchema = {
  orderType: "",
  customer: "",
  orderMode: "Escritas",
  emitter: "",
  quantity: "",
  typePrice: "",
  fixedPrice: "",
  typeValidity: "3",
  date: "",
  quantityDays: "",
  market: "",
  broker: "",
  observation: "",
  orderNumber: "",
};
