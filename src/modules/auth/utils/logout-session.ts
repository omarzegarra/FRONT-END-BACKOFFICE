import { useNavigationStore } from "modules/navigation/store/useNavigationStore";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useUnauthorizedStore } from "@global/store/unauthorized/useUnauthorizedStore";
import { removeAllCookies } from "@global/utils/cookies";
import { LOGOUT_URL } from "modules/accounting/const/process-url";

export const useLogout = () => {
  const resetNavigationStore = useNavigationStore((state) => state.reset);
  const resetUser = useAuthStore((state) => state.reset);
  const setLoader = useLoaderStore((state) => state.setLoader);
  const setUnauthorized = useUnauthorizedStore((state) => state.setUnauthorized);

  const logout = async () => {
    try {
      setLoader(true);
      // 👇 Marcamos que es logout manual
      localStorage.setItem("manualLogout", "true");

      await removeAllCookies();
      resetNavigationStore();
      resetUser();
      setUnauthorized(false, "Has cerrado sesión manualmente.");

     window.location.href = LOGOUT_URL;

     /* const clientId = "oauth-client-local"; // según el frontend actual
      const redirectUri = encodeURIComponent("http://localhost:3000/logout");
      window.location.href = `http://localhost:9000/logout?client_id=${clientId}&post_logout_redirect_uri=${redirectUri}`;*/

    } catch (error) {
      console.log("Error on logout", error);
    } finally {
      setLoader(false);
    }
  };

  return logout;
};