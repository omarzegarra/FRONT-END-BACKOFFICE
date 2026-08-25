"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LeadsRedirectPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/intranet/corporate-website/leads-contact");
  }, [router]);
  return null;
}
