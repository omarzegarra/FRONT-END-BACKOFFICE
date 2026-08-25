export type ProfileExpirationFund = "commercial" | "treasury" | "legal";

interface IProfileExpFund {
  COMMERCIAL: ProfileExpirationFund;
  TREASURY: ProfileExpirationFund;
  LEGAL: ProfileExpirationFund;
}

export const PROFILES_FUNDEXPIRATION: IProfileExpFund = {
  COMMERCIAL: 'commercial',
  TREASURY: 'treasury',
  LEGAL: 'legal'
}
