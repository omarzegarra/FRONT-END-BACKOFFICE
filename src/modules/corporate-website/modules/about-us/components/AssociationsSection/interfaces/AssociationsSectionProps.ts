export interface AssociationsSectionProps {
  control: any;
  nameConfig: {
    visible: string;
    associations: string;
  };
  onVisibilityChange?: () => void;
}
