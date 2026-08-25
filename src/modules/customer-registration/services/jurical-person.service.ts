import httpClient from "@global/providers/HttpProvider/http.service";
import { IEmpresasRegistroClienteResponse } from "../interface/response/empresas-registro-cliente.interface";
import {
  IDocumentosExcepcionRequest,
  IDocumentosExcepcionResponse,
} from "../interface/response/documentos-excepcion.interface";
import { ITypesAccountJuricalResponse } from "../interface/response-jurical.interface";
import {
  ICatalogResponse,
  ITypesNaturalSocityResponse,
  IRemoveBodyShort,
  IRemoveFullBody,
  IRemoveRelatedBody,
  ICatalogData,
} from "../interface/response-customer-registration";
import { BaseResponse } from "@global/global.interface";
import { IRegisterJuridicalPersonalDataBody } from "../interface/register-juridical-person-data.interface";
import { IRegisterJuridicalProxyDataBody } from "../interface/register-juridical-proxy-data.interface";
import { IRegisterJuridicalDomicileDataBody } from "../interface/register-juridical-domicile-data.interface";
import { IRegisterJuridicalContactDataBody } from "../interface/register-juridical-contact-data.interface";
import { IRegisterJuridicalActivityDataBody } from "../interface/register-juridical-activity-data.interface";
import { IRegisterJuridicalOriginFundsDataBody } from "../interface/register-juridical-origin-funds-data.interce";
import { IRegisterJuridicalBankingDataBody } from "../interface/register-juridical-banking-data.interface";
import { IResponseCustomerCode } from "../interface/register-personal-data.interface";
import { IRegisterJuridicalBeneficiaryDataBody } from "../interface/register-juridical-beneficiary-data.interface";
import { IRegisterShareholderBody } from "../interface/register-shareholder-data.interface";
import { IRegisterInvestorProfileDataBody } from "../interface/investor-profile-data.interface";
import { IRegisterAffidavitDataBody } from "../interface/register-affidavits-data.interface";
import { IJuridicalDataByCompanyRequest, IJuridicalDataRequest } from "../interface/request/juridical-data-request.interface";
import {
  IJuridicalDataResponse,
  ISecuentialCode,
} from "../interface/response/juridical-data-response.interface";
import { IRemoveAccountBankNatural } from "../interface/register-bank-account.interface";
import { ListBankDataResponse } from "../interface/response/list-bank-data-response.interface";
import { IRemoveFileJuridical } from "../interface/delete-file-juridical.interface";
import { IRegisterOriginFunds } from "../interface/register-origin-funds.interface";
import { IGetListRequirementsJuridical } from "../interface/request/get-list-requirements-juridical";
import { IGetListRequirementsJuridicalResponse } from "../interface/response/get-list-requirements-juridica";
import { UploadDocumentsMasiveBody } from "../interface/response/upload-documents-masive.request";
import { IRegisterFichaJuridicalMulticompany } from "../interface/register-ficha-juridical-multicompany";
import { IGenerateFichaJuridical } from "../interface/generate-ficha-juridical";
import { ClientInformationAnalysisJuridicalResponse } from "../interface/response/client-information-analysis.interface";

export const getTypesAccountJurical =
  (): Promise<ITypesAccountJuricalResponse> => {
    return httpClient("catalogo/listar-tipo-sociedad-juridica", {
      method: "get",
    });
  };

export const getCorilLinkPJ = (company: string): Promise<ICatalogResponse> => {
  return httpClient(`catalogo/listar-tipo-vinculacion-pj/${company}`, {
    method: "get",
  });
};

export const registerJuridicalPersonalData = (
  body: IRegisterJuridicalPersonalDataBody,
): Promise<BaseResponse<IResponseCustomerCode>> => {
  return httpClient("cliente/p-juridica/registrar/datos-titular", {
    method: "post",
    body,
  });
};

export const registerJuridicalProxyData = (
  body: IRegisterJuridicalProxyDataBody,
): Promise<BaseResponse<ISecuentialCode>> => {
  return httpClient("cliente/p-juridica/registrar/apoderado", {
    method: "post",
    body,
  });
};

export const registerJuridicalDomicileData = (
  body: IRegisterJuridicalDomicileDataBody,
): Promise<BaseResponse> => {
  return httpClient("cliente/p-juridica/registrar/datos-domicilio", {
    method: "post",
    body,
  });
};

export const registerJuridicalContactData = (
  body: IRegisterJuridicalContactDataBody,
): Promise<BaseResponse> => {
  return httpClient("cliente/p-juridica/registrar/datos-contacto", {
    method: "post",
    body,
  });
};

export const registerJuridicalActivityData = (
  body: IRegisterJuridicalActivityDataBody,
): Promise<BaseResponse> => {
  return httpClient("cliente/p-juridica/registrar/datos-actividad", {
    method: "post",
    body,
  });
};

export const registerJuridicalOriginFundsData = (
  body: IRegisterJuridicalOriginFundsDataBody,
): Promise<BaseResponse> => {
  return httpClient("cliente/p-juridica/registrar/origen-fondos", {
    method: "post",
    body,
  });
};

export const registerJuridicalBankingData = (
  body: IRegisterJuridicalBankingDataBody,
): Promise<BaseResponse> => {
  return httpClient("cliente/p-juridica/registrar/datos-banco", {
    method: "post",
    body,
  });
};

export const registerJuridicalBeneficiaryData = (
  body: IRegisterJuridicalBeneficiaryDataBody,
): Promise<BaseResponse<{ codigoSecuencial: number }>> => {
  return httpClient("cliente/p-juridica/registrar/beneficiario", {
    method: "post",
    body,
  });
};

export const listKnowledgeSAF = (): Promise<
  BaseResponse<ITypesNaturalSocityResponse>
> => {
  return httpClient("catalogo/listar-conocimiento-inv-saf", {
    method: "get",
  });
};

export const listBestDescExperienceSAF = (): Promise<
  BaseResponse<ITypesNaturalSocityResponse>
> => {
  return httpClient("catalogo/listar-mejor-desc-experiencia-saf", {
    method: "get",
  });
};

export const listLiquidityAssetsSAF = (): Promise<
  BaseResponse<ITypesNaturalSocityResponse>
> => {
  return httpClient("catalogo/listar-liquidez-activo-saf", {
    method: "get",
  });
};

export const listPercentageEquitySAF = (): Promise<
  BaseResponse<ITypesNaturalSocityResponse>
> => {
  return httpClient("catalogo/listar-porc-patrimonio-inv-saf", {
    method: "get",
  });
};

export const listAdverseResultSAF = (): Promise<
  BaseResponse<ITypesNaturalSocityResponse>
> => {
  return httpClient("catalogo/listar-resultado-adverso-inv-saf", {
    method: "get",
  });
};

export const listHorizonSAF = (): Promise<
  BaseResponse<ITypesNaturalSocityResponse>
> => {
  return httpClient("catalogo/listar-horizonte-inversion-saf", {
    method: "get",
  });
};

export const registerShareholderData = (
  body: IRegisterShareholderBody,
): Promise<BaseResponse<ISecuentialCode>> => {
  return httpClient("/cliente/p-juridica/registrar/datos-relacionados", {
    method: "post",
    body,
  });
};

export const registerInvestorProfileData = (
  body: IRegisterInvestorProfileDataBody,
): Promise<BaseResponse> => {
  return httpClient("cliente/p-juridica/registrar/perfil-inversionista", {
    method: "post",
    body,
  });
};

export const registerAffidavitsData = (
  body: IRegisterAffidavitDataBody,
): Promise<BaseResponse<string>> => {
  const {
    clientCode,
    companyCode,
    data,
    documentNumber,
    nameFile,
    requirementCode,
    codusu,
  } = body;

  
  let URL_SEND_DOCUMENT = `cliente/carga-documentos/cargar-documento-general?codigoEmpresa=${companyCode}&codigoCliente=${clientCode}&numeroDocumento=${documentNumber}&tipoDocumento=${nameFile}&codusu=${codusu}`;

  if (requirementCode) {
    URL_SEND_DOCUMENT += `&codigoRequisito=999`;
  }

  return httpClient(URL_SEND_DOCUMENT, {
    method: "post",
    body: data,
    config: {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  });
};

export const getJuridicalCustomerData = (
  body: IJuridicalDataRequest,
): Promise<BaseResponse<IJuridicalDataResponse>> => {
  return httpClient(
    "cliente/p-juridica/registrar/recuperar-informacion-persona",
    {
      method: "post",
      body,
    },
  );
};


export const getCustomerJuridicalDataByCompany = (body: IJuridicalDataByCompanyRequest): Promise<{
  data: BaseResponse<IJuridicalDataResponse>;
  status: number;
}> => {
  return httpClient(`/cliente/p-juridica/registrar/recuperar-informacion-persona/documento`, {
    method: "post",
    body,
     expectedType: "Full",
  });
}


export const removeProxyJuridical = (
  body: IRemoveBodyShort,
): Promise<BaseResponse> => {
  return httpClient("cliente/p-juridica/deshabilitar-apoderado", {
    method: "post",
    body,
  });
};

export const removeRelatedJuridical = (
  body: IRemoveFullBody,
): Promise<BaseResponse> => {
  return httpClient("cliente/p-juridica/deshabilitar-relacionado", {
    method: "post",
    body,
  });
};

export const disabledRelatedJuridical = (
  body: IRemoveRelatedBody,
): Promise<BaseResponse> => {
  return httpClient("cliente/p-juridica/deshabilitar-relacionados", {
    method: "post",
    body,
  });
};

export const removeBeneficiaryJuridical = (
  body: IRemoveFullBody,
): Promise<BaseResponse> => {
  return httpClient("cliente/p-juridica/deshabilitar-beneficiario", {
    method: "post",
    body,
  });
};

export const removeBankAccountNatural = (
  body: IRemoveAccountBankNatural,
): Promise<BaseResponse> => {
  return httpClient("cliente/p-natural/eliminar-cuenta-bancaria", {
    method: "post",
    body,
  });
};

export const copyShareholder = (codCliente: string): Promise<BaseResponse> => {
  return httpClient("cliente/p-juridica/copiar-accionistas", {
    method: "post",
    body: {
      codCliente,
    },
  });
};

export const getAccountsBank = (
  codClient: string,
): Promise<BaseResponse<ListBankDataResponse[]>> => {
  return httpClient(`cliente/p-natural/lista-cuenta-bancaria/${codClient}`, {
    method: "post",
  });
};

export const deleteFileJuridical = (
  body: IRemoveFileJuridical,
): Promise<BaseResponse> => {
  const { clientCode, companyCode, filename, requirementKey } = body;
  return httpClient(
    `cliente/carga-documentos/eliminar-archivo-cargado-pj?codigoEmpresa=${companyCode}&codigoCliente=${clientCode}&nombreArchivo=${filename}&claveRequisito=${requirementKey}`,
    {
      method: "delete",
    },
  );
};

export const getListOriginFunds = (
  codEmp: string,
): Promise<BaseResponse<ICatalogData[]>> => {
  return httpClient(`catalogo/listar-origenes-fondo-pj?codEmp=${codEmp}`, {
    method: "get",
  });
};

export const getListOperationTypes = (): Promise<
  BaseResponse<ICatalogData[]>
> => {
  return httpClient(`catalogo/listar-tipo-operacion`, {
    method: "get",
  });
};

export const registerOriginFunds = (
  body: IRegisterOriginFunds,
): Promise<BaseResponse> => {
  return httpClient(`cliente/p-juridica/registrar/datos-origen-fondo`, {
    method: "post",
    body,
  });
};

export interface IMultiCompanyOption {
  codigoEmpresa: number;
  nombreEmpresa: string;
}

export const validateMultiCompany = (
  clientCode: string,
  companyCode: string,
): Promise<BaseResponse<IMultiCompanyOption[]>> => {
  return httpClient(`cliente/p-juridica/registrar/validar-multiempresa`, {
    method: "post",
    body: { codigoCliente: clientCode, codigoEmpresa: companyCode },
  });
};

export const getListLegalRelationships = (): Promise<
  BaseResponse<ICatalogData[]>
> => {
  return httpClient(`catalogo/listar-relacion-pj/8087`, {
    method: "get",
  });
};

export const getListMaritalRegimen = (): Promise<
  BaseResponse<ICatalogData[]>
> => {
  return httpClient(`catalogo/listar-regimen-patrimonial-pj/8100`, {
    method: "get",
  });
};

export const getListDocumentTypesJuridical = (): Promise<
  BaseResponse<ICatalogData[]>
> => {
  return httpClient(`catalogo/listar-tipo-documento-juridico`, {
    method: "get",
  });
}

export const getListDocumentTypesPep = (): Promise<BaseResponse<ICatalogData[]>> => {
  return httpClient(`catalogo/listar-tipo-documento-vinc-pep`, {
    method: "get",
  });
}

export const getListRequirementJuridical = (body: IGetListRequirementsJuridical): Promise<BaseResponse<IGetListRequirementsJuridicalResponse[]>> => {
  return httpClient(`cliente/documentos/requisitos`, {
    method: "post",
    body
  });
}


export const uploadDocumentsMasive = (body: UploadDocumentsMasiveBody) => {
  const { companyCode, clientCode, documentNumber, documentType, requirementKey, data } = body;
  return httpClient(`/cliente/carga-documentos/cargar-archivos-masivo?codigoEmpresa=${companyCode}&codigoCliente=${clientCode}&numeroDocumento=${documentNumber}&tipoDocumento=${documentType}&claveRequisito=${requirementKey}`, {
    method: "post",
    body: data,
    config: {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  })
}


export const registerFichaMultiCompany = (body:IRegisterFichaJuridicalMulticompany): Promise<BaseResponse> => {
  return httpClient(`cliente/p-juridica/registrar/ficha-multiempresa`, {
    method: "post",
    body
  });
}

export const generateFichaJuridical = (body: IGenerateFichaJuridical): Promise<BaseResponse> => {
  return httpClient(`cliente/p-juridica/registrar/generar-ficha-pj`, {
    method: "post",
    body
  });
}

export const generateClientInformationAnalysis = (companyCode: string, clientCode: string): Promise<BaseResponse<ClientInformationAnalysisJuridicalResponse>> => {
  return httpClient(`consulta/informacion-analisis-cliente-pj/${companyCode}/${clientCode}`, {
    method: "get",
  });
}

export const getEmpresasRegistroCliente = (body: {
  codigoEmpresa: string;
  codigoCliente: string;
}): Promise<IEmpresasRegistroClienteResponse> => {
  return httpClient("cliente/p-juridica/registrar/empresas-registro-cliente", {
    method: "post",
    body,
  });
};

export const getDocumentosExcepcionPorCliente = (
  body: IDocumentosExcepcionRequest,
): Promise<IDocumentosExcepcionResponse> => {
  return httpClient("cliente/p-juridica/listar-documentos-excepcion-por-cliente", {
    method: "post",
    body,
  });
};