export const SOLICITUDES_TABLE_COLUMNS = [
  { key: "id", label: "N°", align: "center" as const, width: "60px" },
  { key: "proveedorIdDesc", label: "Proveedor", align: "left" as const },
  { key: "razonsocial", label: "Cliente a facturar", align: "left" as const },
  { key: "fecha", label: "Fecha", align: "center" as const, width: "120px" },
  { key: "usuCrea", label: "Usuario", align: "left" as const },
  { key: "estadoDesc", label: "Estado", align: "center" as const, width: "120px" },
  { key: "accion", label: "Acción", align: "center" as const, width: "80px" },
];

export const APROBACION_TABLE_COLUMNS = [
  ...SOLICITUDES_TABLE_COLUMNS,
  { key: "acciones", label: "Acciones", align: "center" as const, width: "110px" },
];

export const PAGO_MASIVO_TABLE_COLUMNS = [
  { key: "fechaEmision", label: "Fecha de emisión", align: "center" as const, width: "130px" },
  { key: "pagador", label: "Pagador", align: "left" as const },
  { key: "proveedor", label: "Proveedor - RUC", align: "left" as const },
  { key: "comprobante", label: "Comprobante", align: "left" as const, width: "120px" },
  { key: "detalle", label: "Detalle", align: "left" as const },
  { key: "importe", label: "Importe", align: "right" as const, width: "110px" },
  { key: "bancoCargo", label: "Banco cargo", align: "left" as const, width: "110px" },
  { key: "bancoProveedor", label: "Banco Proveedor", align: "left" as const, width: "150px" },
];

export const REPORTE_PAGOS_MASIVOS_TABLE_COLUMNS = [
  { key: "id", label: "#", align: "center" as const, width: "60px" },
  { key: "fechaReg", label: "F.Instr.", align: "center" as const, width: "110px" },
  { key: "descEmpresa", label: "Empresa", align: "left" as const },
  { key: "descPagador", label: "Pagador", align: "left" as const },
  { key: "descProveedor", label: "Proveedor", align: "left" as const },
  { key: "cuentaAbono", label: "Cuenta Abono", align: "left" as const, width: "130px" },
  { key: "cciAbono", label: "CCI", align: "left" as const, width: "130px" },
  { key: "importe", label: "Importe", align: "right" as const, width: "110px" },
  { key: "acciones", label: "Acciones", align: "center" as const, width: "90px" },
];

export const TIPO_SERVICIO_TABLE_COLUMNS = [
  { key: "id", label: "Nro", align: "center" as const, width: "80px" },
  { key: "nombre", label: "Nombre tipo de solicitud", align: "left" as const },
  { key: "co_cuenta_cont", label: "Cta contable", align: "left" as const },
  { key: "usuCrea", label: "Usuario", align: "left" as const },
  { key: "estado", label: "Estado", align: "center" as const, width: "100px" },
  { key: "acciones", label: "Acciones", align: "center" as const, width: "100px" },
];
