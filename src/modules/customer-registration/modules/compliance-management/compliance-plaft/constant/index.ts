export const CUSTOMER_HOLDER_PERUVIAN = [
  {
    label: "Nombres y Apellidos",
    name: "fullName"
  },
  {
    label: "DNI",
    name: "document"
  },
  {
    label: "Estado Civil",
    name: "maritalStatus"
  }, 
  {
    label: "Género",
    name: "gender"
  },
  {
    label: "Fecha emisión DNI",
    name: "documentIssueDate"
  },
  {
    label: "Fecha vencimiento DNI",
    name: "documentExpirationDate"
  },
  {
    label: "Fecha de Nacimiento",
    name: "birthDate"
  }
];

export const CUSTOMER_HOLDER_FOREIGN = [
  {
    label: "Pasaporte",
    name: "document"
  },
  {
    label: "Nombres y Apellidos",
    name: "fullName"
  }, 
  {
    label: "Nacionalidad",
    name: "nationality"
  },
  {
    label: "Fecha emisión",
    name: "documentIssueDate"
  },
  {
    label: "Fecha vencimiento",
    name: "documentExpirationDate"
  },
  {
    label: "Fecha de Nacimiento",
    name: "birthDate"
  },
];

export const GOOGLE_INFORMATION = [
  {
    label: "Coincidencia con: Lavado de activos",
    name: "moneyLaunderingMatch",
    areFiles: false,
  },
  {
    label: "Enlaces",
    name: "moneyLaunderingPaths",
    parent: "moneyLaunderingMatch",
    areFiles: false
  },
  {
    label: "Detalles",
    name: "listLA",
    parent: "moneyLaunderingMatch",
    areFiles: true,
  },
  {
    label: "Coincidencia con: Denuncias",
    name: "complaintsMatch",
    areFiles: false,
  },
  {
    label: "Enlaces",
    name: "complaintsPaths",
    parent: "complaintsMatch",
    areFiles: false
  },
  {
    label: "Detalles",
    name: "listD",
    parent: "complaintsFilesMatch",
    areFiles: true
  },
  {
    label: "Coincidencia con: Corrupción",
    name: "corruptionMatch",
    areFiles: false
  }, 
  {
    label: "Enlaces",
    name: "corruptionPaths",
    parent: "corruptionMatch",
    areFiles: false
  },
  {
    label: "Detalles",
    name: "listC",
    parent: "corruptionMatch",
    areFiles: true
  }
];

export const INSPECTOR_INFORMATION = [
  {
    label: "¿Sale en Lista Alertada?",
    name: "alertedListExists",
  },
  {
    label: "Motivo",
    name: "reasonAlerted",
    parent: "alertedListExists"
  },
  {
    label: "Lista donde apareció",
    name: "alertedLists",
    parent: "alertedListExists"
  },
  {
    label: "¿Sale en Lista Alertada Propia?",
    name: "alertedOwnListExists",
  },
];

export const SENTINEL_INFORMATION = [
  {
    label: "Puntaje Nivel crediticio",
    name: "creditScore",
  },
  {
    label: "Calificación",
    name: "rating",    
  },
];

export const REGIMEN_INFORMATION = [
  {
    label: "Régimen",
    name: "regLaboral",
  },
  {
    label: "Estado",
    name: "regLaboralStatus",    
  },
];
