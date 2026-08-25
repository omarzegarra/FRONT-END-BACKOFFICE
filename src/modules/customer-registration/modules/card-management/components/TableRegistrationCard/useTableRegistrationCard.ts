import { useModal } from "@global/hooks/useModal";

export const useTableRegistrationCard = () => {

  const advancedFilters = useModal();

  return {
    advancedFilters
  }
}
