import { IRegisterJuridicalProxyDataBody, Pariente } from "modules/customer-registration/interface/register-juridical-proxy-data.interface";
import { formatDateDDMMYYYYString } from "@global/utils/formatDate";
import { ProxyDataForm } from "../schemas/proxy.schema";
import { LinkAgeFamily } from "../schemas/linkage-family.schema";
import { LinkageJuridical } from "../schemas/linkage-juridical.schema";

interface IFormatJuridicalProxyDataAdapter {
  clientCode: string;
  companyCode: string;
  proxies: ProxyDataForm;
  userName: string;
}

export const formatJuridicalProxyDataAdapter = ({ clientCode, companyCode, proxies, userName }: IFormatJuridicalProxyDataAdapter): IRegisterJuridicalProxyDataBody => {
  const data = { clientCode, companyCode, proxies, userName };
  const parientes: Pariente[] = [];

  if (data.proxies.hasFamilyLinkage && data.proxies.linkageFamily) {
    data.proxies.linkageFamily.forEach((fam: LinkAgeFamily) => {
      parientes.push({
        relationCode: fam.parent,
        relatedClientId: 43319,
        managementType: "A",
        personType: "1",
        vinculo: fam.parent,
        tipoDocumento: fam.documentType,
        numeroDocumento: fam.documentNumber,
        apellidoPaterno: fam.paternalSurname,
        apellidoMaterno: fam.maternalSurname,
        nombres: fam.names,
      });
    });
  }

  if (data.proxies.hasJuridicalLinkage && data.proxies.linkageJuridical) {
    data.proxies.linkageJuridical.forEach((jur: LinkageJuridical) => {
      parientes.push({
        relationCode: "0",
        relatedClientId: 43319,
        managementType: "A",
        personType: "2",
        vinculo: "0",
        companyName: jur.socialReason,
        tipoDocumento: jur.documentType,
        numeroDocumento: jur.documentNumber,
        participacion: jur.percentage.toString(),
      });
    });
  }
    return {
      codigoCliente: data.clientCode,
      codigoEmpresa: data.companyCode,
      apeMat: data.proxies.maternalSurname,
      apePat: data.proxies.paternalSurname,
      direccionDomic: data.proxies.address,
      email: data.proxies.email,
      nombres: data.proxies.names,
      nroDoc: data.proxies.documentNumber,
      fechaNac: formatDateDDMMYYYYString(data.proxies.birthDate),
      genero: data.proxies.gender === "M" ? "2" : "1",
      nacionalidad: data.proxies.nationality,
      paisNac: data.proxies.countryOfBirth,
      paisResidencia: data.proxies.countryOfResidence,
      telefono: data.proxies.phone,
      tipoDoc: data.proxies.documentType,
      ubigeo: data.proxies.district,
      estadoCivil: data.proxies.maritalStatus,
      tipoFirmaPoder: data.proxies.firmType,
      paisInscripcionPoder: data.proxies.inscriptionCountryPower,
      fechaInscripcionPoder: formatDateDDMMYYYYString(data.proxies.inscriptionDatePower),
      nroPartidaRegistralPoder: data.proxies.registrationNumber,
      nacionalidad2: data.proxies.nationalitySecond ?? "",
      tipoDoc2: data.proxies.documentTypeSecondNationality ?? "",
      nroDoc2: data.proxies.documentNumberSecondNationality ?? "",
      otraNacionalidad: data.proxies.nationalitySecond ? "1" : "0",
      esPep: (data.proxies.hasFamilyLinkage || data.proxies.hasJuridicalLinkage || data.proxies.isPep) ? "1" : "0",
      codSecuencial: String(data.proxies.secuentialCode),
      profesion: data.proxies.profession ? data.proxies.profession : "0",
      ocupacion: data.proxies.occupation ? data.proxies.occupation : "0",
      cargo: data.proxies.charge ? data.proxies.charge : "0",
      parientes: parientes,
      cargoPep: data.proxies.chargePep ?? "",
      institucion: data.proxies.institutionPep ?? "",
      usuario: data.userName,
    };
};