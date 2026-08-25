"use client";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import { useNavigationStore } from "../store/useNavigationStore";
import { getOptionsServiceById } from "../services/modules.service";
import { adapterOptionResponse } from "../adapters/option-response-adapter";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { asideStore } from "../store/useAsideStore";
import { useLogout } from "modules/auth/utils/logout-session";

export const useAside = () => {
  const isAsideOpen = asideStore((state) => state.isSideMenuOpen);
  const toggleSideMenu = asideStore((state) => state.toggleSideMenu);

  const idUser = useAuthStore((state) => state.code);

  const setLoader = useLoaderStore((state) => state.setLoader);

  const menuOptions = useNavigationStore((state) => state.menuOptions);
  const menuSelected = useNavigationStore((state) => state.menuSelected);
  const setMenuSelected = useNavigationStore((state) => state.setMenuSelected);
  const setOptions = useNavigationStore((state) => state.setOptions);
  const setOptionsSelected = useNavigationStore(
    (state) => state.setOptionsSelected,
  );

  const moduleSelected = useNavigationStore((state) => state.moduleSelected);
  const pathNameModule = moduleSelected?.pathName;

  const pathName = usePathname();
  const router = useRouter();
  const logout = useLogout();

  const splitPathName = pathName.split("/");

  const { mutateAsync: getOptionsQueryRequest } = useMutation({
    mutationKey: ["get-options-query"],
    mutationFn: async ({
      code,
      description,
    }: {
      code: number;
      description: string;
    }) => {
      setLoader(true);
      setMenuSelected(code, description);

      return getOptionsServiceById(idUser, code);
    },
    onSuccess: (response) => {
      const formattedOptions = adapterOptionResponse(response, pathNameModule);

      if (!formattedOptions.length) return;

      setOptions(formattedOptions);
      setOptionsSelected([formattedOptions[0]]);
      router.push(formattedOptions[0].path);
    },
    onError: (error: any) => {
      console.log(error);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  return {
    getOptionsQuery: getOptionsQueryRequest,
    isAsideOpen,
    toggleSideMenu,
    splitPathName,
    menuOptions,
    pathName,
    logout,
    menuSelected,
  };
};
