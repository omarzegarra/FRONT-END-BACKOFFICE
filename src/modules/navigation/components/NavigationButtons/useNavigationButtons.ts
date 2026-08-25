import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import { adapterMenuResponse } from "modules/navigation/adapters/menu-response-adapter";
import { adapterModuleResponse } from "modules/navigation/adapters/module-response.adapter";
import { ModuleSchema } from "modules/navigation/schemas/module.schema";
import {
  getMenuServiceById,
  getModulesByUserService,
  getSVGService,
} from "modules/navigation/services/modules.service";
import { useNavigationStore } from "modules/navigation/store/useNavigationStore";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export const useNavigationButtons = () => {
  const pathname = usePathname();
  const router = useRouter();
  const idUser = useAuthStore((state) => state.code);
  const pathNameSplit = pathname.split("/");

  const setModule = useNavigationStore((state) => state.setModule);
  const setMenuOptions = useNavigationStore((state) => state.setMenuOptions);
  const setMenuSelected = useNavigationStore((state) => state.setMenuSelected);
  const setOptionsSelected = useNavigationStore(
    (state) => state.setOptionsSelected,
  );
  const resetUseNavigation = useNavigationStore((state) => state.reset);
  const setLoader = useLoaderStore((state) => state.setLoader);

  const [boxes, setBoxes] = useState<ModuleSchema[]>([]);
  const [svgContents, setSvgContents] = useState<{
    [key: string]: string | null;
  }>({});

  const fetchSVG = async (icon: string, color?: string) => {
    try {
      return await getSVGService(icon, color);
    } catch (error) {
      console.error("Error fetching SVG:", error);
      return null;
    }
  };

  const loadSVGs = async (modules: ModuleSchema[]) => {
    const newSvgContents: { [key: string]: string | null } = {};

    for (const navigationModule of modules) {
      if (navigationModule.icon) {
        newSvgContents[navigationModule.icon] = await fetchSVG(
          navigationModule.icon,
        );
      }
    }

    setSvgContents(newSvgContents);
  };

  const loadSVGMenu = async (menus: { ruta?: string }[]) => {
    const newSvgContents: { [key: string]: string | null } = {};

    for (const menu of menus) {
      if (menu.ruta) {
        newSvgContents[menu.ruta] = await fetchSVG(menu.ruta, "14205B");
      }
    }

    return newSvgContents;
  };

  const { mutateAsync: getModulesByUserQuery } = useMutation({
    mutationKey: ["get-modules-by-user-query", { idUser }],
    mutationFn: async (code: string) => {
      setLoader(true);
      return getModulesByUserService(code);
    },
    onSuccess: (response) => {
      const formattedModules = response.map(adapterModuleResponse) ?? [];

      setBoxes(formattedModules);
      loadSVGs(formattedModules);
      resetUseNavigation();
    },
    onError: (error: unknown) => {
      console.error(error);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const { mutateAsync: getMenuOptionsQuery } = useMutation({
    mutationKey: ["get-menu-options-query"],
    mutationFn: async (moduleCode: number) => {
      setLoader(true);
      const response = await getMenuServiceById(idUser, moduleCode);
      const responseIcons = await loadSVGMenu(response);

      return adapterMenuResponse(response, responseIcons);
    },
    onSuccess: (data) => {
      setMenuOptions(data);
    },
    onError: (error: unknown) => {
      console.error(error);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const onSetModule = async (navigationModule: ModuleSchema) => {
    await getMenuOptionsQuery(navigationModule.code);
    setModule(
      navigationModule.code,
      navigationModule.description,
      navigationModule.path,
      navigationModule.pathName || "",
    );
    setMenuSelected(null as never, null as never);
    setOptionsSelected([]);
    router.push(navigationModule.path);
  };

  const isInTheIntranet =
    pathNameSplit.length === 3 && pathNameSplit[1] === "intranet";

  useEffect(() => {
    if (idUser && isInTheIntranet) {
      getModulesByUserQuery(idUser);
    }
  }, [getModulesByUserQuery, idUser, isInTheIntranet]);

  return {
    boxes,
    svgContents,
    onSetModule,
    isInTheIntranet,
  };
};