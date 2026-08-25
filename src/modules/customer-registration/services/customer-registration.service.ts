import { BaseResponse } from "@global/global.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import {
  ICatalogProfileResponse,
  ICatalogResponse,
  IFoundAccountBankResponse,
  IGetInvestorProfileQuestionsResponse,
} from "../interface/response-customer-registration";
import {
  ICustomerCompanies,
  ICustomerCompaniesResponse,
} from "../interface/customer-companies.interface";
import { IDocumentCE } from "@global/interface/document-ce.interface";
import { IGetDataSunatByRucResponse } from "../interface/data-sunat-by-ruc.interface";
import { IListDocumentsRequirements } from "../interface/list-documents-requirements.interface";
import { IListAuthorizedResponse } from "../interface/response/list-authorized-response.interface";
import { IShowFileDocumentRequest } from "../interface/request/show-file-document.interface";
import {
  IGetLogsListRequest,
  IListLogsResponse,
} from "../interface/get-logs-list.interface";
import { IVerifyUpdateFile } from "../interface/verify-update-file.interface";
import { IGenerateLinkExtranetRequest } from "../interface/request/generate-link-extranet.interface";
import { IGetTypeRixProfilePJResponse } from "../interface/response/get-type-rix-profile-pj.interface";

export const getCustomerCompanies = (
  userCode: string,
  moduleCode: string,
  optionCode: string
): Promise<BaseResponse<ICustomerCompaniesResponse[]>> => {
  const body = {
    codUsuario: +userCode,
    codModulo: +moduleCode,
    codOpcion: +optionCode,
  };

  return httpClient("cliente/listar-empresas", {
    method: "post",
    body,
  });
};


export const getCustomerCompaniesRegister = (
  userCode: string,
  moduleCode: string,
  optionCode: string,
  codeClient : string,
  typeAccount : string
): Promise<BaseResponse<ICustomerCompaniesResponse[]>> => {
  const body = {
    codUsuario: +userCode,
    codModulo: +moduleCode,
    codOpcion: +optionCode,
    codigoCliente : codeClient,
    tipoCuentaPN : typeAccount
  };

  return httpClient("general-extras/listar-empresas", {
    method: "post",
    body,
  });
};

export const getCustomerRegisterType = (): Promise<ICatalogResponse> => {
  return httpClient("catalogo/listar-tipo-cliente-registro", {
    method: "get",
  });
};

export const getCountries = (): Promise<ICatalogResponse> => {
  return httpClient("catalogo/listar-paises", {
    method: "get",
  });
};

export const getDepartments = (): Promise<ICatalogResponse> => {
  return httpClient("catalogo/listar-departamentos", {
    method: "get",
  });
};

export const getProvinces = (
  departmentId: string
): Promise<ICatalogResponse> => {
  return httpClient(`catalogo/listar-provincias/${departmentId}`, {
    method: "get",
  });
};

export const getDistricts = (provinceId: string): Promise<ICatalogResponse> => {
  return httpClient(`catalogo/listar-distritos/${provinceId}`, {
    method: "get",
  });
};

export const getGenres = (): Promise<ICatalogResponse> => {
  return httpClient("catalogo/listar-genero", {
    method: "get",
  });
};

export const getStatusCivil = (): Promise<ICatalogResponse> => {
  return httpClient("catalogo/listar-estado-civil", {
    method: "get",
  });
};

export const getBeneficiaryType = (): Promise<ICatalogResponse> => {
  return httpClient("catalogo/listar-tipo-beneficiario", {
    method: "get",
  });
};

export const getExceptionTypes = (): Promise<ICatalogResponse> => {
  return httpClient("catalogo/listar-tipo-excepcion", {
    method: "get",
  });
};

export const getFinanciaryEntity = (): Promise<ICatalogResponse> => {
  return httpClient("catalogo/listar-bancos", {
    method: "get",
  });
};

export const getCurrency = (): Promise<ICatalogResponse> => {
  return httpClient("catalogo/listar-monedas", {
    method: "get",
  });
};

export const getTypeAccount = (): Promise<ICatalogResponse> => {
  return httpClient("catalogo/listar-tipo-cuenta", {
    method: "get",
  });
};
export const getDocumentTypes = (): Promise<ICatalogResponse> => {
  return httpClient("catalogo/listar-tipo-documento", {
    method: "get",
  });
};
export const getDocumentCE = (
  id: string,
  date: string
): Promise<BaseResponse<IDocumentCE>> => {
  const body = {
    id,
    fecha_nacimiento: date,
    debug: 1,
  };

  return httpClient("api/floid/buscar", {
    method: "post",
    body,
  });
};

export const getDataSunatByRUC = (
  ruc: string
): Promise<BaseResponse<IGetDataSunatByRucResponse>> => {
  const body = {
    ruc,
  };

  return httpClient("api/sunat/buscar", {
    method: "post",
    body,
  });
};

export const getAverageAnnualIncome = (): Promise<ICatalogResponse> => {
  return httpClient("cliente/listar-ing-prom-anual", {
    method: "get",
  });
};

export const getEmploymentStatus = (): Promise<ICatalogResponse> => {
  return httpClient("catalogo/listar-situacion-laboral", {
    method: "get",
  });
};

export const getProfessions = (): Promise<ICatalogResponse> => {
  return httpClient("catalogo/listar-profesiones", {
    method: "get",
  });
};

export const getOccupations = (): Promise<ICatalogResponse> => {
  return httpClient("catalogo/listar-ocupaciones", {
    method: "get",
  });
};

export const getEconomicActivity = (): Promise<ICatalogResponse> => {
  return httpClient("catalogo/listar-actividad-economica", {
    method: "get",
  });
};

export const getCorilSABLink = (): Promise<ICatalogResponse> => {
  return httpClient("catalogo/listar-vinculacion-sab", {
    method: "get",
  });
};


export const getCorilSAFLink = (): Promise<ICatalogResponse> => {
  return httpClient("catalogo/listar-vinculacion-saf", {
    method: "get",
  });
};

export const getVinculacionPj = (): Promise<ICatalogResponse> => {
  return httpClient("catalogo/listar-vinculacion-pj", {
    method: "get",
  });
};

export const getCorilLinkByCompany = (
  company: string
): Promise<ICatalogResponse> => {
  return httpClient(`catalogo/listar-vinculacion-empresa/${company}`, {
    method: "get",
  });
};

export const getTypesRelationships = (): Promise<ICatalogResponse> => {
  return httpClient("catalogo/listar-parentesco", {
    method: "get",
  });
};

export const getTypesSignature = (): Promise<ICatalogResponse> => {
  return httpClient("catalogo/listar-tipo-firma-apoderado", {
    method: "get",
  });
};

export const getOriginFunds = (): Promise<ICatalogResponse> => {
  return httpClient("catalogo/listar-origenes-fondo", {
    method: "get",
  });
};

export const getHomeLocation = (): Promise<ICatalogResponse> => {
  return httpClient("catalogo/listar-ubicacion-domicilio", {
    method: "get",
  });
};

export const getCompanyPurpose = (): Promise<ICatalogResponse> => {
  return httpClient("catalogo/listar-objeto-social", {
    method: "get",
  });
};

export const getOriginFundsST = (): Promise<ICatalogResponse> => {
  return httpClient("catalogo/listar-origen-fondo-st", {
    method: "get",
  });
};

export const getContributingStateType = (): Promise<ICatalogResponse> => {
  return httpClient("catalogo/listar-tipo-estado-contribucion", {
    method: "get",
  });
};

export const getTaxpayerStatusType = (): Promise<ICatalogResponse> => {
  return httpClient("catalogo/listar-tipo-condicion-contribucion", {
    method: "get",
  });
};

export const getTaxSituationType = (): Promise<ICatalogResponse> => {
  return httpClient("catalogo/listar-tipo-situacion-contribucion", {
    method: "get",
  });
};

export const getTypeOperation = (): Promise<ICatalogResponse> => {
  return httpClient("catalogo/listar-tipo-operacion", {
    method: "get",
  });
};

export const getTypeRixProfile = (): Promise<ICatalogProfileResponse> => {
  return httpClient("catalogo/listar-riesgo-perfil", {
    method: "get",
  });
};

export const getTypeRixProfilePJ = (): Promise<ICatalogProfileResponse> => {
  return httpClient("catalogo/listar-riesgo-perfil-pj", {
    method: "get",
  });
};

export const foundAccountBank = (
account: string,
  codcli:Number
): Promise<BaseResponse<IFoundAccountBankResponse>> => {
  return httpClient("/cliente/buscar-cuenta-banco", {
    method: "post",
    body: {
      cci: account,
      codcli:codcli
    },
  });
};

export const getInvestorProfileQuestions = (
  typeAccount: string
): Promise<BaseResponse<IGetInvestorProfileQuestionsResponse[]>> => {
  return httpClient("catalogo/listar-preguntas-perfil-inversionista", {
    method: "post",
    body: {
      tipoCliente: typeAccount,
    },
  });
};

export const getListDocumentsRequirements = (
  customerType: string,
  customerCode: string,
  companyCode: string,
  typeDocument : string,
  numberDocument : string,
  typeFile?: boolean
): Promise<BaseResponse<IListDocumentsRequirements[]>> => {
  return httpClient("cliente/requisitos-operacion/listar-documentos-requisitos", {
    method: "post",
    body: {
      tipoCliente: customerType,
      codigoCliente: customerCode,
      codigoEmpresa: companyCode,
      tipoDocumento: typeDocument,
      numeroDocumento : numberDocument,
      tipoFicha: !!typeFile,
    },
  });
};

export const getListDocumentsRequirementsApprove = (
  customerType: string,
  customerCode: string,
  companyCode: string,
  typeDocument : string,
  numberDocument : string,
  typeFile?: boolean
): Promise<BaseResponse<IListDocumentsRequirements[]>> => {
  return httpClient("cliente/requisitos-operacion/listar-documentos-requisitos-aprobado", {
    method: "post",
    body: {
      tipoCliente: customerType,
      codigoCliente: customerCode,
      codigoEmpresa: companyCode,
      tipoDocumento: typeDocument,
      numeroDocumento : numberDocument,
      tipoFicha: !!typeFile,
    },
  });
};

export const postShowSignatures = (company: string): Promise<BaseResponse> => {
  return httpClient("cliente/firma/existe-firmcorp", {
    method: "post",
    body: {
      codigoEmpresa: company,
    },
  });
};

export const getListAuthorized = (
  company: string
): Promise<BaseResponse<IListAuthorizedResponse[]>> => {
  return httpClient(`cliente/listar-funcionarios/${company}`, {
    method: "get",
  });
};

export const getTributaryPooledCustomer = (): Promise<ICatalogResponse> => {
  return httpClient("catalogo/listar-mancomunado-tributario", {
    method: "get",
  });
};

export const getShowFileDocument = (
  data: IShowFileDocumentRequest
): Promise<{ data: Blob; headers: Record<string, string> }> => {
  return httpClient(
    `cliente/documentos/ver/${data.company}/${data.customerCode}/${data.typeFile}/${data.nameFile}`,
    {
      method: "get",
      config: {
        responseType: "blob",
      },
      expectedType: "Blob",
    }
  );
};

export const getListLogs = ({
  companyCode,
  customerCode,
  params,
}: IGetLogsListRequest): Promise<BaseResponse<IListLogsResponse>> => {
  const { page = 1, size = 5 } = params;

  return httpClient(`cliente/logs/listar?page=${page}&size=${size}`, {
    method: "post",
    body: {
      codEmpresa: companyCode,
      codCliente: customerCode,
    },
  });
};

export const verifyUpdateFile = (
  body: IVerifyUpdateFile
): Promise<BaseResponse> => {
  return httpClient("ficha-cliente/validar-update", {
    method: "post",
    body,
  });
};

export const generateLinkExtranet = (
  body: IGenerateLinkExtranetRequest
): Promise<BaseResponse<string>> => {
  return httpClient("cliente/generar-acceso-extranet", {
    method: "post",
    body,
  });
};

export const getValidacionCuentaBancaria = (
  codEmpresa: string
): Promise<BaseResponse<string>> => {
  return httpClient(`cliente/validacion-cuenta-bancaria/${codEmpresa}`, {
    method: "get",
  });
};
