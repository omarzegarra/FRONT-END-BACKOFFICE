"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function TermiPoliteRedirectPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/intranet/corporate-website/data-protection");
  }, [router]);
  return null;
}
