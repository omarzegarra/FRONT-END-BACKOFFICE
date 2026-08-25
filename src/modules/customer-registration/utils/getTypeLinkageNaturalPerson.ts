import { DatosVinculacion } from "../interface/response/natural-data-response.interface";

export const getTypeLinkageNaturalPerson = (data: DatosVinculacion) => {
  const parientes = data?.parientes ?? [];

  const arrayLinkageFamily = parientes
    .filter(p => p.personType === "1")
    .map(p => ({
      documentType: p.tipoDocumento ?? "",
      documentNumber: p.documentNumber ?? "",
      firstName: p.firstName ?? "",
      paternalLastName: p.paternoLastName ?? "",
      maternalLastName: p.maternoLastName ?? "",
      relationshipType: p.relationCode ?? "",
    }));

  const arrayLinkageJuridical = parientes
    .filter(p => p.personType === "2")
    .map(p => ({
      ruc: p.documentNumber ?? "",
      businessName: p.companyName ?? "",
      participationPercentage: p.percentage ?? "",
      vinculation: p.vinculo ?? "",
    }));
  console.log(parientes)
  console.log(arrayLinkageFamily)
  return {
    arrayLinkageFamily,
    arrayLinkageJuridical,
  };
};
