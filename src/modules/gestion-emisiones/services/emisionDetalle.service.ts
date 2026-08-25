import httpClient from "@global/providers/HttpProvider/http.service";

export const getEmisionDetalle = async (nemonico: string) => {
  return httpClient<any>(`st-emisiones/api/v1/emisiones/${nemonico}`, {
    method: "get",
  });
};

export const getInversionistasPorNemonico = async (nemonico: string) => {
  return httpClient<any>(
    `st-emisiones/api/v1/emisiones/${nemonico}/inversionistas`,
    {
      method: "get",
    },
  );
};

export const putEmision = async (nemonico: string, payload: any) => {
  return httpClient<any>(`st-emisiones/api/v1/emisiones/${nemonico}`, {
    method: "put",
    body: payload,
  });
};

export const putAutorizarEmision = async (nemonico: string) => {
  return httpClient<any>(
    `st-emisiones/api/v1/emisiones/autorizar/${nemonico}`,
    {
      method: "put",
    },
  );
};

export const putRechazarEmision = async (nemonico: string, motivo: string) => {
  return httpClient<any>(`st-emisiones/api/v1/emisiones/rechazar/${nemonico}`, {
    method: "put",
    body: { motivo },
  });
};

export const getSaldoPendiente = async (nemonico: string) => {
  return httpClient<any>(
    `st-emisiones/api/v1/emisiones/${nemonico}/saldo-pendiente`,
    {
      method: "get",
    },
  );
};

export const putAutorizarValoresInversionista = async (nemonico: string) => {
  return httpClient<any>(
    `st-emisiones/api/v1/emisiones/${nemonico}/autorizar-inversionistas`,
    {
      method: "put",
    },
  );
};

export const putRechazarValoresInversionista = async (
  nemonico: string,
  motivo: string,
) => {
  return httpClient<any>(
    `st-emisiones/api/v1/emisiones/${nemonico}/rechazar-inversionistas`,
    {
      method: "put",
      body: { motivo },
    },
  );
};

export const postReprogramarCronograma = async (
  nemonico: string,
  payload: {
    nuevaFechaInicio: string;
    tipoInstrumento?: string;
    sistemaAmortizacion?: string;
    periodicidadPago?: string;
    cantidadPeriodos?: number;
    periodoInicioInteres?: number;
    tasaTea?: number;
    tipoTasa?: number;
    tipoFechaPago?: string;
    diaFijo?: string;
    comisionAdministracion?: number;
    cronogramaCoril?: any[];
  },
) => {
  return httpClient<any>(
    `st-emisiones/api/v1/emisiones/${nemonico}/reprogramar`,
    {
      method: "post",
      body: payload,
    },
  );
};

export const getConfigOriginal = async (nemonico: string) => {
  return httpClient<any>(
    `st-emisiones/api/v1/emisiones/${nemonico}/config-original`,
    {
      method: "get",
    },
  );
};

export const getConfigVersion = async (nemonico: string, version: number) => {
  return httpClient<any>(
    `st-emisiones/api/v1/emisiones/${nemonico}/configuracion/${version}`,
    { method: "get" },
  );
};
