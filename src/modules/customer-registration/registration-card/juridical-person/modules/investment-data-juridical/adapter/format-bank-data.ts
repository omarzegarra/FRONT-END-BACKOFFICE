import { IRegisterJuridicalBankingDataBody } from "modules/customer-registration/interface/register-juridical-banking-data.interface";
import { BankDataSchemaJuridical } from "../schema/bank-data.schema";
import { IRemoveAccountBankNatural } from "modules/customer-registration/interface/register-bank-account.interface";

interface IBankDataBodyApadter {
  data: BankDataSchemaJuridical;
  customerCode: string;
  companyCode: string;
  userName: string;
}

export const formatBankDataBodyJuridical = ({
  data,
  customerCode,
  companyCode,
  userName,
}: IBankDataBodyApadter):
  IRegisterJuridicalBankingDataBody => {
  return {
        bancoSecuencial: data.secuentialCode,
        cci: data.cci,
        codigoCliente: customerCode,
        codigoEmpresa: companyCode,
        entidadFinanciera: data.financialEntity.split("-")[0],
        moneda: data.money.split("-")[0],
        tipoCuenta: data.typeAcount.split("-")[0],
        nroCuenta: data.numberAccount,
        usuario: userName,
      }
};

export const formatDeleteBankAccountBodyJuridical = ({
  data,
  customerCode,
  company
}: {
  data: BankDataSchemaJuridical;
  customerCode: string;
  company : string;
}): IRemoveAccountBankNatural => {
  return {
    codigoCliente: +customerCode,
    codigoBanco: data.financialEntity.split("-")[0],
    tipoCuenta: data.typeAcount.split("-")[0],
    codigoMoneda: data.money.split("-")[0],
    company : company
  };
};

