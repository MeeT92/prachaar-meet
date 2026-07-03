// auth guard
"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAppSelector } from "@/app/store/hook";

export default function Template({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const token = useAppSelector((state) => state.auth.token);

  useEffect(() => {
    const publicRoutes = ["/login", "/otp"];

    const privateRoutes = ["/dashboard", "/clients"];

    if (!token && !publicRoutes.includes(pathname)) {
      router.push("/login");
    }

    if (token && !privateRoutes.includes(pathname)) {
      router.push("/dashboard");
    }
  }, [token, pathname, router]);

  return <>{children}</>;
}
