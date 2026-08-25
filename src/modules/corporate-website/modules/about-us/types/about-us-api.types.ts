export interface BackendAboutUsData {
  banner: {
    isVisible?: boolean;
    prefix: string;
    title: string;
    description: string;
    imageUrl: string;
  };
  values: {
    isVisible?: boolean;
    title: string;
    description: string;
    cards: Array<{
      show?: boolean;
      icon: string;
      title: string;
      description: string;
    }>;
  };
  socialResponsibility: {
    isVisible?: boolean;
    prefix: string;
    title: string;
    paragraph: string;
    imageUrl: string;
  };
  team: {
    isVisible?: boolean;
    title: string;
    description: string;
  };
  directoryMembers: Array<{
    show?: boolean;
    fullName: string;
    jobTitle: string;
    photoUrl: string;
    profilePdfUrl: string;
  }>;
  keyExecutives: Array<{
    show?: boolean;
    fullName: string;
    jobTitle: string;
    photoUrl: string;
    profilePdfUrl: string;
  }>;
  regulators: Array<{
    show?: boolean;
    websiteUrl: string;
    iconUrl: string;
  }>;
  associations: {
    isVisible?: boolean;
    items: Array<{
      show?: boolean;
      websiteUrl?: string;
      iconUrl: string;
    }>;
  };
}

export interface BackendAboutUsResponse {
  companyId: number;
  data: BackendAboutUsData;
  updatedAt?: number;
}

export interface ApiAboutUsResponse {
  status: boolean | "SUCCESS" | "FAILED";
  message?: string;
  data: BackendAboutUsResponse;
}
