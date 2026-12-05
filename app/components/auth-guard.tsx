
"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { supabase } from "../lib/supabase";

const ADMIN_EMAIL = "abdiqanimahamed078@gmail.com";

export default function AuthGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let active = true;

    // Allow login and password reset pages without blocking them.
    if (pathname === "/login" || pathname === "/reset-password") {
      setChecking(false);
    }

    async function checkSession() {
      const { data: { session } } = await supabase.auth.getSession();

      if (!active) return;

      const isAdmin = session?.user?.email === ADMIN_EMAIL;

      if (pathname === "/login") {
        if (isAdmin) {
          router.replace("/");
          return;
        }
      } else if (pathname !== "/reset-password" && !isAdmin) {
        router.replace("/login");
        return;
      }

      setChecking(false);
    }

    checkSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return;

      const isAdmin = session?.user?.email === ADMIN_EMAIL;

      if (pathname !== "/login" && pathname !== "/reset-password" && !isAdmin) {
        router.replace("/login");
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [pathname, router]);

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Checking access...
      </div>
    );
  }

  return <>{children}</>;
}
