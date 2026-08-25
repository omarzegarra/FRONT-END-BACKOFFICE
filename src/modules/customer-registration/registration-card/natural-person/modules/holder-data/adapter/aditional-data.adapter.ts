import { IParentVinculationDataBody, IRegisterAditionalDataBody } from "modules/customer-registration/interface/register-aditional-data.interface";
import { FormAdditionalDataSchema } from "../schema/form-aditonal-data.schema";
import { PersonalDataSchema } from "../schema/personal-data.schema";
import { ActionCard } from "modules/customer-registration/enum";

interface IRegisterAditionalDataAdapter {
  customerCode: string;
  data: FormAdditionalDataSchema;
  company: string;
  customer: PersonalDataSchema;
  actionCard: "register" | "update",
  userName : string;
}


const formatParentsData = (data: FormAdditionalDataSchema): IParentVinculationDataBody[] => {
  const clientId = 43319;

  const individuals = (data.arrayLinkageFamily ?? []).map(fam => ({
    relationCode: fam.relationshipType,
    relatedClientId: clientId,
    managementType: "C",
    personType: "1", // Persona natural
    documentNumber: fam.documentNumber,
    firstName: fam.firstName,
    maternoLastName: fam.maternalLastName,
    paternoLastName: fam.paternalLastName,
    vinculo: fam.relationshipType,
    tipoDocumentoPariente: fam.documentType,
  }));

  const companies = (data.arrayLinkageJuridical ?? []).map(jur => ({
    relationCode: "0",
    relatedClientId: clientId,
    managementType: "C",
    personType: "2", // Persona jurídica
    documentNumber: jur.ruc,
    companyName: jur.businessName,
    participacion: jur.participationPercentage,
    vinculo: jur.vinculation,
    tipoDocumentoPariente: "6",
  }));

  // typeLinkage:
  // 1 -> Solo familiares
  // 2 -> Solo empresas
  // 3 -> Ambos

  if (data.typeLinkage === "1") {
    return individuals;
  }

  if (data.typeLinkage === "2") {
    return companies;
  }

  if (data.typeLinkage === "3") {
    return [...individuals, ...companies];
  }

  return [];
};

export const formatAditionalDataAdapter = ({
  data,
  customerCode,
  company,
  customer,
  actionCard,
  userName
}: IRegisterAditionalDataAdapter): IRegisterAditionalDataBody => {
  const [year, month, day] = data.birthDate.split("-");
  const [yearSpouse, monthSpouse, daySpouse] =
    data.birthDateSpouse?.split("-") || [];

  return {
    registro: actionCard === "register" ? ActionCard.REGISTER : ActionCard.UPDATE,
    tipDoc: customer.docType,
    nroDoc: customer.docNumber,
    codCliente: customerCode,
    genero: data.gender,
    nac1: data.nationality,
    nac2: data.secondNationality,
    codPaisNac: data.birthCountry,
    anioNac: year,
    mesNac: month,
    diaNac: day,
    correo: "",
    nroCelular: "",
    estadoCivil: data.maritalStatus,
    tipoDocConyuge: data.docTypeSpouse ? data.docTypeSpouse : null,
    nroDocConyuge: data.docNumberSpouse ? data.docNumberSpouse : null,
    nombresConyuge: data.firstNameSpouse ? data.firstNameSpouse : null,
    apePatConyuge: data.paternalSurnameSpouse
      ? data.paternalSurnameSpouse
      : null,
    apeMatConyuge: data.maternalSurnameSpouse
      ? data.maternalSurnameSpouse
      : null,
    generoConyuge: data.genderSpouse ? data.genderSpouse : "",
    diaNacConyuge: daySpouse ? daySpouse : "",
    mesNacConyuge: monthSpouse ? monthSpouse : "",
    anioNacConyuge: yearSpouse ? yearSpouse : "",
    paisConyuge: data?.nationalitySpouse ?? "",
    codPaisResidenciaConyuge: data?.residenceCountrySpouse ?? "",
    codigoPaisNacimientoConyuge: data?.countryBornSpouse ?? "",
    empresa: company,
    numTin: data.tinNumber ? data.tinNumber : "",
    indicadorTin: data.tinIndicator ? data.tinIndicator : "",
    descMotivoTin: data.tinDescription ? data.tinDescription : "",
    tipoBeneficiario: data.beneficiary,
    beneficiarios: (data.arrayBeneficiary ?? []).map((item, index) => ({
      indiceBen: `${index + 1}`,
      tipoBen: "T",
      nombres: item.firstName,
      apePat: item.paternalSurname,
      apeMat: item.maternalSurname,
      tipoDoc: item.docType,
      nroDoc: item.docNumber,
    })),
    usuario: userName,
    pepConyugue: data.isPEP,
    parientesConyugue: data.isPEP === "1" ? formatParentsData(data) : [],
  };
};
