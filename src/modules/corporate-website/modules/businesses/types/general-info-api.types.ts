export interface ApiGeneralInfoData {
  companyId?: number;
  companyName?: string;
  companyShortName?: string;
  sortOrder?: number;
  primaryColor?: string;
  colorLogoUrl?: string | null;
  accountButtonActive?: boolean;
  accountButtonUrl?: string;
  becomeCustomerButtonActive?: boolean;
  becomeCustomerButtonUrl?: string;
  becomeCustomerPersonActive?: boolean;
  becomeCustomerPersonUrl?: string;
  becomeCustomerCompanyActive?: boolean;
  becomeCustomerCompanyUrl?: string;
  complaintsChannelActive?: boolean;
  complaintsChannelUrl?: string;
  whatsappActive?: boolean;
  whatsappNumber?: string | null;
  updatedAt?: number;
}

export interface ApiGeneralInfoResponse {
  status: string;
  message: string;
  data: ApiGeneralInfoData;
}
