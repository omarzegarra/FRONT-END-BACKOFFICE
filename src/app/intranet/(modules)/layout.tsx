"use client";

import { LayoutPathLinks } from "modules/navigation/components/LayoutPathLinks/LayoutPathLinks";
import { TopSubMenu } from "modules/navigation/components/TopSubMenu/TopSubMenu";
import { usePathname } from "next/navigation";
import { Suspense } from "react";

export default function ModuleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isCorporateWebsitePages =
    pathname.startsWith("/intranet/corporate-website/home") ||
    pathname.startsWith("/intranet/corporate-website/about-us") ||
    pathname.startsWith("/intranet/corporate-website/businesses") ||
    pathname.startsWith("/intranet/corporate-website/news") ||
    pathname.startsWith("/intranet/corporate-website/data-protection") ||
    pathname.startsWith("/intranet/corporate-website/terms-and-conditions") ||
    pathname.startsWith("/intranet/corporate-website/complaints-book") ||
    pathname.startsWith("/intranet/corporate-website/general") ||
    pathname.startsWith("/intranet/corporate-website/form") ||
    pathname.startsWith("/intranet/corporate-website/leads") ||
    pathname.startsWith("/intranet/corporate-website/products");
  const isCorporateWebsiteRoot = pathname === "/intranet/corporate-website";
  const shouldShowPathLinks =
    pathname !== "/intranet/restablecer/" &&
    pathname !== "/intranet/corporate-website" &&
    !isCorporateWebsitePages;

  return (
    <div className="bg-[#F3F3FA]">
      {(!isCorporateWebsitePages || isCorporateWebsiteRoot) && (
        <Suspense>
          <TopSubMenu />
        </Suspense>
      )}
      <div className={isCorporateWebsitePages ? "" : "lg:pb-[76px]"}>
        {shouldShowPathLinks && <LayoutPathLinks />}
        {children}
      </div>
    </div>
  );
}
