"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";

const PUBLIC_COORDINATOR_ROUTES = ["/coordinator/login"];

export default function CoordinatorAuthGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  useEffect(() => {
    if (!PUBLIC_COORDINATOR_ROUTES.includes(pathname || "")) {
      router.replace("/coordinator/login");
    }
  }, [pathname, router]);

  return PUBLIC_COORDINATOR_ROUTES.includes(pathname || "") ? <>{children}</> : null;
}
