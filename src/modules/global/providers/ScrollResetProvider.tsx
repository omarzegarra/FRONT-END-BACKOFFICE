"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export const ScrollResetProvider = () => {
  const pathName = usePathname();

  useEffect(() => {
    const container = document.querySelector("#container-section");
    container?.scrollTo(0, 0);
  }, [pathName]);

  return null;
};
