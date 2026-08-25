"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function TerminosCondicionesRedirectPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/intranet/corporate-website/terms-and-conditions");
  }, [router]);
  return null;
}
