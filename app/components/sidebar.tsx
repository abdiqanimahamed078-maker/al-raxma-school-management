"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menuItems = [
  { label: "Dashboard", href: "/", icon: "📊" },
  { label: "Students", href: "/students", icon: "🎓" },
  { label: "Teachers", href: "/teachers", icon: "👩‍🏫" },
  { label: "Classes", href: "/classes", icon: "🏫" },
  { label: "Subjects", href: "/subjects", icon: "📚" },
  { label: "Examinations", href: "/examinations", icon: "📝" },
  { label: "Results", href: "/results", icon: "📈" },
  { label: "Academic Years", href: "/academic-years", icon: "📅" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-72 shrink-0 bg-green-950 p-6 text-white">
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white text-2xl">
          🎓
        </div>
        <div>
          <h1 className="text-xl font-bold">AL-RAXMA</h1>
          <p className="text-sm text-green-300">School Management</p>
        </div>
      </div>

      <p className="mb-3 text-xs font-bold tracking-widest text-green-400">
        MAIN MENU
      </p>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium ${
                isActive
                  ? "bg-green-700 font-bold text-white"
                  : "text-green-100 hover:bg-green-900"
              }`}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}