"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { PageType } from "../interfaces";
import { useCorporateWebsitePermissions } from "../hooks/useCorporateWebsitePermissions";

interface ProtectedCorporateWebsitePageProps {
  pageType: PageType;
  children: React.ReactNode;
}

const REHYDRATE_DELAY_MS = 400;

export const ProtectedCorporateWebsitePage = ({
  pageType,
  children,
}: ProtectedCorporateWebsitePageProps) => {
  const router = useRouter();
  const { hasAccess, getDefaultPage, allowedPages } = useCorporateWebsitePermissions();
  const redirectTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (allowedPages.length > 0) {
      if (redirectTimeoutRef.current) {
        clearTimeout(redirectTimeoutRef.current);
        redirectTimeoutRef.current = null;
      }
      if (hasAccess(pageType)) return;
      const defaultPage = getDefaultPage();
      if (defaultPage) {
        const target = allowedPages.find((p) => p.pageType === defaultPage);
        if (target?.path) router.replace(target.path);
      } else {
        router.replace("/intranet");
      }
      return;
    }

    redirectTimeoutRef.current = setTimeout(() => {
      redirectTimeoutRef.current = null;
      router.replace("/intranet");
    }, REHYDRATE_DELAY_MS);

    return () => {
      if (redirectTimeoutRef.current) {
        clearTimeout(redirectTimeoutRef.current);
        redirectTimeoutRef.current = null;
      }
    };
  }, [pageType, hasAccess, getDefaultPage, allowedPages, router]);

  if (allowedPages.length === 0) return null;
  if (!hasAccess(pageType)) return null;

  return <>{children}</>;
};
