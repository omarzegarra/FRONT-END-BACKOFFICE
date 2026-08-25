import { IDocumentReniec, IDocumentReniecResponse } from "@global/interface/document-reniec.interface"

export const formatDocumentReniec = (data:IDocumentReniecResponse):IDocumentReniec => {
  console.log(data)
  return {
    number: data?.numero || "",
    fullName: data?.nombreCompleto || "",
    givenNames: data?.nombres || "",
    lastNameFather: data?.apellidoPaterno || "",
    lastNameMother: data?.apellidoMaterno || "",
    verificationCode: data?.codigoVerificacion || 0,
    birthDate: data?.fechaNacimiento || "",
    gender: data?.sexo ? data?.sexo.charAt(0) : "",
    maritalStatus: data?.estadoCivil ? data?.estadoCivil.charAt(0) : "",
    department: data?.ubigeoSunat ? data?.ubigeoSunat.substring(0, 2)  : "",
    province: data?.ubigeoSunat ? data?.ubigeoSunat.substring(0, 4) : "",
    district: data?.ubigeoSunat ? data?.ubigeoSunat : "",
    address: data?.direccion ? data?.direccion : "",
    fullAddress: data?.direccionCompleta || "",
    reniecUbigeo: data?.ubigeoReniec || "",
    sunatUbigeo: data?.ubigeoSunat || "",
    country: data ? "PE" : "",
  }
}
