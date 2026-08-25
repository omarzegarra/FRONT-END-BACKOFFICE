import { IRegisterOriginFunds } from "modules/customer-registration/interface/register-origin-funds.interface";
import { buildOperationsPayload } from "../helpers/origin-funds.helper";
import { InvestmentDataSchema } from "../schema/investment-data.schema";
import { CompanyType } from "@global/constants/enums";

interface OriginFundField {
  name: string;
  codigo: string;
}

export const normalizeToName = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(" ")
    .map((word, i) =>
      i === 0 ? word : word.charAt(0).toUpperCase() + word.slice(1),
    )
    .join("");

const ORIGIN_FUNDS_RESPONSE_KEY_BY_CODE: Record<string, string> = {
  "1": "actividadEconomica",
  "2": "aportesAccionistas",
  "3": "arrendamiento",
  "4": "ventaBienes",
  "5": "donaciones",
  "6": "utilidadesDividendos",
  "99": "otros",
};

const ORIGIN_FUNDS_RESPONSE_KEY_BY_CODE_ST: Record<string, string> = {
  "1": "recursosPropios",
  "2": "dividendosParticipaciones",
  "3": "patrimonioFideicometido",
  "4": "ventaActivos",
  "5": "financiamientos",
  "99": "otros",
};

const isEnabledOriginFund = (value: unknown) =>
  value === "1" || value === 1 || value === true;

export const buildInvestmentDefaultValues = (
  initialValues: InvestmentDataSchema,
  fieldsFunds: OriginFundField[],
  company?: string,
) => {
  const codeMap =
    company === CompanyType.ST
      ? ORIGIN_FUNDS_RESPONSE_KEY_BY_CODE_ST
      : ORIGIN_FUNDS_RESPONSE_KEY_BY_CODE;

  const defaultValues: Record<string, any> = {};

  fieldsFunds.forEach((field) => {
    const responseKey = codeMap[field.codigo];
    const responseValue =
      initialValues?.[field.name] ??
      (responseKey ? initialValues?.[responseKey] : undefined);

    defaultValues[field.name] = isEnabledOriginFund(responseValue);
  });

  const otherOriginFunds =
    initialValues?.otherOriginFunds ?? initialValues?.descOtros ?? "";
  const hasOtherOriginFunds =
    isEnabledOriginFund(initialValues?.otros) ||
    String(otherOriginFunds).trim() !== "";

  if (fieldsFunds.some((field) => field.codigo === "99")) {
    defaultValues.otros = hasOtherOriginFunds;
  }

  defaultValues.otherOriginFunds = otherOriginFunds;
  defaultValues.declarationOriginFunds = Boolean(
    initialValues?.declarationOriginFunds,
  );
  defaultValues.confirmationRut = initialValues?.confirmationRut ?? "";
  defaultValues.operations = initialValues?.operations ?? [];
  defaultValues.bankDataArr = initialValues?.bankDataArr ?? [];

  return defaultValues as InvestmentDataSchema;
};

interface IInvestmentData {
  data: InvestmentDataSchema;
  fieldsFunds: any[];
  operationsApi: any[];
  company: string;
  customerCode: string;
  documentNumber: string;
  documentType: string;
  userName: string;
}

export const buildInvestmentPayload = ({
  data,
  fieldsFunds,
  operationsApi,
  company,
  customerCode,
  documentNumber,
  documentType,
  userName,
}: IInvestmentData): IRegisterOriginFunds => {
  const { otherOriginFunds, confirmationRut, operations } = data;

  const fondos = fieldsFunds.map((field) => ({
    id: field.codigo,
    estado: Boolean(data[field.name]),
    obs: field.name === "otros" ? otherOriginFunds : "",
  }));

  const operaciones = buildOperationsPayload(operations, operationsApi);

  if (company === CompanyType.SAB) {
    return {
      codigoEmpresa: company,
      codCliente: customerCode,
      requiereRUT: confirmationRut === "1",
      fondos,
      operaciones,
      numDocumento: documentNumber,
      tipoDocumento: documentType,
      usuario: userName,
      registro: "S",
    };
  }

  return {
    codigoEmpresa: company,
    codCliente: customerCode,
    numDocumento: documentNumber,
    tipoDocumento: documentType,
    usuario: userName,
    registro: "S",
    requiereRUT: confirmationRut === "1",
    fondos,
    operaciones,
  };
};
