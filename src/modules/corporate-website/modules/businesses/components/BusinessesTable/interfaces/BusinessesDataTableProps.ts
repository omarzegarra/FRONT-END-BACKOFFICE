import { Business } from "../../../interfaces/Business";

export interface BusinessesDataTableProps {
  businesses: Business[];
  imageErrors: Record<number, boolean>;
  isLoading?: boolean;
  error?: string | null;
  onTogglePublished: (id: number) => void;
  onEdit: (id: number, abbreviation: string) => void;
  setImageError: (id: number, hasError: boolean) => void;
}
