import { CompanyType } from "@global/constants/enums";

const ACCOUNT_TYPES_WITH_PARTNERS_LABEL = ["04", "08"];

export const shouldUsePartnersLabel = (
  company?: string,
  accountType?: string,
) =>
  company === CompanyType.ST &&
  ACCOUNT_TYPES_WITH_PARTNERS_LABEL.includes(accountType ?? "");

export const getShareholderStepTitle = (
  company?: string,
  accountType?: string,
) =>
  shouldUsePartnersLabel(company, accountType)
    ? "Socios"
    : "Accionistas y directores";

export const getShareholderModuleLabels = (
  company?: string,
  accountType?: string,
) => {
  if (shouldUsePartnersLabel(company, accountType)) {
    return {
      title: "Socios",
      description:
        "Registra a los socios de la empresa. Puedes agregar socios naturales, jurídicas o ambas.",
      addButton: "Agregar Socio",
      addModalTitle: "Agregar socio",
      addModalDescription:
        "Selecciona el tipo de socio para mostrar el formulario correspondiente.",
      naturalTitle: "Socios Naturales",
      juridicalTitle: "Socios Jurídicos",
      naturalItemTitle: "Socio Natural",
      juridicalItemTitle: "Socio Jurídico",
      deleteNaturalTitle: "Eliminar socio natural",
      deleteJuridicalTitle: "Eliminar socio jurídico",
      deleteDescription:
        "Estas seguro de que deseas eliminar este socio? Esta accion no se puede deshacer.",
      deleteButton: "Eliminar Socio",
      modalNaturalOption: "Socio Natural",
      modalJuridicalOption: "Socio Jurídico",
      maxParticipationError:
        "No se puede agregar mas socios. La participacion total llego al 100%.",
    };
  }

  return {
    title: "Accionistas",
    description:
      "Registra a los accionistas de la empresa. Puedes agregar accionistas naturales, jurídicas o ambas.",
    addButton: "Agregar Accionista",
    addModalTitle: "Agregar accionista",
    addModalDescription:
      "Selecciona el tipo de accionista para mostrar el formulario correspondiente.",
    naturalTitle: "Accionistas Naturales",
    juridicalTitle: "Accionistas Jurídicos",
    naturalItemTitle: "Accionista Natural",
    juridicalItemTitle: "Accionista Jurídico",
    deleteNaturalTitle: "Eliminar accionista natural",
    deleteJuridicalTitle: "Eliminar accionista jurídico",
    deleteDescription:
      "Estas seguro de que deseas eliminar este accionista? Esta accion no se puede deshacer.",
    deleteButton: "Eliminar Accionista",
    modalNaturalOption: "Accionista Natural",
    modalJuridicalOption: "Accionista Jurídico",
    maxParticipationError:
      "No se puede agregar mas accionistas. La participacion total llego al 100%.",
  };
};
