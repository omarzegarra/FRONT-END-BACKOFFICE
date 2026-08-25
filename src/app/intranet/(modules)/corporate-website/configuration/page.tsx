"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ConfigurationRedirectPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/intranet/corporate-website/general");
  }, [router]);
  return null;
}
