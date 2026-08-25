export interface DirectorySectionProps {
  control: any;
  nameConfig: {
    visible: string;
    members: string;
  };
  onVisibilityChange?: () => void;
}
