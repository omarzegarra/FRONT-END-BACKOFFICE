import { ICustomerInfo } from "../modules/consult-card/interface/customer-info.interface";

export const CUSTOMER_DETAILS: { label: string; name: keyof Omit<ICustomerInfo, "exception"> }[] =
  [
    {
      label: "Nro Doc",
      name: "documentNumber",
    },
    {
      label: "Tipo de Cliente",
      name: "customerType",
    },
    {
      label: "Tipo Persona",
      name: "customerCtaType",
    },
    {
      label: "Nombres",
      name: "fullName",
    },
    {
      label: "Fecha suscripción",
      name: "dateRegistered",
    },
    {
      label: "Email",
      name: "email",
    },
    {
      label: "Estado actual",
      name: "statusDescription",
    },
    {
      label: "Tipo de Producto",
      name: "typeProduct",
    }
  ];

export const CUSTOMER_STATUS = {
  "7": "#4CAF50",
  "1": "#28a745",
  "4": "#66BB6A",
  "6": "#17a2b8",
  "0": "#FFA500",
  "2": "#A390E4",//#A390E4
  "3": "#dc3545",
  "8": "#03A9F4",
  "5": "#6c757d",
};

export const CUSTOMER_STATUS_BG = {
  "7": "#A5D6A7", 
  "1": "#81C784", 
  "4": "#C8E6C9", 
  "6": "#FFECB3", 
  "0": "#FEFFD3", 
  "2": "#FFF9C4", 
  "3": "#F28C8C", 
  "8": "#81D4FA", 
  "5": "#E0E0E0", 
}