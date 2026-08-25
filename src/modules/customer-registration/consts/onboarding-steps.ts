import { BASE_INTRANET } from "@global/constants/enums";
import { BaseStep } from "../interface/onboarding-steps.interface";
import {
  JuridicalPersonStep,
  NaturalPersonStep,
  PatrimonyPersonStep,
} from "./enum";

export const ONBOARDING_NATURAL_PERSON_STEPS: Record<
  NaturalPersonStep,
  BaseStep
> = {
  [NaturalPersonStep.PERSONAL_DATA]: {
    path: `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/registro-persona/datos-titular/datos-generales/`,
    isCompleted: false,
    storeName: "general-data-person-store",
    title: "Datos", //1
  },
  [NaturalPersonStep.DOCUMENT_DATA]: {
    path: `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/registro-persona/documento-identidad/`,
    isCompleted: false,
    storeName: "identity-document-store",
    title: "Datos", //2
  },
  [NaturalPersonStep.ADDITIONAL_DATA]: {
    path: `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/registro-persona/datos-titular/datos-adicionales/`,
    isCompleted: false,
    storeName: "aditional-data-person-store",
    title: "Datos", //3
  },
  // [NaturalPersonStep.HOME_ADDRESS]: {
  //   path: `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/registro-persona/datos-domicilio/`,
  //   isCompleted: false,
  //   storeName: "adddress-data-store",
  //   title: "Datos del Domicilio"
  // },
  [NaturalPersonStep.VINCULATION_DATA]: {
    path: `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/registro-persona/datos-vinculacion/`,
    isCompleted: false,
    storeName: "linkage-data-store",
    title: "Datos", //4
  },
  [NaturalPersonStep.WORK_INFO]: {
    path: `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/registro-persona/datos-laborales/`,
    isCompleted: false,
    storeName: "employment-data-store",
    title: "Datos Laborales", //5
  },
  [NaturalPersonStep.AUTHORIZED_DATA]: {
    path: `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/registro-persona/datos-apoderado-natural/`,
    isCompleted: false,
    storeName: "proxy-data-natural-store",
    title: "Datos del Apoderado",
    shouldShow: "useValidationAuthorizedData", //6
  },
  [NaturalPersonStep.BANK_DATA]: {
    path: `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/registro-persona/datos-bancarios/`,
    isCompleted: false,
    storeName: "bank-data-store",
    title: "Datos Bancarios", //7
  },
  [NaturalPersonStep.INVESTOR_PROFILE]: {
    path: `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/registro-persona/perfil-inversionista-natural/`,
    isCompleted: false,
    storeName: "natural-investor-profile-store",
    title: "Perfil de Inversionista",
    shouldShow: "useValidationInvestorProfile", //8
  },
  [NaturalPersonStep.SOURCE_OF_FUNDS]: {
    path: `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/registro-persona/declaracion-origen-fondos/`,
    isCompleted: false,
    storeName: "statement-source-funds-data-store",
    title: "Declaración de Origen de Fondos", //9
  },
  [NaturalPersonStep.EXTRA_CARD]: {
    path: `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/registro-persona/datos-extra-ficha/`,
    isCompleted: false,
    storeName: "extra-card-data-store",
    title: "Datos extra de la ficha",
    shouldShow: "useValidationExtraCardData", //10
  }
};

export const ONBOARDING_JURIDICAL_PERSON_STEPS: Record<
  JuridicalPersonStep,
  BaseStep
> = {
  [JuridicalPersonStep.PERSONAL_DATA_JURIDICAL]: {
    path: `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/registro-persona/datos-generales-juridica/`,
    isCompleted: false,
    storeName: "general-data-juridical-store",
    title: "Datos del titular",
  },
   [JuridicalPersonStep.AUTHORIZED_DATA_JURIDICAL]: {
    path: `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/registro-persona/datos-apoderado-juridica/`,
    isCompleted: false,
    storeName: "proxy-data-juridical-store",
    title: "Apoderados y gerente general",
  },
  [JuridicalPersonStep.REGISTER_SHAREHOLDER]: {
    path: `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/registro-persona/datos-accionista-juridica/`,
    isCompleted: false,
    storeName: "shareholder-juridica-store",
    title: "Accionistas y directores",
  },
  [JuridicalPersonStep.REGISTER_BENEFICIARY]: {
    path: `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/registro-persona/datos-beneficiario-juridica/`,
    isCompleted: false,
    storeName: "beneficiary-juridica-data-store",
    title: "Beneficiarios",
  },
  [JuridicalPersonStep.INVESTOR_PROFILE]: {
    path: `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/registro-persona/datos-inversionista-juridica/`,
    isCompleted: false,
    storeName: "investor-juridical-data-store",
    title: "Datos de inversión",
  },
  [JuridicalPersonStep.MULTIPLE_COMPANY]: {
    path: `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/registro-persona/datos-inversionista-juridica/multi-empresa/`,
    isCompleted: false,
    storeName: "multiple-company-data-store",
    title: "Multiple empresa",
    shouldShow: "useValidationMultipleCompany",
  },
  [JuridicalPersonStep.ATTACHED_DOCUMENTS]: {
    path: `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/registro-persona/documentos-juridica/`,
    isCompleted: false,
    storeName: "affidavits-data-store",
    title: "Documentos",
  },
};

export const ONBOARDING_PATRIMONY_STEPS: Record<PatrimonyPersonStep, BaseStep> =
  {
    [PatrimonyPersonStep.PERSONAL_DATA_PATRIMONY]: {
      path: `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/registro-persona/datos-identificacion-patrimonio/`,
      isCompleted: false,
      storeName: "general-data-person-store",
      title: "Identificación del cliente", //1
    },
    [PatrimonyPersonStep.CONTACT_DATA_PATRIMONY]: {
      path: `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/registro-persona/datos-contacto/`,
      isCompleted: false,
      storeName: "general-data-person-store",
      title: "Datos del Contacto", //2
    },
    [PatrimonyPersonStep.ACTIVITY_DATA_PATRIMONY]: {
      path: `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/registro-persona/datos-actividad/`,
      isCompleted: false,
      storeName: "general-data-person-store",
      title: "Actividad del cliente", //3
    },
    [PatrimonyPersonStep.BENEFICIARY_DATA_PATRIMONY]: {
      path: `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/registro-persona/beneficiarios-patrimonio/`,
      isCompleted: false,
      storeName: "general-data-person-store",
      title: "Beneficiarios", //4
    },
    [PatrimonyPersonStep.VINCULATION_DATA_PATRIMONY]: {
      path: `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/registro-persona/datos-vinculacion-patrimonio/`,
      isCompleted: false,
      storeName: "general-data-person-store",
      title: "Vinculacion con el grupo Coril", //5
    },
    [PatrimonyPersonStep.SOURCE_OF_FUNDS_PATRIMONY]: {
      path: `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/registro-persona/datos-origen-fondos/`,
      isCompleted: false,
      storeName: "general-data-person-store",
      title: "Origen de Fondos", //6
    },
    [PatrimonyPersonStep.DOCUMENT_REMISSION_PATRIMONY]: {
      path: `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/registro-persona/remision-documentos/`,
      isCompleted: false,
      storeName: "general-data-person-store",
      title: "Remisión de documentos", //7
    },
    [PatrimonyPersonStep.AUTHORIZED_DATA_PATRIMONY]: {
      path: `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/registro-persona/datos-apoderados-fondo-patrimonio/`,
      isCompleted: false,
      storeName: "general-data-person-store",
      title: "Apoderados del Cliente", //8
    },
    [PatrimonyPersonStep.CUSTOMER_RELATIONS_PATRIMONY]: {
      path: `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/registro-persona/relaciones-cliente/`,
      isCompleted: false,
      storeName: "general-data-person-store",
      title: "Relacionados al cliente", //9
    },
    [PatrimonyPersonStep.INVESTMENT_PROFILE_PATRIMONY]: {
      path: `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/registro-persona/perfil-inversionista-patrimonio/`,
      isCompleted: false,
      storeName: "general-data-person-store",
      title: "Perfil del inversionista", //10
    },
  };
