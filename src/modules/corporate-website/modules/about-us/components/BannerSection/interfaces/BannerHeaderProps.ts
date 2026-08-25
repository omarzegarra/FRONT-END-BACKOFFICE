export interface BannerHeaderProps {
  control: any;
  visibleName: string;
  isExpanded: boolean;
  onToggle: () => void;
  onVisibilityChange?: () => void;
}
