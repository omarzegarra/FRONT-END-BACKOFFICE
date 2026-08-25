export type RequirementField = {
  label: string;
  value: string | string[];
  colSpan?: string;
  hasCalendar?: boolean;
  coincidence?: boolean;
};

export type RequirementSection = {
  title: string;
  fields: RequirementField[];
  hasConflict?: boolean;
};

export type BeneficiaryRequirement = {
  title: string;
  expanded?: boolean;
  hasConflict?: boolean;
  identitySection: RequirementSection;
  sections: RequirementSection[];
};
