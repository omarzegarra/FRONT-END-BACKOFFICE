import { DocType } from "./enums";

export const NAMES_REGEX = /^[A-Za-zÁÉÍÓÚáéíóúÑñÜüÖö',-]+(?:\s[A-Za-zÁÉÍÓÚáéíóúÑñÜüÖö',-]+)*$/;

export const NUMBER_ONLY_REGEX = /^[0-9]+$/;
export const NAME_MIN_LENGTH = 2;
export const NAME_MAX_LENGTH = 35;

export const DOC_TYPE_LENGTH = {
	[DocType.DNI]: {
		length: 8,
	},
	[DocType.CE]: {
		min: 8,
		max: 12,
	},
	[DocType.RUC]: {
		length: 11,
	},
	[DocType.PASSPORT]: {
		min: 5,
		max: 12,
	},
};

export const DEFAULT_DOC_TYPE_MIN_LENGTH = 8;
export const DEFAULT_DOC_TYPE_MAX_LENGTH = 15;

export const IDENTITY_DOCUMENT_ALLOWED_EXTENSIONS = ["jpg", "png", "jpeg"]

export const IDENTITY_DOCUMENT_MAX_FILE_SIZE = 5242880; //5MB

export const PERU_PHONE_ISO_CODE = "+51";
export const PERU_PHONE_LENGTH = 12; // 9 + ISO
export const INTERNATIONAL_PHONE_MAX_LENGTH = 8; // 13 + ISO
export const ALPHANUMERIC_REGEX = /^[A-Za-z0-9]+$/;

export const DOC_RULES: Record<DocType, {
  regex?: RegExp;
  min?: number;
  max?: number;
  exact?: number;
  lengthMessage?: string;
  formatMessage?: string;
}> = {
  [DocType.DNI]: {
    regex: NUMBER_ONLY_REGEX,
    exact: DOC_TYPE_LENGTH[DocType.DNI].length,
    lengthMessage: `El D.N.I. debe tener ${DOC_TYPE_LENGTH[DocType.DNI].length} dígitos`,
    formatMessage: "El D.N.I. solo debe contener números",
  },
  [DocType.CE]: {
    regex: ALPHANUMERIC_REGEX,
    max: DOC_TYPE_LENGTH[DocType.CE].max,
    lengthMessage: `El C.E. debe tener como máximo ${DOC_TYPE_LENGTH[DocType.CE].max} caracteres`,
    formatMessage: "El C.E. solo debe contener caracteres alfanuméricos",
  },
  [DocType.PASSPORT]: {
    regex: ALPHANUMERIC_REGEX,
    max: DOC_TYPE_LENGTH[DocType.PASSPORT].max,
    lengthMessage: `El PASAPORTE debe tener como máximo ${DOC_TYPE_LENGTH[DocType.PASSPORT].max} caracteres`,
    formatMessage: "El PASAPORTE solo debe contener caracteres alfanuméricos",
  },
  [DocType.RUC]: {
    regex: NUMBER_ONLY_REGEX,
    exact: DOC_TYPE_LENGTH[DocType.RUC].length,
    lengthMessage: `El R.U.C. debe tener ${DOC_TYPE_LENGTH[DocType.RUC].length} dígitos`,
    formatMessage: "El R.U.C. solo debe contener números",
  },
  [DocType.OTHER_DOC]: {
    max: DEFAULT_DOC_TYPE_MAX_LENGTH,
    min: DEFAULT_DOC_TYPE_MIN_LENGTH,
    lengthMessage: `Debe tener entre ${DEFAULT_DOC_TYPE_MIN_LENGTH} y ${DEFAULT_DOC_TYPE_MAX_LENGTH} caracteres`,
  },
  [DocType.CEDULA_DIPLO]: {
    regex: ALPHANUMERIC_REGEX,
    max: 15, 
    lengthMessage: "La CED DIPLOM debe tener como máximo 15 caracteres",
    formatMessage: "La CED DIPLOM solo debe contener caracteres alfanuméricos",
  },
  [DocType.CEDULA_IDENT]: {
    regex: ALPHANUMERIC_REGEX,
    max: 12,
    lengthMessage: "La CEDULA IDENT debe tener como máximo 12 caracteres",
    formatMessage: "La CEDULA IDENT solo debe contener caracteres alfanuméricos",
  },
  [DocType.OTHER]: {
    max: DEFAULT_DOC_TYPE_MAX_LENGTH,
    min: DEFAULT_DOC_TYPE_MIN_LENGTH,
    lengthMessage: `Debe tener entre ${DEFAULT_DOC_TYPE_MIN_LENGTH} y ${DEFAULT_DOC_TYPE_MAX_LENGTH} caracteres`,
  },
};