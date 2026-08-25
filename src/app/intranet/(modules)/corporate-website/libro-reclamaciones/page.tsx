"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LibroReclamacionesRedirectPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/intranet/corporate-website/complaints-book");
  }, [router]);
  return null;
}
