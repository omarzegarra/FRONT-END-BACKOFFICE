import { BaseResponse } from "@global/global.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import { ITypesNaturalSocityResponse } from "../interface/response-customer-registration";
import {
  IRegisterPersonalDataBody,
  IResponseCustomerCode,
} from "../interface/register-personal-data.interface";
import { IRegisterAditionalDataBody } from "../interface/register-aditional-data.interface";
import { IHomeAddressBody } from "../interface/register-home-address.interface";
import { IBankAccountBody } from "../interface/register-bank-account.interface";
import { IWorkDataBody } from "../interface/register-work-data.interface";
import { IVinculationDataBody } from "../interface/register-vinculation-data.interface";
import { ISourceOfFundsBody } from "../interface/register-source-of-founds.interface";
import {
  IDownloadDocument,
  IShowDocument,
} from "../interface/show-document.interface";
import {
  IFirstStepNaturalPersonResponse,
  INaturalPersonResponse,
} from "../interface/response/natural-data-response.interface";
import {
  IInvestorNaturalProfileBody,
  IRegisterInvestorProfileDataBody,
} from "../interface/investor-profile-data.interface";
import { IValidatePooledCustomerBody } from "../registration-card/percentege-participation/interface/validate-pooled-customer.interface";
import { IValidatePooledCustomerResponse } from "../interface/response/validate-pooled-customer.interface";
import { SearchAccountsByDocReq } from "../interface/SearchAccountsByDocReq";
import { AccountByDocumentResponse } from "../interface/AccountByDocumentResponse";
import { IUploadIdentityDocumentResponse } from "../interface/upload-identity-document-response.interface";

export const getTypesNaturalSocity = (): Promise<
  BaseResponse<ITypesNaturalSocityResponse[]>
> => {
  return httpClient("catalogo/listar-tipo-sociedad-natural", {
    method: "get",
  });
};

export const uploadIdentityDocument = ({
  documentNumber,
  type,
  body,
  company,
}: {
  documentNumber: string;
  type: "FRONTAL" | "ADVERSO";
  company: string;
  body: FormData;
}): Promise<BaseResponse<IUploadIdentityDocumentResponse>> => {
  return httpClient(
    `cliente/carga-documentos/cargar-doc-identidad?numeroDocumento=${documentNumber}&caraDocumento=${type}&tipoDocumento=DOCUMENTO_IDENTIDAD&codigoEmpresa=${company}`,
    {
      method: "post",
      body,
      config: {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      },
    }
  );
};

export const showDocument = (body: IShowDocument): Promise<Blob> => {
  return httpClient("cliente/carga-documentos/ver-documento-identidad", {
    method: "post",
    body,
    config: {
      responseType: "blob",
    },
  });
};

export const downloadDocument = (
  body: IDownloadDocument
): Promise<BaseResponse<{ url: string; nombresDocumento: string }>> => {
  return httpClient("cliente/carga-documentos/ver-documentos", {
    method: "post",
    body,
  });
};

export const registerPersonalData = (
  body: IRegisterPersonalDataBody
): Promise<BaseResponse<IResponseCustomerCode>> => {
  return httpClient("cliente/p-natural/registro/datos-basicos", {
    method: "post",
    body,
  });
};

export const registerAditionalData = (
  body: IRegisterAditionalDataBody
): Promise<BaseResponse> => {
  return httpClient("cliente/p-natural/registro/datos-extra", {
    method: "post",
    body,
  });
};

export const registerHomeAddress = (
  body: IHomeAddressBody
): Promise<BaseResponse> => {
  return httpClient("cliente/p-natural/registro/datos-residencia", {
    method: "post",
    body,
  });
};

export const registerBankAccount = (
  body: IBankAccountBody
): Promise<BaseResponse> => {
  return httpClient("cliente/p-natural/registro/cuenta-bancaria", {
    method: "post",
    body,
  });
};

export const registerWorkData = (
  body: IWorkDataBody
): Promise<BaseResponse> => {
  return httpClient("cliente/p-natural/registro/datos-trabajo", {
    method: "post",
    body,
  });
};

export const registerVinculationData = (
  body: IVinculationDataBody
): Promise<BaseResponse> => {
  return httpClient("cliente/p-natural/registro/datos-vinculacion", {
    method: "post",
    body,
  });
};

export const registerAuthorizedData = (
  body: IVinculationDataBody
): Promise<BaseResponse> => {
  return httpClient("cliente/p-natural/registro/datos-apoderado", {
    method: "post",
    body,
  });
};

export const registerSourceOfFunds = (
  body: ISourceOfFundsBody
): Promise<BaseResponse> => {
  return httpClient("cliente/p-natural/registro/datos-origen-fondo", {
    method: "post",
    body,
  });
};

export const getNaturalPersonData = ({
  documentNumber,
  documentType,
  customerCode,
  company,
  usuario,
}: {
  documentNumber: string;
  documentType: string;
  customerCode: string;
  company: string;
  usuario: string;
}): Promise<BaseResponse<INaturalPersonResponse>> => {
  return httpClient(
    "cliente/p-natural/registrar/recuperar-persona-natural-editar",
    {
      method: "post",
      body: {
        numeroDocumento: documentNumber,
        tipoDocumento: documentType,
        codigoCliente: customerCode,
        codigoEmpresa: company,
        usuario: usuario
      },
    }
  );
};

export const getNaturalPersonRegister = ({
  documentNumber,
  documentType,
  customerCode,
  company,
}: {
  documentNumber: string;
  documentType: string;
  customerCode?: string;
  company?: string;
}): Promise<BaseResponse<INaturalPersonResponse>> => {
  let body: {
    numeroDocumento: string;
    tipoDocumento: string;
    codigoCliente?: string;
    codigoEmpresa?: string;
  } = {
    numeroDocumento: documentNumber,
    tipoDocumento: documentType,
  };

  if (customerCode) {
    body = {
      ...body,
      codigoCliente: customerCode,
    };
  }

  if( company) {
    body = {
      ...body,
      codigoEmpresa: company,
    };
  }

  return httpClient(
    "cliente/p-natural/registrar/recuperar-persona-natural-registrar",
    {
      method: "post",
      body,
    }
  );
};

export const registerInvestorNaturalProfileData = (
  body: IInvestorNaturalProfileBody
): Promise<BaseResponse> => {
  return httpClient("cliente/p-natural/registrar/datos-perfil", {
    method: "post",
    body,
  });
};

export const getPooledCustomer = ({
  documentNumber,
  typeDocument,
  company,
  customerCode,
}: {
  documentNumber: string;
  typeDocument: string;
  company: string;
  customerCode: string;
  
}): Promise<BaseResponse<IFirstStepNaturalPersonResponse>> => {
  return httpClient(
    "cliente/p-natural/registrar/recuperar-persona-mancomunado",
    {
      method: "post",
      body: {
        numeroDocumento: documentNumber,
        tipoDocumento: typeDocument,
        codigoEmpresa: company,
        codigoCliente : customerCode,
      },
    }
  );
};

export const validatePooledCustomer = (
  body: IValidatePooledCustomerBody
): Promise<BaseResponse<IValidatePooledCustomerResponse>> => {
  return httpClient(
    "cliente/p-natural/registrar/validar-mancomunado-existencia-empresa",
    {
      method: "post",
      body,
    }
  );
};

export const checkCorrectionsCustomer = (
  body: IValidatePooledCustomerBody
): Promise<BaseResponse<IValidatePooledCustomerResponse>> => {
  return httpClient(
    "cliente/p-natural/registrar/verificar-correciones-mancomunados",
    {
      method: "post",
      body,
    }
  );
};

export const deletePooledCustomer = (
  customerCode: string
): Promise<BaseResponse> => {
  return httpClient("cliente/p-natural/registrar/desactivar-mancomunados", {
    method: "post",
    body: {
      codCliente: customerCode,
    },
  });
};

export const saveExceptionFile =(body:FormData):Promise<BaseResponse> => {
  return httpClient("cliente/p-natural/guardar-evidencia", {
    method: "post",
    body,
    config: {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  })
}

export const getAccountsByDocument = (
  payload: SearchAccountsByDocReq
): Promise<BaseResponse<AccountByDocumentResponse[]>> => {
  return httpClient("cliente/p-natural/obtener-cuentas", {
    method: "post",
    body: JSON.stringify(payload),
  });
};

//TODO: api saf
