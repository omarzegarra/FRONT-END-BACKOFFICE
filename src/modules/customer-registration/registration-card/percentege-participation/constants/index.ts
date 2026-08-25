import { PooledCustomers } from "../schema/pooled-customers.schema";

export const INITIAL_CUSTOMER_PARTICIPANT: PooledCustomers = {
  customer: "",
  quantity: "",
  customerParticipants: [],
};

export const QUANTITY_OPTIONS = [
  { value: "2", label: "2" },
  { value: "3", label: "3" },
  { value: "4", label: "4" },
  { value: "5", label: "5" },
];

export const CUSTOMER_PARTICIPANT = {
  documentType: "",
  documentNumber: "",
  customer: "",
  percentage: "",
  isCompleted: false,
  index: ""
};
