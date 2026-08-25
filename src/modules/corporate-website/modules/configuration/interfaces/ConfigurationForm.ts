export interface ConfigurationSectionFormValues {
  [key: string]: unknown;
  id?: number;

  corporateDataVisible?: boolean;
  headerLogo?: string | null;
  footerLogo?: string | null;
  favicon?: string | null;
  availableLanguages?: string[];
  primaryColor?: string;
  secondaryColor?: string;

  showFacebook?: boolean;
  facebookUrl?: string;
  showInstagram?: boolean;
  instagramUrl?: string;
  showLinkedin?: boolean;
  linkedinUrl?: string;

  socialSeoVisible?: boolean;
  allowIndexing?: boolean;
  seoTitle?: string;
  seoDescription?: string;

  mapUrl?: string;

  contactFormVisible?: boolean;
  contactCompany?: string;
  contactTitle?: string;
  contactPhone?: string;
  contactWhatsapp?: string;
  contactAddress?: string;
  contactButtonText?: string;
  contactConfirmTitle?: string;
  contactConfirmText?: string;
  contactEmails?: string[];

  workFormVisible?: boolean;
  workFormId?: number;
  workTitle?: string;
  workButtonText?: string;
  workButtonUrl?: string;
  workImage?: string | null;
  workDescription?: string;
  workEmail1?: string;
  workEmail2?: string;

  corilFormVisible?: boolean;
  corilLogoVisible?: boolean;
  corilLogoUrl?: string | null;
}
