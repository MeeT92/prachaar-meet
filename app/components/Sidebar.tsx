"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { clearAuth } from "@/app/store/slices/authSlice";
import { useAppDispatch } from "@/app/store/hook";

const mainLinks = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/clients", label: "Clients" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();

  const handleLogout = () => {
    console.log("[Sidebar] logout clicked");
    dispatch(clearAuth());
    router.push("/login");
  };

  return (
    <aside className="sticky top-0 flex h-screen w-64 flex-col bg-gray-950 p-4 text-white">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">
          Prachar
        </p>
        <h1 className="mt-1 text-xl font-bold">Admin Panel</h1>
      </div>

      <nav className="flex-1">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-gray-500">
          Menu
        </p>
        <ul className="space-y-2">
          {mainLinks.map((link) => {
            const isActive = pathname === link.href;

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`block rounded-lg px-3 py-2 text-sm font-medium transition ${
                    isActive
                      ? "bg-white text-gray-950"
                      : "text-gray-300 hover:bg-gray-800 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <button
        type="button"
        onClick={handleLogout}
        className="rounded-lg bg-red-600 px-4 py-2 text-left text-sm font-semibold text-white transition hover:bg-red-700"
      >
        Logout
      </button>
    </aside>
  );
}
