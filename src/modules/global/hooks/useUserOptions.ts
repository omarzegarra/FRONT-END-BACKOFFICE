import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useNavigationStore } from "modules/navigation/store/useNavigationStore";

export const useUserOptions = () => {
  const userCode = useAuthStore((state) => state.code);
  const moduleSelectedCode = useNavigationStore(
    (state) => state.moduleSelected?.code
  );
  const optionSelectedCode = useNavigationStore(
    (state) => state.optionsSelected[0]?.code
  );
  return {
    userCode,
    moduleSelectedCode,
    optionSelectedCode,
  };
};
