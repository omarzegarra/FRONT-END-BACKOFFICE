export interface ValuesSectionProps {
  control: any;
  nameConfig: {
    visible: string;
    title: string;
    description: string;
    values: string;
  };
  onVisibilityChange?: () => void;
}
