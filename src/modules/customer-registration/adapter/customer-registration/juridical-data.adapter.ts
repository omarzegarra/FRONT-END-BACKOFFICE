import { CompanyType } from "@global/constants/enums";
import {
  IAccountDataFormat,
  IAccionista,
  IApoderado,
  IBankingData,
  IBeneficiario,
  IJuridicalDataResponse,
  IJuridicalDataToSchemas,
  ParienteResponse,
} from "../../interface/response/juridical-data-response.interface";

const COMPANY_TYPE_BY_LABEL: Record<string, CompanyType> = {
  SAB: CompanyType.SAB,
  SAF: CompanyType.SAF,
  ST: CompanyType.ST,
};

export const OPERATION_TYPES = {
  type1: "Negociación Bursatil",
  type2: "Negociación ExtraBursatil",
  type3: "Mercado Extranjero",
  type4: "Operaciones de Reporte",
  type5: "Operaciones con Mineras Junior",
  type6: "Acceso Directo al Mercado - ADM (BOLSAPP)",
  type7: "Mercado Alternativo de Valores",
}

const OPERATION_TYPE_BY_ORIGIN_FUND_KEY: Record<string, keyof typeof OPERATION_TYPES> = {
  opeBursatil: "type1",
  opeExtraBursatil: "type2",
  opeExtranjero: "type3",
  opeReporte: "type4",
  opeMineras: "type5",
  opeADM: "type6",
  opeAlternativo: "type7",
};

const buildDate = (
  year?: string | null,
  month?: string | null,
  day?: string | null,
) => {
  if (!year || !month || !day || year === "0") return "";

  const paddedMonth = String(month).padStart(2, "0");
  const paddedDay = String(day).padStart(2, "0");

  return `${year}-${paddedMonth}-${paddedDay}`;
};

const parseUbigeo = (ubigeo?: string | null) => ({
  department: ubigeo?.slice(0, 2) ?? "",
  province: ubigeo?.slice(0, 4) ?? "",
  district: ubigeo ?? "",
});

const sortInvestorProfileAnswers = (
  perfilInversionista: IJuridicalDataResponse["perfilInversionista"] = [],
) =>
  [...perfilInversionista].sort(
    (left, right) => Number(left.idPregunta) - Number(right.idPregunta),
  );

const mapFamilyLinkage = (parientes: ParienteResponse[] = []) =>
  parientes
    .filter((item) => (item.tipoPersona ?? item.codTipoPersona) === "1")
    .map((item, index) => ({
      id: `family-${item.numDocumento || index}-${index}`,
      documentType: item.tipoDocumento ?? "",
      documentNumber: item.numDocumento ?? "",
      paternalSurname: item.apellidoPaterno ?? "",
      maternalSurname: item.apellidoMaterno ?? "",
      names: item.nombres ?? "",
      parent: item.codParentesco ?? "",
    }));

const mapJuridicalLinkage = (parientes: ParienteResponse[] = []) =>
  parientes
    .filter((item) => (item.tipoPersona ?? item.codTipoPersona) === "2")
    .map((item, index) => ({
      id: `juridical-${item.numDocumento || index}-${index}`,
      documentType: item.tipoDocumento ?? "",
      documentNumber: item.numDocumento ?? "",
      socialReason: item.razonSocial ?? "",
      percentage: Number(item.porcentaje ?? 0),
    }));

const buildLinkageState = (parientes: ParienteResponse[] = []) => {
  const linkageFamily = mapFamilyLinkage(parientes);
  const linkageJuridical = mapJuridicalLinkage(parientes);

  return {
    hasFamilyLinkage: linkageFamily.length > 0,
    hasJuridicalLinkage: linkageJuridical.length > 0,
    linkageFamily,
    linkageJuridical,
  };
};

const normalizeCompanyCode = (response: IJuridicalDataResponse) => {
  const companyRaw = response.datosCuenta?.empresaDesc ?? "";
  const normalizedCompany = String(companyRaw).trim().toUpperCase();

  if (Object.values(CompanyType).includes(normalizedCompany as CompanyType)) {
    return normalizedCompany;
  }

  return COMPANY_TYPE_BY_LABEL[normalizedCompany] ?? normalizedCompany;
};

const resolveTypeProductFromFunds = (response: IJuridicalDataResponse) => {
  const investmentFunds = response.datosCuenta?.fondosInversion ?? "0";
  const mutualFunds = response.datosCuenta?.fondosMutos ?? "0";

  if (investmentFunds === "1" && mutualFunds === "0") return "1";
  if (investmentFunds === "0" && mutualFunds === "1") return "2";
  if (investmentFunds === "1" && mutualFunds === "1") return "3";

  return "";
};

const mapAccountData = (
  response: IJuridicalDataResponse,
): IAccountDataFormat => ({
  clientType: response.datosCuenta?.tipoCliente ?? null,
  mutualFunds: response.datosCuenta?.fondosMutos ?? null,
  investmentFunds: response.datosCuenta?.fondosInversion ?? null,
  relationship: response.datosCuenta?.vinculacion ?? null,
  relationshipType: response.datosCuenta?.tipoVinculacion ?? null,
  sendFile: response.datosCuenta?.envioFicha ?? null,
  policyData: response.datosCuenta?.politicaProteccionDatos ?? false,
  treatmentData: response.datosCuenta?.tratamientoDatos ?? false,
  isCompleted: response.datosCuenta?.flagCompletado ?? false,
  officer: response.datosCuenta?.funcionario ?? null,
});

const mapHolderData = (response: IJuridicalDataResponse) => {
  const sortedInvestorProfile = sortInvestorProfileAnswers(
    response.perfilInversionista,
  );
  const companyCode = normalizeCompanyCode(response);
  const typeProduct = resolveTypeProductFromFunds(response);
  const shouldMapSafInvestorProfile =
    companyCode === CompanyType.SAF &&
    (typeProduct === "2" || typeProduct === "3");
  const riskLevel =
    companyCode === CompanyType.SAB
      ? `19-${sortedInvestorProfile[0]?.idRespuesta ?? ""}`
      : "";

  return {
    company: companyCode,
    typeProduct,
    constitutionCountry: response.datosTitular?.lugarConstitucion ?? "",
    accountType: response.datosTitular?.tipoCuenta ?? "",
    otherAccountType: response.datosTitular?.tipoPjOtros ?? "",
    documentType: response.datosTitular?.tipoDoc ?? "",
    documentNumber: response.datosTitular?.nroDoc ?? "",
    tinNumber: response.datosTitular?.numTin ?? "",
    tinIndicator: response.datosTitular?.indicadorTin ?? "",
    tinDescription: response.datosTitular?.descMotivoTin ?? "",
    socialReason: response.datosTitular?.razonSocial ?? "",
    commercialName: response.datosTitular?.nombreComercial ?? "",
    inscriptionCountry: response.datosTitular?.lugarInscripcion ?? "",
    department: response.domicilio?.departamento ?? "",
    province: response.domicilio?.provincia ?? "",
    district: response.domicilio?.distrito ?? "",
    address: response.domicilio?.direccion ?? "",
    constitutionDate: buildDate(
      response.datosTitular?.anioConstitucion,
      response.datosTitular?.mesConstitucion,
      response.datosTitular?.diaConstitucion,
    ),
    inscriptionNumber: response.datosTitular?.nroPartidaRegistral ?? "",
    corporateEmail: response.datosTitular?.email ?? "",
    phoneNumber: response.domicilio?.telefono ?? "",
    startActivityDate: buildDate(
      response.actividad?.anioInicio,
      response.actividad?.mesInicio,
      response.actividad?.diaInicio,
    ),
    economicActivity: response.actividad?.ciuu ?? "",
    developmentCountry: response.actividad?.paisDesarrollo ?? "",
    taxpayerState: response.actividad?.estadoContrib ?? "",
    taxpayerCondition: response.actividad?.condicionContrib ?? "",
    taxSituation: response.actividad?.situacionTributaria ?? "",
    isRequiredUIF: response.actividad?.sujetoUif ?? "",
    complianceOfficer: response.actividad?.oficialCumplimiento ?? "",
    isInstitutionalInvestor: response.actividad?.esInversionista ?? "",
    riskLevel,
    knowledgeAboutStockMarket: shouldMapSafInvestorProfile
      ? sortedInvestorProfile[0]?.idRespuesta ?? ""
      : "",
    investorExperienceLevel: shouldMapSafInvestorProfile
      ? sortedInvestorProfile[1]?.idRespuesta ?? ""
      : "",
    liquidityImportance: shouldMapSafInvestorProfile
      ? sortedInvestorProfile[2]?.idRespuesta ?? ""
      : "",
    investmentPercentageOfNetWorth: shouldMapSafInvestorProfile
      ? sortedInvestorProfile[3]?.idRespuesta ?? ""
      : "",
    riskTolerance: shouldMapSafInvestorProfile
      ? sortedInvestorProfile[4]?.idRespuesta ?? ""
      : "",
    investmentHorizon: shouldMapSafInvestorProfile
      ? sortedInvestorProfile[5]?.idRespuesta ?? ""
      : "",
    names: response.contacto?.nombres ?? "",
    paternalSurname: response.contacto?.apePat ?? "",
    maternalSurname: response.contacto?.apeMat ?? "",
    email: response.contacto?.email ?? "",
    phoneNumberPersonal: response.contacto?.telefono ?? "",
  };
};

const mapProxy = (proxy: IApoderado) => {
  const ubigeo = parseUbigeo(proxy.ubigeo);
  const linkageState = buildLinkageState(proxy.parientes);

  return {
    secuentialCode: Number(proxy.codigoSecuencial ?? 0),
    company: "",
    documentType: proxy.tipoDoc ?? "",
    documentNumber: proxy.nroDoc ?? "",
    names: proxy.nombres ?? "",
    paternalSurname: proxy.apePat ?? "",
    maternalSurname: proxy.apeMat ?? "",
    gender: proxy.genero === "1" ? "F" : "M",
    maritalStatus: proxy.estadoCivil ?? "",
    birthDate: buildDate(proxy.anioNac, proxy.mesNac, proxy.diaNac),
    countryOfBirth: proxy.paisNac ?? "",
    nationality: proxy.nacionalidad ?? "",
    countryOfResidence: proxy.paisRes ?? "",
    department: ubigeo.department,
    province: ubigeo.province,
    district: ubigeo.district,
    address: proxy.direccion ?? "",
    nationalitySecond: proxy.nacionalidad2 ?? "",
    documentTypeSecondNationality: proxy.tipoDoc2 ?? "",
    documentNumberSecondNationality: proxy.nroDoc2 ?? "",
    phone: proxy.telefono ?? "",
    email: proxy.email ?? "",
    profession: proxy.profesion ?? "",
    occupation: proxy.ocupacion ?? "",
    charge: proxy.cargo ?? "",
    isPep: Boolean(proxy.institucion && proxy.cargoPep),
    chargePep: proxy.cargoPep ?? "",
    institutionPep: proxy.institucion ?? "",
    firmType: proxy.tipoFirma ?? "",
    inscriptionDatePower: buildDate(
      proxy.anioInscripcion,
      proxy.mesInscripcion,
      proxy.diaInscripcion,
    ),
    registrationNumber: proxy.nroPartidaRegistral ?? "",
    inscriptionCountryPower: proxy.paisInscripcion ?? "",
    ...linkageState,
  };
};

const mapShareholderNatural = (shareholder: IAccionista) => {
  const linkageState = buildLinkageState(shareholder.parientes);

  return {
    company: "",
    secuentialCode: Number(shareholder.id ?? shareholder.codSecuencia ?? 0),
    documentType: shareholder.tipoDoc ?? "",
    documentNumber: shareholder.nroDoc ?? "",
    paternalSurname: shareholder.apePat ?? "",
    maternalSurname: shareholder.apeMat ?? "",
    names: shareholder.nombres ?? "",
    gender: shareholder.genero ?? "",
    maritalStatus: shareholder.estadoCivil ?? "",
    birthDate: buildDate(
      shareholder.anioNac,
      shareholder.mesNac,
      shareholder.diaNac,
    ),
    countryOfBirth: shareholder.paisNac ?? "",
    nationality: shareholder.nacionalidad ?? "",
    countryOfResidence: shareholder.paisRes ?? "",
    address: shareholder.direccion ?? "",
    percentageCapital: shareholder.porcentaje ?? "",
    profession: shareholder.profesion ?? "",
    occupation: shareholder.ocupacion ?? "",
    charge: shareholder.cargo ?? "",
    centerWork: shareholder.centroLabores ?? "",
    relationshipWithLegalPerson: shareholder.codRelacionado ?? "",
    isPep: Boolean(shareholder.institucion && shareholder.cargoPep),
    chargePep: shareholder.cargoPep ?? "",
    institutionPep: shareholder.institucion ?? "",
    ...linkageState,
  };
};

const mapShareholderJuridical = (shareholder: IAccionista) => {
  const linkageState = buildLinkageState(shareholder.parientes);
  return {
    secuentialCode: Number(shareholder.id ?? shareholder.codSecuencia ?? 0),
    company: "",
    documentType: shareholder.tipoDoc ?? "",
    documentNumber: shareholder.nroDoc ?? "",
    businessName: shareholder.razonSocial ?? "",
    countryOfResidence: shareholder.paisRes ?? "",
    address: shareholder.direccion ?? "",
    constitutionCountry: shareholder.paisConstitucion ?? "",
    percentageCapital: shareholder.porcentaje ?? "",
    phoneNumber: shareholder.telefono ?? "",
    ...linkageState,
  };
};

const mapBeneficiary = (beneficiary: IBeneficiario) => {
  const linkageState = buildLinkageState(beneficiary.parientes);

  return {
    secuentialCode: Number(beneficiary.id ?? 0),
    company: "",
    documentType: beneficiary.tipoDoc ?? "",
    documentNumber: beneficiary.nroDoc ?? "",
    names: beneficiary.nombres ?? "",
    paternalSurname: beneficiary.apePat ?? "",
    maternalSurname: beneficiary.apeMat ?? "",
    birthDate: buildDate(
      beneficiary.anioNacimiento,
      beneficiary.mesNacimiento,
      beneficiary.diaNacimiento,
    ),
    nationality: beneficiary.nacionalidad ?? "",
    countryOfResidence: beneficiary.paisResidencia ?? "",
    address: beneficiary.direccionDomicilio ?? "",
    maritalStatus: beneficiary.estadoCivil ?? "",
    documentTypeSpouse: beneficiary.tipoDocCy ?? "",
    documentNumberSpouse: beneficiary.nroDocCy ?? "",
    namesSpouse: beneficiary.nombresCy ?? "",
    paternalSurnameSpouse: beneficiary.apePatCy ?? "",
    maternalSurnameSpouse: beneficiary.apeMatCy ?? "",
    birthDateSpouse: buildDate(
      beneficiary.anioNacimientoCy,
      beneficiary.mesNacimientoCy,
      beneficiary.diaNacimientoCy,
    ),
    maritalRegime: beneficiary.regPatrimonial ?? "",
    relationshipWithLegalPerson: beneficiary.codRelacionado ?? "",
    phone: beneficiary.telefono ?? "",
    email: beneficiary.email ?? "",
    beneficiaryType: beneficiary.tipoBeneficiario ?? "",
    isPep: Boolean(beneficiary.institucion && beneficiary.cargo),
    chargePep: beneficiary.cargo ?? "",
    institutionPep: beneficiary.institucion ?? "",
    ...linkageState,
  };
};

const mapBankData = (item: IBankingData, index: number) => ({
  financialEntity: item.banco ?? "",
  money: item.moneda ?? "",
  typeAcount: item.tipoCuenta ? `${item.tipoCuenta}-${item.cuentaDesc ?? ""}` : "",
  numberAccount: item.nroCuenta ?? "",
  cci: item.cci ?? "",
  secuentialCode: item.codSecuencial ?? String(index + 1),
  name: item.bancoDesc ?? "",
});

const ORIGIN_FUNDS_EXCLUDED_FIELDS = new Set(["descOtros", "flagCompletado"]);

const isEnabledOriginFund = (value: unknown) =>
  value === "1" || value === 1 || value === true;

const normalizeOperationText = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

const matchesOperationType = (
  originFundKey: string,
  operationType: keyof typeof OPERATION_TYPES,
) => {
  const operationLabel = normalizeOperationText(OPERATION_TYPES[operationType]);
  const originKey = normalizeOperationText(
    originFundKey.replace(/^ope/i, ""),
  );

  if (operationLabel === originKey) return true;

  return originKey
    .split(" ")
    .filter(Boolean)
    .some((word) => operationLabel.includes(word));
};

export const buildOperationsFromOriginFunds = (
  origenFondos: Record<string, unknown>,
  company?: string,
) => {
  const selected = Object.entries(OPERATION_TYPE_BY_ORIGIN_FUND_KEY).reduce<string[]>(
    (operations, [field, operationType]) => {
      if (
        isEnabledOriginFund(origenFondos[field]) &&
        matchesOperationType(field, operationType)
      ) {
        operations.push(operationType);
      }

      return operations;
    },
    [],
  );

  if (company === CompanyType.SAB && selected.length === 0) {
    return Object.keys(OPERATION_TYPES);
  }

  return selected;
};

export const formatOriginFundsToInvestmentSchema = (
  origenFondos?: Record<string, unknown> | null,
  company?: string,
) => {
  const formatted: Record<string, boolean | string | any[]> = {
    otherOriginFunds: "",
    declarationOriginFunds: true,
    confirmationRut: "",
    operations: [],
  };

  if (!origenFondos) return formatted;

  Object.entries(origenFondos).forEach(([field, value]) => {
    if (ORIGIN_FUNDS_EXCLUDED_FIELDS.has(field)) return;

    formatted[field] = isEnabledOriginFund(value);
  });

  const otherOriginFunds = String(origenFondos.descOtros ?? "");
  const hasOtherOriginFunds =
    isEnabledOriginFund(origenFondos.otros) || otherOriginFunds.trim() !== "";

  formatted.otros = hasOtherOriginFunds;
  formatted.otherOriginFunds = otherOriginFunds;
  formatted.declarationOriginFunds = true;
  formatted.operations = buildOperationsFromOriginFunds(origenFondos, company);

  return formatted;
};

const mapInvestorProfile = (response: IJuridicalDataResponse, company: string) => ({
  ...formatOriginFundsToInvestmentSchema(response.origenFondos, company),
  bankDataArr: (response.datosCuentaBancaria ?? []).map(mapBankData),
  codCavali: response.datosCuenta?.codCavali ?? "0",
});

export const mapJuridicalDataResponseToSchemas = (
  response: IJuridicalDataResponse,
): IJuridicalDataToSchemas => {
  const shareholderNatural = (response.accionistas ?? [])
    .filter((item) => item.tipoPersona === "1")
    .map(mapShareholderNatural);

  const shareholderJuridical = (response.accionistas ?? [])
    .filter((item) => item.tipoPersona === "2")
    .map(mapShareholderJuridical);

  return {
    isGeneralCompleted: response.completadoGeneral ?? false,
    currentOrder: response.ordenActual ?? 0,
    accountData: mapAccountData(response),
    holderData: mapHolderData(response),
    proxies: (response.apoderados ?? []).map(mapProxy),
    shareholders: {
      shareholderNatural,
      shareholderJuridical,
    },
    beneficiaries: (response.beneficiarios ?? []).map(mapBeneficiary),
    investorProfile: mapInvestorProfile(response, normalizeCompanyCode(response)) as any,
  };
};
