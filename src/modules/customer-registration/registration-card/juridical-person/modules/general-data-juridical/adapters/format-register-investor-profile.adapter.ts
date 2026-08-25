import { IRegisterInvestorProfileDataBody } from "modules/customer-registration/interface/investor-profile-data.interface";
import { IFullJuridicalData } from ".";
import { CompanyType } from "@global/constants/enums";


export const formatRegisterInvestorProfileAdapter = (
  data: IFullJuridicalData,
): IRegisterInvestorProfileDataBody => {
  const { clientCode, company, ...res } = data;

  const investorProfile = {
    knowledgeAboutStockMarket: res.knowledgeAboutStockMarket,
    investorExperienceLevel: res.investorExperienceLevel,
    liquidityImportance: res.liquidityImportance,
    investmentPercentageOfNetWorth: res.investmentPercentageOfNetWorth,
    riskTolerance: res.riskTolerance,
    investmentHorizon: res.investmentHorizon,
  };

  const riskLevel = {
    riskLevel: res.riskLevel,
  }

  if(data.company === CompanyType.SAF) {
    return {
    codCliente: clientCode,
    company: company,
    usuario: data.userName,
    perfilInversionista: Object.entries(investorProfile).map(
      ([key, value], index) => ({
        codPregunta: String(index + 1),
        codRespuesta: value,
      }),
    ),
  };
  }

  if (data.company === CompanyType.SAB) {
    return {
      codCliente: clientCode,
      company: company,
      usuario: data.userName,
      perfilInversionista: Object.entries(riskLevel)
        .filter(([, value]) => !!value)
        .map(([, value]) => ({
          codPregunta: value!.split("-")[0],
          codRespuesta: value!.split("-")[1],
        })),
    };
  }

  return {
    codCliente: clientCode,
    company: company,
    usuario: data.userName,
    perfilInversionista: [],
  };
};
