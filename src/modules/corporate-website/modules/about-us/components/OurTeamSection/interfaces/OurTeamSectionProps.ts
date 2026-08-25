export interface OurTeamSectionProps {
  control: any;
  nameConfig: {
    visible: string;
    title: string;
    description: string;
  };
  directoryNameConfig: {
    visible: string;
    members: string;
  };
  executivesNameConfig: {
    visible: string;
    members: string;
  };
  onVisibilityChange?: () => void;
}
