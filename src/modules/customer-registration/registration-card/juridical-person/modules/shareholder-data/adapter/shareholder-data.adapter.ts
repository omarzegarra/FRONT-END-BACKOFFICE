import {
  IRegisterShareholderBody,
} from "modules/customer-registration/interface/register-shareholder-data.interface";

import { ShareholderDataJuridicalSchema } from "../schema/shareholder-data-juridical.schema";
import { ShareholderDataNaturalSchema } from "../schema/shareholder-data-natural.schema";
import { formatDateDDMMYYYYString } from "@global/utils/formatDate";


export const buildShareholderPayload = ({
  data,
  tipoPersona,
  codigoCliente,
  codigoEmpresa,
  userName,
}: {
  data: ShareholderDataNaturalSchema | ShareholderDataJuridicalSchema;
  tipoPersona: "1" | "2";
  codigoCliente: string;
  codigoEmpresa: string;
  userName: string;
}): IRegisterShareholderBody => {
  if (tipoPersona === "1") {
    return mapNaturalToApi(data as ShareholderDataNaturalSchema, codigoCliente, codigoEmpresa, userName);
  }

  return mapJuridicalToApi(
    data as ShareholderDataJuridicalSchema,
    codigoCliente,
    codigoEmpresa,
    userName
  );
};


// ================== NATURAL ==================
const mapNaturalToApi = (
  data: ShareholderDataNaturalSchema,
  codigoCliente: string,
  codigoEmpresa: string,
  userName: string,
) => {
  const parientes = buildLinkage(data);

  return {
    codigoCliente,
    codigoEmpresa,
    tipoPersona: "1",
    secuencialRel: String(data.secuentialCode),
    codigoRelacionado: data.relationshipWithLegalPerson,

    tipoDoc: data.documentType,
    nroDoc: data.documentNumber,

    apePat: data.paternalSurname,
    apeMat: data.maternalSurname,
    nombres: data.names,

    estadoCivil: data.maritalStatus,
    fechNacimiento: formatDateDDMMYYYYString(data.birthDate),

    paisNacimiento: data.countryOfBirth,
    nacionalidad: data.nationality,
    paisResidencia: data.countryOfResidence,

    direccionResidencia: data.address,
    
    participacionPorcent: data.percentageCapital,
    
    profesion: data.profession || "",
    ocupacion: data.occupation || "",
    centroTrabajo: data.centerWork || "",
    cargo: data.charge || "",
    
    esPep: parientes.length > 0 ? "1" : "0",
    institucion: data.institutionPep || "",
    cargoPep: data.chargePep || "",
    genero: data.gender || "",

    email: "",
    telefono: "",
    distrito: "",

    razonSocial: "",
    paisConstitucion: "",

    parientes,
    usuario: userName,
  };
};


// ================== JURIDICA ==================
const mapJuridicalToApi = (
  data: ShareholderDataJuridicalSchema,
  codigoCliente: string,
  codigoEmpresa: string,
  userName: string,
) => {
  return {
    codigoCliente,
    codigoEmpresa,
    tipoPersona: "2",
    secuencialRel: String(data.secuentialCode),
    codigoRelacionado: "",

    tipoDoc: data.documentType,
    nroDoc: data.documentNumber,

    apePat: "",
    apeMat: "",
    nombres: "",

    estadoCivil: "",
    fechNacimiento: "",

    paisNacimiento: "",
    nacionalidad: "",
    paisResidencia: data.countryOfResidence,

    distrito: "",
    direccionResidencia: data.address,

    participacionPorcent: data.percentageCapital,

    profesion: "",
    ocupacion: "",
    centroTrabajo: "",
    cargo: "",

    esPep: "0",
    institucion: "",
    cargoPep: "",

    telefono: data.phoneNumber || "",
    email: "",

    razonSocial: data.businessName,
    paisConstitucion: data.constitutionCountry,

    parientes: [],
    usuario: userName,
  };
};


// ================== LINKAGE ==================
const buildLinkage = (data: ShareholderDataNaturalSchema) => {
  const family =
    data.hasFamilyLinkage && data.linkageFamily?.length
      ? data.linkageFamily.map((item) => ({
          relationCode: item.parent,
          relatedClientId: 43319,
          managementType: "R",
          personType: "1",
          vinculo: item.parent,

          tipoDocumento: item.documentType,
          numeroDocumento: item.documentNumber,

          apellidoPaterno: item.paternalSurname,
          apellidoMaterno: item.maternalSurname,
          nombres: item.names,
        }))
      : [];

  const juridical =
    data.hasJuridicalLinkage && data.linkageJuridical?.length
      ? data.linkageJuridical.map((item) => ({
          relationCode: "0",
          relatedClientId: 43319,
          managementType: "R",
          personType: "2",
          vinculo: "0",

          tipoDocumento: item.documentType,
          numeroDocumento: item.documentNumber,

          companyName: item.socialReason,
          participacion: String(item.percentage),
        }))
      : [];

  return [...family, ...juridical];
};


