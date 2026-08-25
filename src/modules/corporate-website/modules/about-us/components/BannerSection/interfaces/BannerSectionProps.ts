export interface BannerSectionProps {
  control: any;
  nameConfig: {
    visible: string;
    prefix: string;
    title: string;
    description: string;
    image: string;
  };
  onVisibilityChange?: () => void;
}
