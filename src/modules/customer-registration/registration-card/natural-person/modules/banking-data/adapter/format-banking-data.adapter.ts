import {
  IBankAccountBody,
  IRemoveAccountBankNatural,
} from "modules/customer-registration/interface/register-bank-account.interface";
import { BankDataSchema } from "../schema/bank-data-schema";
import { IRegisterJuridicalBankingDataBody } from "modules/customer-registration/interface/register-juridical-banking-data.interface";
import { ListBankDataResponse } from "modules/customer-registration/interface/response/list-bank-data-response.interface";
import { ActionCard } from "modules/customer-registration/enum";

export const formatBankingDataToSend = (bankData: BankDataSchema[]) => {
  return bankData.map((data) => ({
    ...data,
    money: data.money.split("-")[0],
    typeAcount: data.typeAcount.split("-")[0],
    financialEntity: data.financialEntity.split("-")[0],
  }));
};

export const formatBankTextToView = (text: string = "") => text.split("-")[1];

interface IBankDataBodyApadter {
  data: BankDataSchema;
  companyCode: string;
  customerCode: string;
  typePerson?: string;
  actionCard: "register" | "update";
  documentType: string;
  documentNumber: string;
  userName : string;
}

export const formatBankDataBody = ({
  data,
  companyCode,
  customerCode,
  typePerson,
  actionCard,
  documentType,
  documentNumber,
  userName,
}: IBankDataBodyApadter):
  | IBankAccountBody
  | IRegisterJuridicalBankingDataBody => {
  return typePerson === "2"
    ? {
        codCliente: customerCode,
        bancoSecuencial: "0",
        cci: data.cci,
        codigoCliente: customerCode,
        codigoEmpresa: companyCode,
        entidadFinanciera: data.financialEntity.split("-")[0],
        moneda: data.money.split("-")[0],
        tipoCuenta: data.typeAcount.split("-")[0],
        nroCuenta: data.numberAccount,
        usuario: userName,
      }
    : {
        registro: actionCard === "register" ? ActionCard.REGISTER : ActionCard.UPDATE,
        tipoDocumento: documentType,
        numeroDocumento: documentNumber,
        codCliente: customerCode,
        parCodSec: 0,
        company: companyCode,
        parCodBanco: data.financialEntity.split("-")[0],
        parTCuenta: data.typeAcount.split("-")[0],
        parMoneda: data.money.split("-")[0],
        parNroCuenta: data.numberAccount,
        parNroCCI: data.cci,
        usuario: userName
      };
};

export const formatDeleteBankAccountBody = ({
  data,
  customerCode,
  company,
  tipoDocumento,
  numeroDocumento,
  userName,
}: {
  data: BankDataSchema;
  customerCode: string;
  company : string;
  tipoDocumento : string;
  numeroDocumento: string;
  userName : string;
}): IRemoveAccountBankNatural => {
  return {
    codigoCliente: +customerCode,
    codigoBanco: data.financialEntity.split("-")[0],
    tipoCuenta: data.typeAcount.split("-")[0],
    codigoMoneda: data.money.split("-")[0],
    company : company,
    tipoDocumento : tipoDocumento,
    numeroDocumento: numeroDocumento,
    usuario: userName,
  };
};

export const formatGetListAccountBankData = (
  data: ListBankDataResponse[]
): BankDataSchema[] => {
  return data.map((item) => ({
    cci: item.parNroCCI,
    numberAccount: item.parNroCuenta,
    financialEntity: `${item.parCodBanco}-${item.descBanco}`,
    typeAcount: `${item.parTCuenta}-${item.descCta}`,
    money: `${item.parcodMoneda}-${item.parMoneda}`,
  }));
};
