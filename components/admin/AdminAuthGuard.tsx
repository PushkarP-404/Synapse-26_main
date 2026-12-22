"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";

const PUBLIC_ADMIN_ROUTES = ["/admin/login"];

export default function AdminAuthGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  useEffect(() => {
    if (!PUBLIC_ADMIN_ROUTES.includes(pathname || "")) {
      router.replace("/admin/login");
    }
  }, [pathname, router]);

  return PUBLIC_ADMIN_ROUTES.includes(pathname || "") ? <>{children}</> : null;
}
