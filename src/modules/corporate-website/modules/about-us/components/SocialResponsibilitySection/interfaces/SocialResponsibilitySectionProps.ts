export interface SocialResponsibilitySectionProps {
  control: any;
  nameConfig: {
    visible: string;
    prefix: string;
    title: string;
    paragraph: string;
    image: string;
  };
  onVisibilityChange?: () => void;
}
