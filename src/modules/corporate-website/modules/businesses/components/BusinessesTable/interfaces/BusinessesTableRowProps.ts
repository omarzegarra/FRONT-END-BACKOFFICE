import { Business } from "../../../interfaces/Business";

export interface BusinessesTableRowProps {
  business: Business;
  imageErrors: Record<number, boolean>;
  onTogglePublished: (id: number) => void;
  onEdit: (id: number, abbreviation: string) => void;
  setImageError: (id: number, hasError: boolean) => void;
}
