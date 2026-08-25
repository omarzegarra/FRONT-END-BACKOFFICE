import { BaseResponse } from "@global/global.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import { IAsientosContablesResponse } from "../interface/accounting-entries.interface";

export const getAsientosContablesList = (
  params: { page: number; size: number; companyCode: number },
  periodStart: string,
  periodEnd: string
): Promise<BaseResponse<IAsientosContablesResponse>> => {
  const { page, size, companyCode } = params;
  return httpClient(`/account-closure/list-asientoscontables?companyCode=${companyCode}&periodStart=${encodeURIComponent(periodStart)}&periodEnd=${encodeURIComponent(periodEnd)}&page=${page}&size=${size}`,
    { method: "get" }
  );
};

export const getAsientosContablesExportUrl = async (
  params: { companyCode: number },
  periodStart: string,
  periodEnd: string
): Promise<any> => {
    const { companyCode } = params;
    const response = await httpClient(`/account-closure/asientos/export?companyCode=${companyCode}&periodStart=${encodeURIComponent(periodStart)}&periodEnd=${encodeURIComponent(periodEnd)}`,
        { method: "get", config: { responseType: "arraybuffer", }, }
    );

    const blob = new Blob([response as any], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    const link = document.createElement("a");
    const href = window.URL.createObjectURL(blob);
    link.href = href;
    link.setAttribute("download", `asientos_contable_${companyCode}.xlsx`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(href);
};

export const getBalanceComprobacionExportUrl = async (
  params: { companyCode: number },
  periodo: string
): Promise<any> => {
    const { companyCode } = params;
    const response = await httpClient(`/account-closure/report/balance-comprobacion-consolidado/excel?companyCode=${companyCode}&periodo=${encodeURIComponent(periodo)}`,
        { method: "get", config: { responseType: "arraybuffer", }, }
    );

    const blob = new Blob([response as any], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    const link = document.createElement("a");
    const href = window.URL.createObjectURL(blob);
    link.href = href;
    link.setAttribute("download", `BALANCE_COMPROBACION_CONSOLIDADO_${companyCode}.xlsx`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(href);
};

/// OK
export const getReporteBalanceEEFFExportUrl = async ( 
  params: { companyCode: number, periodo: string },
): Promise<any> => {
    const { companyCode, periodo } = params;
    const response = await httpClient(`/account-closure/report/ajuste-tipo-cambio/excel?companyCode=${companyCode}&periodo=${encodeURIComponent(periodo)}`,
        { method: "get", config: { responseType: "arraybuffer", }, }
    );

    const blob = new Blob([response as any], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    const link = document.createElement("a");
    const href = window.URL.createObjectURL(blob);
    link.href = href;
    link.setAttribute("download", `BALANCE_A_10_DIG_${companyCode}.xlsx`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(href);
};

export const getIngresosGastosExportUrl = async (
  params: { companyCode: number },
  periodoInit: string,
  periodoEnd: string
): Promise<any> => {
    const { companyCode } = params;
    const response = await httpClient(`/account-closure/report/ajuste-cuentas-inputables/excel?companyCode=${companyCode}&periodStart=${encodeURIComponent(periodoInit)}&periodEnd=${encodeURIComponent(periodoEnd)}`,
        { method: "get", config: { responseType: "arraybuffer", }, }
    );

    const blob = new Blob([response as any], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    const link = document.createElement("a");
    const href = window.URL.createObjectURL(blob);
    link.href = href;
    link.setAttribute("download", `INGRESOS_GASTOS_VALORES_HISTORICOS_${companyCode}.xlsx`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(href);
};

export const getReportAjusteTipoCambioExportUrl = async (
  params: { diffAdjustId: number }
): Promise<any> => {
  const { diffAdjustId } = params;
  const response = await httpClient(`/account-closure/exhange-difference-adjustment/resultado-ajuste-tipo-cambio/excel?diffAdjustId=${diffAdjustId}`,
    { method: "get", config: { responseType: "arraybuffer", }, }
  );

  const blob = new Blob([ response as any ], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  const link = document.createElement("a");
  const href = window.URL.createObjectURL(blob);
  link.href = href;
  link.setAttribute("download", `REPORTE_AJUSTE_TIPO_CAMBIO_${diffAdjustId}`);
  document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(href);

}

export const getReportAjusteCargasInputablesExportUrl = async (
  params: { chargeAdjustId: number }
): Promise<any> => {

  const { chargeAdjustId } = params;
  const response = await httpClient(`/account-closure/charge-allocation/resultado-ajuste-cargas-inputables/excel?chargeAdjustId=${chargeAdjustId}`,
    { method: "get", config: { responseType: "arraybuffer", }, }
  );

  const blob = new Blob([ response as any ], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  const link = document.createElement("a");
  const href = window.URL.createObjectURL(blob);
  link.href = href;
  link.setAttribute("download", `REPORTE_AJUSTE_CARGAS_INPUTABLES_${chargeAdjustId}`);
  document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(href);

}

////////////// REPORTES POST CIERRE CONTABLE ///////////////////
export const getReportLibroDiarioExportUrl = async (
  params: {
    cia: string;
    ano: number;
    mes: number;
    diaDesde: number;
    diaHasta: number;
  }
): Promise<void> => {

  const { cia, ano, mes, diaDesde, diaHasta } = params;

  const url = `/account-closure/report/libro-diario?cia=${cia}&ano=${ano}&mes=${mes}&diaDesde=${diaDesde}&diaHasta=${diaHasta}`;

  const response = await httpClient(url, {
    method: "get",
    config: { responseType: "arraybuffer" },
  });

  const blob = new Blob([response as any], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  const link = document.createElement("a");
  const href = window.URL.createObjectURL(blob);

  link.href = href;
  link.setAttribute(
    "download",
    `LIBRO_DIARIO_${cia}.xlsx`
  );

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.URL.revokeObjectURL(href);
};

export const getReportLibroDiarioNumeroDocumentoExportUrl = async (
  params: {
    companyCode: number;
    periodo: string;   // formato: "01/01/2025"
  }
): Promise<void> => {

  const { companyCode, periodo } = params;

  const url = `/account-closure/report/libro-diario-numero-documento/excel?companyCode=${companyCode}&periodo=${periodo}`;

  const response = await httpClient(url, {
    method: "get",
    config: { responseType: "arraybuffer" },
  });

  const blob = new Blob([response as any], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  const link = document.createElement("a");
  const href = window.URL.createObjectURL(blob);

  link.href = href;
  link.setAttribute(
    "download",
    `LIBRO_DIARIO_${companyCode}_${periodo}.xlsx`
  );

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.URL.revokeObjectURL(href);
};

export const getReportLibroDiarioPdfUrl = async (
  params: {
    companyCode: number;
    periodo: string;   // formato: "dd/MM/yyyy"
  }
): Promise<void> => {

  const { companyCode, periodo } = params;

  const url = `/account-closure/report/libro-diario-numero-documento/pdf?companyCode=${companyCode}&periodo=${periodo}`;

  const response = await httpClient(url, {
    method: "get",
    config: { responseType: "arraybuffer" },
  });

  const blob = new Blob([response as any], {
    type: "application/pdf",
  });

  const link = document.createElement("a");
  const href = window.URL.createObjectURL(blob);

  link.href = href;
  link.setAttribute(
    "download",
    `LIBRO_DIARIO_${companyCode}_${periodo}.pdf`
  );

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.URL.revokeObjectURL(href);
};

/// OK
export const getReportLibroCajaBancosExportUrl = async (
  params: {
    companyCode: number;
    periodo: string;   // formato dd/MM/yyyy
  }
): Promise<void> => {

  const { companyCode, periodo } = params;

  const url = `/account-closure/report/libro-caja-bancos/excel?companyCode=${companyCode}&periodo=${periodo}`;

  const response = await httpClient(url, {
    method: "get",
    config: { responseType: "arraybuffer" },
  });

  const blob = new Blob([response as any], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  const link = document.createElement("a");
  const href = window.URL.createObjectURL(blob);

  link.href = href;
  link.setAttribute(
    "download",
    `LIBRO_CAJA_Y_BANCO_${companyCode}_${periodo}.xlsx`
  );

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.URL.revokeObjectURL(href);
};

/// OK
export const getReportLibroMayorMonedaNacionalExportUrl = async (
  params: {
    companyCode: number;
    periodo: string;   // formato dd/MM/yyyy
  }
): Promise<void> => {

  const { companyCode, periodo } = params;

  const url = `/account-closure/report/indice-libro-mayor-moneda-nacional/excel?companyCode=${companyCode}&periodo=${periodo}`;

  const response = await httpClient(url, {
    method: "get",
    config: { responseType: "arraybuffer" },
  });

  const blob = new Blob([response as any], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  const link = document.createElement("a");
  const href = window.URL.createObjectURL(blob);

  link.href = href;
  link.setAttribute(
    "download",
    `INDICE_LIBRO_MAYOR_${companyCode}_${periodo}.xlsx`
  );

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.URL.revokeObjectURL(href);
};

export const getReportBalanceComprobacionConsolidadoExportUrl = async (
  params: {
    companyCode: number;
    periodo: string;   // formato MM/yyyy → Ej: "01/2025"
  }
): Promise<void> => {

  const { companyCode, periodo } = params;

  const url = `/account-closure/report/balance-comprobacion-consolidado/excel?companyCode=${companyCode}&periodo=${periodo}`;

  const response = await httpClient(url, {
    method: "get",
    config: { responseType: "arraybuffer" },
  });

  const blob = new Blob([response as any], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  const link = document.createElement("a");
  const href = window.URL.createObjectURL(blob);

  link.href = href;
  link.setAttribute(
    "download",
    `BALANCE_COMPROBACION_10_DIG_${companyCode}_${periodo}.xlsx`
  );

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.URL.revokeObjectURL(href);
};


export const getReportComprobacionConsolidadaExportUrl = async (
  params: { chargeAdjustId: number }
): Promise<any> => {

  const { chargeAdjustId } = params;
  const response = await httpClient(`/account-closure/charge-allocation/resultado-ajuste-cargas-inputables/excel?chargeAdjustId=${chargeAdjustId}`,
    { method: "get", config: { responseType: "arraybuffer", }, }
  );

  const blob = new Blob([ response as any ], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  const link = document.createElement("a");
  const href = window.URL.createObjectURL(blob);
  link.href = href;
  link.setAttribute("download", `REPORTE_AJUSTE_CARGAS_INPUTABLES_${chargeAdjustId}`);
  document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(href);

}

export const getReportBalanceComprobacion2DigitosExportUrl = async (
  params: {
    companyCode: number;
    periodo: string; // formato dd/MM/yyyy
  }
): Promise<void> => {

  const { companyCode, periodo } = params;

  const url = `/account-closure/report/balance-comprobacion-2-digitos/excel?companyCode=${companyCode}&periodo=${periodo}`;

  const response = await httpClient(url, {
    method: "get",
    config: { responseType: "arraybuffer" },
  });

  const blob = new Blob([response as any], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  const link = document.createElement("a");
  const href = window.URL.createObjectURL(blob);

  link.href = href;
  link.setAttribute(
    "download",
    `BALANCE_COMPROBACION_2_DIG_${companyCode}_${periodo}.xlsx`
  );

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.URL.revokeObjectURL(href);
};


export const getReportSaldoCuentaDolares2DigitosExportUrl = async (
  params: {
    companyCode: number;
    periodo: string;   // formato dd/MM/yyyy
  }
): Promise<void> => {

  const { companyCode, periodo } = params;

  const url = `/account-closure/report/saldos-cuentas-dolares-2-digitos/excel?companyCode=${companyCode}&periodo=${periodo}`;

  const response = await httpClient(url, {
    method: "get",
    config: { responseType: "arraybuffer" },
  });

  const blob = new Blob([response as any], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  const link = document.createElement("a");
  const href = window.URL.createObjectURL(blob);

  link.href = href;
  link.setAttribute(
    "download",
    `SALDO_CTAS_2_DIG_${companyCode}_${periodo}.xlsx`
  );

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.URL.revokeObjectURL(href);
};

export const getReportSaldoCuentasDolares10DigitosExportUrl = async (
  params: {
    companyCode: number;
    periodo: string;  // formato dd/MM/yyyy
  }
): Promise<void> => {

  const { companyCode, periodo } = params;

  const url = `/account-closure/report/saldos-cuentas-dolares-10-digitos/excel?companyCode=${companyCode}&periodo=${periodo}`;

  const response = await httpClient(url, {
    method: "get",
    config: { responseType: "arraybuffer" },
  });

  const blob = new Blob([response as any], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  const link = document.createElement("a");
  const href = window.URL.createObjectURL(blob);

  link.href = href;
  link.setAttribute(
    "download",
    `SALDO_CTAS_10_DIG_${companyCode}_${periodo}.xlsx`
  );

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.URL.revokeObjectURL(href);
};


export const getReportLibroMayorCuentaMonedaNacionalExportUrl = async (
  params: {
    companyCode: number;
    periodo: string;  // formato dd/MM/yyyy
  }
): Promise<void> => {

  const { companyCode, periodo } = params;

  const url = `/account-closure/report/libro-mayor-cuentas-monedas-nacional/excel?companyCode=${companyCode}&periodo=${periodo}`;

  const response = await httpClient(url, {
    method: "get",
    config: { responseType: "arraybuffer" },
  });

  const blob = new Blob([response as any], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  const link = document.createElement("a");
  const href = window.URL.createObjectURL(blob);

  link.href = href;
  link.setAttribute(
    "download",
    `LIBRO_MAYOR_${companyCode}_${periodo}.xlsx`
  );

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.URL.revokeObjectURL(href);
};

export const getReportCierreContableExportUrl = async (
  params: {
    companyCode: number;
    periodo: string;  // formato dd/MM/yyyy
  }
): Promise<void> => {

  const { companyCode, periodo } = params;
  const url = `/account-closure/report/reportes-contables/zip?companyCode=${companyCode}&periodo=${periodo}`;

  const response = await httpClient(url, {
    method: "get",
    config: { responseType: "arraybuffer" },
  });

  const blob = new Blob([response as any], {
    type: "application/zip",
  });

  const link = document.createElement("a");
  const href = window.URL.createObjectURL(blob);

  link.href = href;
  link.download = `REPORTES_CONTABLES_${companyCode}_${periodo.replaceAll("/", "_")}.zip`;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.URL.revokeObjectURL(href);
};

export const getBalanceReportCierreContableExportUrl = async (
  params: {
    companyCode: number;
    periodo: string;  // formato dd/MM/yyyy
  }
): Promise<void> => {

  const { companyCode, periodo } = params;
  const url = `/account-closure/report/balance-reportes-contables/zip?companyCode=${companyCode}&periodo=${periodo}`;

  const response = await httpClient(url, {
    method: "get",
    config: { responseType: "arraybuffer" },
  });

  const blob = new Blob([response as any], {
    type: "application/zip",
  });

  const link = document.createElement("a");
  const href = window.URL.createObjectURL(blob);

  link.href = href;
  link.download = `BALANCE_REPORTES_CONTABLES_${companyCode}_${periodo.replaceAll("/", "_")}.zip`;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.URL.revokeObjectURL(href);
};


