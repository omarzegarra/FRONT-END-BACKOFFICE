import {
  ICustomerJuridicalInformationResponse,
  PersonaEvaluada,
  ResultadoClienteJuridical,
} from "../../../interface/customer-juridical-information.interface";
import {
  BeneficiaryRequirement,
  RequirementField,
  RequirementSection,
} from "./types";

const DOCUMENT_TYPE_CODES = {
  DNI: "1",
  FOREIGN_CARD: "3",
  PASSPORT: "5",
  DIPLOMATIC_ID: "7",
  ID_CARD: "8",
  RUC: "6",
};

type CustomerResult = ResultadoClienteJuridical & {
  pais?: string;
};

type CustomerAnalysisItem = PersonaEvaluada;

const getValue = (value?: string | number | null) => {
  if (value === null || value === undefined || value === "") return "-";
  return String(value);
};

const formatDate = (value?: string | null) => {
  if (!value) return "-";
  const [year, month, day] = value.split("-");

  if (!year || !month || !day) return value;

  return `${day}/${month}/${year}`;
};

const yesNo = (value?: boolean) => (value ? "Si" : "No");

const getLinks = (links?: string[]) => links?.filter(Boolean) ?? [];

const normalizeDocumentLabel = (value?: string) => {
  const label = getValue(value);

  if (label === "D.N.I.") return "DNI";

  return label;
};

const isTaxIdDocument = (documentTypeCode?: string) =>
  [
    DOCUMENT_TYPE_CODES.PASSPORT,
    DOCUMENT_TYPE_CODES.DIPLOMATIC_ID,
    DOCUMENT_TYPE_CODES.ID_CARD,
  ].includes(documentTypeCode ?? "");

const isForeignCardDocument = (documentTypeCode?: string) =>
  documentTypeCode === DOCUMENT_TYPE_CODES.FOREIGN_CARD;

const JURIDICAL_DOCUMENT_TYPE_CODES = ["4", DOCUMENT_TYPE_CODES.RUC];

const isJuridicalDocument = (documentTypeCode?: string) =>
  JURIDICAL_DOCUMENT_TYPE_CODES.includes(documentTypeCode ?? "");

const buildGoogleFields = (
  result?: CustomerResult["buscadorResultado"],
): RequirementField[] => [
  {
    label: "Coincidencia con: Lavado de activos",
    value: yesNo(result?.coicidenciaLavadoActivo),
  },
  {
    label: "Enlace",
    value: getLinks(result?.rutasEncontradasLA),
    colSpan: "md:col-span-2",
  },
  {
    label: "Coincidencia con: Denuncias",
    value: yesNo(result?.coicidenciaDenuncias),
  },
  {
    label: "Enlace",
    value: getLinks(result?.rutasEncontradasD),
    colSpan: "md:col-span-2",
  },
  {
    label: "Coincidencia con: Corrupción",
    value: yesNo(result?.coicidenciaCorrupcion),
  },
  {
    label: "Enlace",
    value: getLinks(result?.rutasEncontradasC),
    colSpan: "md:col-span-2",
  },
];

const buildInspektorFields = (
  result?: CustomerResult["inspectorResultado"],
  hasConflict = false,
): RequirementField[] => [
  {
    label: "Sale en Lista Alertada?",
    value: yesNo(result?.existeListaAlertada),
    coincidence: hasConflict,
  },
  {
    label: "Motivo",
    value: result?.listaAlertadas?.length ? "Lista alertada" : "-",
    coincidence: hasConflict,
  },
  {
    label: "Lista donde apareció",
    value: result?.listaAlertadas?.length ? "Inspektor" : "-",
    coincidence: hasConflict,
  },
  {
    label: "¿Sale en Lista Alertada Propia?",
    value: yesNo(result?.listaAlertadas?.some((item) => item.idGrupoLista === "8")),
    coincidence: result?.listaAlertadas?.some((item) => item.idGrupoLista === "8") ?? false,
  },
];

const buildSentinelFields = (
  result?: CustomerResult["sentinelResultado"],
): RequirementField[] => [
  {
    label: "Puntaje Nivel crediticio",
    value: getValue(result?.puntajeNivelCrediticio),
  },
  {
    label: "Calificación",
    value: getValue(result?.calificacion),
    colSpan: "md:col-span-2",
  },
];

const buildCommonNaturalFields = (
  result: CustomerResult,
): RequirementField[] => [
  {
    label: "Nombres y apellidos",
    value: getValue(result.datosPersonales?.nombresApellidos),
    colSpan: "md:col-span-2",
  },
  {
    label: "Tipo de documento",
    value: normalizeDocumentLabel(result.descripcionTipoDoc),
  },
  {
    label: "Número de documento",
    value: getValue(result.datosPersonales?.documento),
  },
];

const buildNaturalIdentitySection = (
  result: CustomerResult,
): RequirementSection => {
  const documentType = result.tipoDocumento;
  const commonFields = buildCommonNaturalFields(result);

  if (documentType === DOCUMENT_TYPE_CODES.DNI && !result.extranjero) {
    return {
      title: "RENIEC",
      fields: [
        ...commonFields,
        {
          label: "Estado civil",
          value: getValue(result.datosPersonales?.estadoCivil),
        },
        { label: "Género", value: getValue(result.datosPersonales?.genero) },
        {
          label: "Fecha de nacimiento",
          value: formatDate(result.datosPersonales?.fechaNacimiento),
          hasCalendar: true,
        },
      ],
    };
  }

  if (
    isForeignCardDocument(documentType) ||
    (result.extranjero && !isTaxIdDocument(documentType))
  ) {
    return {
      title: "MIGRACIONES",
      fields: [
        ...commonFields,
        {
          label: "Nacionalidad",
          value: getValue(result.datosPersonales?.nacionalidad),
        },
        {
          label: "Fecha de nacimiento",
          value: formatDate(result.datosPersonales?.fechaNacimiento),
          hasCalendar: true,
        },
        {
          label: "Fecha de emisión",
          value: formatDate(result.datosPersonales?.fechaEmisionDocumento),
          hasCalendar: true,
        },
        {
          label: "Fecha de caducidad",
          value: formatDate(result.datosPersonales?.fechaVencimientoDocumento),
          hasCalendar: true,
        },
      ],
    };
  }

  return {
    title: "IDENTIFICACIÓN FISCAL (TAX-ID)",
    fields: [
      ...commonFields,
      {
        label: "Nacionalidad",
        value: getValue(result.datosPersonales?.nacionalidad),
      },
      {
        label: "Fecha de nacimiento",
        value: formatDate(result.datosPersonales?.fechaNacimiento),
        hasCalendar: true,
      },
    ],
  };
};

const buildNaturalCard = (
  item: CustomerAnalysisItem,
  title: string,
  expanded = false,
): BeneficiaryRequirement => {
  const result = item.resultadoCliente;
  const includeSentinel = !isTaxIdDocument(result.tipoDocumento);
  const hasConflict = result.datosPersonales?.conflictoPep === true;

  return {
    title,
    expanded,
    hasConflict,
    identitySection: buildNaturalIdentitySection(result),
    sections: [
      { title: "GOOGLE", fields: buildGoogleFields(result.buscadorResultado) },
      {
        title: "INSPEKTOR",
        fields: buildInspektorFields(result.inspectorResultado, hasConflict),
        hasConflict,
      },
      ...(includeSentinel
        ? [
            {
              title: "SENTINEL",
              fields: buildSentinelFields(result.sentinelResultado),
            },
          ]
        : []),
    ],
  };
};

const buildSunatFields = (result: CustomerResult): RequirementField[] => [
  {
    label: "Tipo de documento",
    value: normalizeDocumentLabel(result.descripcionTipoDoc),
  },
  {
    label: "Número de documento",
    value: getValue(result.datosPersonales?.documento),
  },
  {
    label: "Denominación o razón social",
    value: getValue(result.datosPersonales?.nombresApellidos),
  },
  {
    label: "Nombre comercial",
    value: getValue(result.datosPersonales?.nombreComercial),
  },
  {
    label: "Fecha de inscripción",
    value: formatDate(
      result?.datosPersonales?.fechaInscripcion || result?.fechaInscripcion,
    ),
    hasCalendar: true,
  },
  {
    label: "Fecha de inicio de actividades",
    value: formatDate(
      result?.datosPersonales?.fechaIniActividades ||
        result?.fechaIniActividades,
    ),
    hasCalendar: true,
  },
  { label: "Estado de contribuyente", value: getValue(result?.datosPersonales?.estadoContribuyente || result?.estadoContribuyente)},
  { label: "Condición del contribuyente", value: getValue(result?.datosPersonales?.condicionContribuyente || result?.condicionContribuyente)},
  { label: "Departamento", value: getValue(result?.datosPersonales?.departamento),  },
  { label: "Provincia", value: getValue(result?.datosPersonales?.provincia),},
  { label: "Distrito", value: getValue(result?.datosPersonales?.distrito), },
  { label: "Dirección", value: getValue(result?.datosPersonales?.direccion), },
  {
    label: "Sistema emisión de comprobante",
    value: getValue(result.datosPersonales?.sistemaEmisionComprobante),
  },
  {
    label: "Actividad comercio exterior",
    value: getValue(result.datosPersonales?.actividadComercioExterior),
  },
  {
    label: "Sistema contabilidad",
    value: getValue(result.datosPersonales?.sistemaContabilidad),
  },
  {
    label: "Actividad económica principal",
    value: getValue(
      [
        result.datosPersonales?.ciiuActEconomica,
        result.datosPersonales?.actividadEconomica || result.actividadEconomica,
      ]
        .filter(Boolean)
        .join(" - "),
    ),
  },
  {
    label: "Actividad económica secundaria",
    value: getSecondaryActivities(result),
  },
];

const getSecondaryActivities = (result: CustomerResult): string => {
  const activities = result.datosPersonales?.actividadesEconomicasSecundarias;

  if (Array.isArray(activities) && activities.length > 0) {
    return getValue(activities.filter(Boolean).join(", "));
  }

  return getValue(
    [
      result.datosPersonales?.ciiuActEconomicaSecundaria,
      result.datosPersonales?.actividadEconomicaSecundaria,
    ]
      .filter(Boolean)
      .join(" - "),
  );
};

const isPeruvianJuridical = (result: CustomerResult) =>
  result.pais === "PE" ||
  result.tipoDocumento === DOCUMENT_TYPE_CODES.RUC ||
  result.datosPersonales?.nacionalidad?.toUpperCase() === "PERU";

const buildJuridicalTaxIdFields = (
  result: CustomerResult,
): RequirementField[] => [
  {
    label: "Tipo de documento",
    value: normalizeDocumentLabel(result.descripcionTipoDoc),
  },
  {
    label: "Número de documento",
    value: getValue(result.datosPersonales?.documento),
  },
  {
    label: "Denominación o razón social",
    value: getValue(result.datosPersonales?.nombresApellidos),
    colSpan: "md:col-span-2",
  },
  {
    label: "País de constitución",
    value: getValue(result.datosPersonales?.nacionalidad),
  },
  {
    label: "Fecha de constitución",
    value: formatDate(result.datosPersonales?.fechaNacimiento),
    hasCalendar: true,
  },
  {
    label: "N° de partida registral",
    value: getValue(result.datosPersonales?.partidaRegistral),
  },
  {
    label: "País de inscripción",
    value: getValue(result.datosPersonales?.paisInscripcion),
  },
  {
    label: "Dirección",
    value: getValue(result.datosPersonales?.direccion),
    colSpan: "md:col-span-2",
  },
  {
    label: "Correo corporativo",
    value: getValue(result.datosPersonales?.correoCorporativo),
  },
  {
    label: "Fijo / celular",
    value: getValue(result.datosPersonales?.celular),
  },
];

const buildJuridicalIdentitySection = (
  result: CustomerResult,
  isHolder = false,
): RequirementSection => {
  if (result.tipoDocumento === "4" && !isHolder) {
    return {
      title: "IDENTIFICACIÓN FISCAL (TAX-ID)",
      fields: [
        {
          label: "Tipo de documento",
          value: normalizeDocumentLabel(result.descripcionTipoDoc),
        },
        {
          label: "Número de documento",
          value: getValue(result.datosPersonales?.documento),
        },
        {
          label: "Denominación o razón social",
          value: getValue(result.datosPersonales?.nombresApellidos),
          colSpan: "md:col-span-2",
        },
        {
          label: "País de constitución",
          value: getValue(result.datosPersonales?.nacionalidad),
        },
      ],
    };
  }

  if (isPeruvianJuridical(result)) {
    return {
      title: "SUNAT",
      fields: buildSunatFields(result),
    };
  }

  return {
    title: "IDENTIFICACIÓN FISCAL (TAX-ID)",
    fields: buildJuridicalTaxIdFields(result),
  };
};

const buildJuridicalCard = (
  item: CustomerAnalysisItem,
  title: string,
  expanded = false,
): BeneficiaryRequirement => {
  const result = item.resultadoCliente;
  const includeSentinel = isPeruvianJuridical(result);
  const hasConflict = result.datosPersonales?.conflictoPep === true;

  return {
    title,
    expanded,
    hasConflict,
    identitySection: buildJuridicalIdentitySection(result),
    sections: [
      { title: "GOOGLE", fields: buildGoogleFields(result.buscadorResultado) },
      {
        title: "INSPEKTOR",
        fields: buildInspektorFields(result.inspectorResultado, hasConflict),
        hasConflict,
      },
      ...(includeSentinel
        ? [
            {
              title: "SENTINEL",
              fields: buildSentinelFields(result.sentinelResultado),
            },
          ]
        : []),
    ],
  };
};

export const buildRequirementsPlaftJuridicalData = (
  analysis: ICustomerJuridicalInformationResponse,
) => {
  const titularPersona = analysis.titularPersona;
  const holder = titularPersona.resultadoCliente;
  const holderHasConflict = holder.datosPersonales?.conflictoPep === true;
  const holderIsPeruvian = isPeruvianJuridical(holder);

  const relacionados = titularPersona.relacionados ?? [];
  const naturalRelated = relacionados.filter(
    (item) => !isJuridicalDocument(item.resultadoCliente?.tipoDocumento),
  );
  const juridicalRelated = [
    ...(titularPersona.relacionadosJuridicos ?? []),
    ...relacionados.filter((item) =>
      isJuridicalDocument(item.resultadoCliente?.tipoDocumento),
    ),
  ];

  return {
    customerCode: getValue(holder.datosPersonales?.documento),
    customerName: analysis.nombreCuenta,
    holderSections: [
      buildJuridicalIdentitySection(holder, true),
      {
        title: "RÉGIMEN",
        fields: [
          { label: "Régimen", value: getValue(holder.regLaboral) },
          { label: "Estado", value: getValue(holder.regLaboralStatus) },
        ],
      },
      { title: "GOOGLE", fields: buildGoogleFields(holder.buscadorResultado) },
      {
        title: "INSPEKTOR",
        fields: buildInspektorFields(holder.inspectorResultado, holderHasConflict),
        hasConflict: holderHasConflict,
      },
      ...(holderIsPeruvian
        ? [
            {
              title: "SENTINEL",
              fields: buildSentinelFields(holder.sentinelResultado),
            },
          ]
        : []),
    ] satisfies RequirementSection[],
    holderHasConflict,
    beneficiaries: (titularPersona.beneficiarios ?? []).map((item, index) =>
      buildNaturalCard(item, `Beneficiario ${index + 1}`, index === 0),
    ),
    relatedNatural: naturalRelated.map((item, index) =>
      buildNaturalCard(item, `Vinculado ${index + 1}`, index === 0),
    ),
    relatedJuridical: juridicalRelated.map((item, index) =>
      buildJuridicalCard(item, `Vinculado ${index + 1}`, index === 0),
    ),
    representatives: (titularPersona.apoderados ?? []).map((item, index) =>
      buildNaturalCard(item, `Representante ${index + 1}`, index === 0),
    ),
    collapsedSections: [],
  };
};
