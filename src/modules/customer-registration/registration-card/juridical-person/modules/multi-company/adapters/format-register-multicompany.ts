import { CompanyType } from "@global/constants/enums";
import { IRegisterMultiCompanyBody } from "../interfaces/multi-company.interface";
import { MultiCompanyFormSchemaSab } from "../schemas/sab.schema";
import { ISelectOptionGlobal } from "@global/interface/select.interface";
import { MultiCompanyFormSchemaSaf } from "../schemas/saf.schema";
import { IGetInvestorProfileQuestionsFormat } from "modules/customer-registration/interface/response-customer-registration";
import { buildShareholderPayload } from "../../shareholder-data/adapter/shareholder-data.adapter";
import { mapBeneficiaryFormToApi } from "../../beneficiary-data-juridical/adapter/beneficiary-data.adapter";
import { BaseAccordeonItem } from "../../shareholder-data/store/useShareholderData";
import { ShareholderDataNaturalSchema } from "../../shareholder-data/schema/shareholder-data-natural.schema";
import { ShareholderDataJuridicalSchema } from "../../shareholder-data/schema/shareholder-data-juridical.schema";
import { BeneficiaryDataJuridical } from "../../beneficiary-data-juridical/store/useBeneficiaryDataStore";
import { getFundsByTypeProduct } from "modules/customer-registration/utils/getFundsByTypeProduct";

const RISK_PROFILE_QUESTION_CODE = "19";

export const formatRegisterMultiCompanySABBody = ({
  data,
  operationsData,
  customerCode,
  userCode,
}: {
  data: MultiCompanyFormSchemaSab;
  operationsData: ISelectOptionGlobal[];
  customerCode: string;
  userCode: string;
}): IRegisterMultiCompanyBody => ({
  codigoCliente: customerCode,
  codigoEmpresa: CompanyType.SAB,
  codigoUsuario: userCode,
  datosTitular: {
    vinculacion: data.hasVinculationWithCorilSab,
    tipoVinculacion: data.vinculationWithCorilSab || "",
    funcionario: data.officer,
  },
  perfilInversionista: {
    perfilInversionista: [
      {
        codPregunta: RISK_PROFILE_QUESTION_CODE,
        codRespuesta: data.riskProfile.split("-")[1] ?? data.riskProfile,
      },
    ],
  },
  operaciones: operationsData.map((operation) => ({
    id: operation.value,
    estado: data.operations.includes(operation.value),
  })),
  relacionados: [],
  beneficiarios: [],
});

export const formatRegisterMultiCompanySAFBody = ({
  data,
  investorProfileQuestions,
  customerCode,
  userCode,
  userName,
  shareholdersNatural,
  shareholdersJuridical,
  beneficiaries,
}: {
  data: MultiCompanyFormSchemaSaf;
  investorProfileQuestions: IGetInvestorProfileQuestionsFormat[];
  customerCode: string;
  userCode: string;
  userName: string;
  shareholdersNatural: BaseAccordeonItem<ShareholderDataNaturalSchema>[];
  shareholdersJuridical: BaseAccordeonItem<ShareholderDataJuridicalSchema>[];
  beneficiaries: BeneficiaryDataJuridical[];
}): IRegisterMultiCompanyBody => {
  const answersByField = [
    data.knowledgeAboutStockMarket,
    data.investorExperienceLevel,
    data.liquidityImportance,
    data.investmentPercentageOfNetWorth,
    data.riskTolerance,
    data.investmentHorizon,
  ];

  const relacionados = [
    ...shareholdersNatural.map((item) =>
      buildShareholderPayload({
        data: { ...item.data, company: CompanyType.SAF },
        tipoPersona: "1",
        codigoCliente: customerCode,
        codigoEmpresa: CompanyType.SAF,
        userName,
      }),
    ),
    ...shareholdersJuridical.map((item) =>
      buildShareholderPayload({
        data: { ...item.data, company: CompanyType.SAF },
        tipoPersona: "2",
        codigoCliente: customerCode,
        codigoEmpresa: CompanyType.SAF,
        userName,
      }),
    ),
  ];

  const beneficiarios = beneficiaries.map((item) =>
    mapBeneficiaryFormToApi(
      { ...item.data, company: CompanyType.SAF },
      customerCode,
      userName,
    ),
  );

  const { investmentFunds, mutualFunds } = getFundsByTypeProduct(
    CompanyType.SAF,
    data.typeProduct,
  );

  return {
    codigoCliente: customerCode,
    codigoEmpresa: CompanyType.SAF,
    codigoUsuario: userCode,
    datosTitular: {
      vinculacion: data.hasVinculationWithCorilSaf,
      tipoVinculacion: data.vinculationWithCorilSaf || "",
      funcionario: data.promoter,
      fondoInversiones: investmentFunds,
      fondoMutuos: mutualFunds,
    },
    perfilInversionista: {
      perfilInversionista: investorProfileQuestions
        .map((question, index) => ({
          codPregunta: question.questionCode,
          codRespuesta: answersByField[index] || "",
        }))
        .filter((question) => Boolean(question.codRespuesta)),
    },
    operaciones: [],
    relacionados,
    beneficiarios,
  };
};
