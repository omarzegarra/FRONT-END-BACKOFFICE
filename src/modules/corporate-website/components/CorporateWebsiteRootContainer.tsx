"use client";

import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useNavigationStore } from "modules/navigation/store/useNavigationStore";
import { getOptionsServiceById } from "modules/navigation/services/modules.service";
import { adapterOptionResponse } from "modules/navigation/adapters/option-response-adapter";
import { Welcome } from "modules/navigation/components/Welcome/Welcome";
import { Suspense } from "react";
import { corporateWebsiteQueryKeys } from "../constants/query-keys";

const CORPORATE_WEBSITE_PATHNAME = "corporate-website";

export const CorporateWebsiteRootContainer = () => {
  const idUser = useAuthStore((state) => state.code);
  const options = useNavigationStore((state) => state.options);
  const setOptions = useNavigationStore((state) => state.setOptions);
  const setModule = useNavigationStore((state) => state.setModule);
  const moduleSelected = useNavigationStore((state) => state.moduleSelected);

  const moduleCode =
    moduleSelected?.pathName === "corporate-website" &&
    moduleSelected?.code != null
      ? moduleSelected.code
      : 0;

  const { data: formattedOptions } = useQuery({
    queryKey: corporateWebsiteQueryKeys.navigationOptions(
      idUser ?? "",
      moduleCode,
    ),
    queryFn: async () => {
      const result = await getOptionsServiceById(idUser ?? "", moduleCode);
      return adapterOptionResponse(result, CORPORATE_WEBSITE_PATHNAME);
    },
    enabled:
      moduleSelected?.pathName === CORPORATE_WEBSITE_PATHNAME &&
      moduleCode !== 0 &&
      !!idUser &&
      options.length === 0,
  });

  useEffect(() => {
    if (formattedOptions?.length) {
      setOptions(formattedOptions);
    }
  }, [formattedOptions, setOptions]);

  useEffect(() => {
    setModule(
      moduleCode,
      "Mantenimiento Web Coril",
      "/intranet/corporate-website",
      "corporate-website",
    );
  }, [setModule, moduleSelected?.pathName, moduleSelected?.code, moduleCode]);

  return (
    <Suspense>
      <Welcome />
    </Suspense>
  );
};
