import type { JSX } from "react";
import { BaseResponse } from "@global/global.interface";
import { ISelectOptionGlobal } from "@global/interface/select.interface";
import { SvgIconProps } from "@mui/material";

export interface PersonType extends ICatalogFormatData {
  icon: (props: SvgIconProps) => JSX.Element;
}

export interface IRemoveFullBody {
  codCliente: string;
  nroDoc: string;
  tipoDoc: string;
  indiceBeneficiario: string;
}

export interface IRemoveRelatedBody {
  codCliente: string;
  codRelacionado: string;
}


export type IRemoveBodyShort = Omit<IRemoveFullBody, "indiceBeneficiario">;

export interface IGeneralCodes {
  codCliente: string;
  codEmpresa: string;
}

export interface ICatalogData {
  codigo: string;
  descripcion: string;
}

export interface ICatalogFormatData {
  code: string;
  description: string;
}

export interface ICatalogProfileData {
  codigoGrupo: string;
  codigo: string;
  descripcion: string;
  peso: string;
}

export type ICatalogResponse = BaseResponse<ICatalogData[]>;

export type ICatalogProfileResponse = BaseResponse<ICatalogProfileData[]>;

export interface ITypesNaturalSocityResponse {
  codigoGrupo: string;
  codigo: string;
  descripcion: string;
}

export interface ITypesNaturalSocity {
  groupCode: string;
  value: string;
  label: string;
}

export interface IFoundAccountBankResponse {
  nombres: string;
  tipoCta: string;
  nroCta: string;
  moneda: string;
  entidadFinanciera: string;
}

export interface IFoundAccountBank {
  name: string;
  typeAccount: string;
  numberAccount: string;
  currency: string;
  financialEntity: string;
}

export interface IGetInvestorProfileQuestionsResponse {
  codigoPregunta: string;
  pregunta: string;
  respuestas: ICatalogData[];
}

export interface IGetInvestorProfileQuestionsFormat {
  questionCode: string;
  questionDescription: string;
  answers: ISelectOptionGlobal[];
}