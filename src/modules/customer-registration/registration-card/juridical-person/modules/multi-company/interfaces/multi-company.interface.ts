import { IRegisterShareholderData } from "modules/customer-registration/interface/register-shareholder-data.interface";
import { IRegisterJuridicalBeneficiaryDataBody } from "modules/customer-registration/interface/register-juridical-beneficiary-data.interface";

export interface IRegisterMultiCompanyBody {
  codigoCliente: string
  codigoEmpresa: string
  codigoUsuario: string
  datosTitular: TitularData
  perfilInversionista: InvestorProfile
  operaciones: Operacions[]
  relacionados: IRegisterShareholderData[]
  beneficiarios: IRegisterJuridicalBeneficiaryDataBody[]
}

export interface TitularData {
  vinculacion: string
  tipoVinculacion: string
  funcionario: string
  fondoMutuos?: string
  fondoInversiones?: string
}

export interface InvestorProfile {
  perfilInversionista: InvestorProfileQuest[]
}

export interface InvestorProfileQuest {
  codPregunta: string
  codRespuesta: string
}

export interface Operacions {
  id: string
  estado: boolean
}
