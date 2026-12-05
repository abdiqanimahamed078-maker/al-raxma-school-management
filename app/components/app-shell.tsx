
"use client";

import { usePathname } from "next/navigation";
import Sidebar from "./sidebar";
import AuthGuard from "./auth-guard";

export default function AppShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const isAuthPage =
    pathname === "/login" ||
    pathname === "/reset-password";

  return (
    <AuthGuard>
      {isAuthPage ? (
        <main className="min-h-screen w-full">{children}</main>
      ) : (
        <div className="flex min-h-screen">
          <Sidebar />
          <main className="min-w-0 flex-1">{children}</main>
        </div>
      )}
    </AuthGuard>
  );
}
