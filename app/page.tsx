
const menuItems = [
  { icon: "▦", label: "Dashboard" },
  { icon: "♙", label: "Students" },
  { icon: "♧", label: "Teachers" },
  { icon: "▤", label: "Classes" },
  { icon: "▣", label: "Subjects" },
  { icon: "▢", label: "Examinations" },
  { icon: "▥", label: "Results" },
  { icon: "◷", label: "Academic Years" },
]
const menuRoutes: Record<string, string> = {
  Dashboard: "/",
  Students: "/students",
  Teachers: "/teachers",
  Classes: "/classes",
  Subjects: "/subjects",
  Examinations: "/examinations",
  Results: "/results",
  "Academic Years": "/academic-years",
};
const stats = [
  { label: "Total Students", value: "500", icon: "♙", change: "+12% this month" },
  { label: "Total Teachers", value: "15", icon: "♧", change: "+4 new teachers" },
  { label: "Total Classes", value: "12", icon: "▤", change: "Across all levels" },
  { label: "Examinations", value: "100", icon: "▣", change: "This academic year" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 md:flex">


      <main className="min-w-0 flex-1 p-5 md:p-8">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Dashboard Overview
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Welcome to Al-Raxma School Management System.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button className="rounded-xl border border-slate-200 bg-white p-3">
              🔔
            </button>
            <div className="flex items-center gap-2 rounded-xl bg-white p-2 shadow-sm">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-100 font-bold text-green-800">
                A
              </div>
              <div className="pr-2">
                <p className="text-sm font-semibold">Administrator</p>
                <p className="text-xs text-slate-500">Admin</p>
              </div>
            </div>
          </div>
        </header>

        <section className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
<a
  href="/students"
  className="rounded-lg bg-green-50 px-4 py-2 text-sm font-semibold text-green-800"
>
  View All
</a>                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-2xl text-green-700">
                  {stat.icon}
                </span>
              </div>
              <h3 className="mt-4 text-3xl font-bold text-slate-900">
                {stat.value}
              </h3>
              <p className="mt-2 text-xs font-medium text-green-700">
                {stat.change}
              </p>
            </div>
          ))}
        </section>

        <section className="grid gap-6 xl:grid-cols-3">
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm xl:col-span-2">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-slate-900">Recent Students</h3>
                <p className="mt-1 text-sm text-slate-500">
                  Recently registered students
                </p>
              </div>
              <button className="rounded-lg bg-green-50 px-4 py-2 text-sm font-semibold text-green-800">
                View All
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b bg-slate-50 text-slate-500">
                  <tr>
                    <th className="p-3">Student</th>
                    <th className="p-3">Admission No.</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="p-3 font-medium">Student records</td>
                    <td className="p-3 text-slate-500">Will connect</td>
                    <td className="p-3">
                      <span className="rounded-full bg-green-100 px-3 py-1 text-xs text-green-800">
                        Ready
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <h3 className="font-bold text-slate-900">Academic Information</h3>
            <p className="mt-2 text-sm text-slate-500">
              Current school information
            </p>

            <div className="mt-6 space-y-5">
              <div>
                <p className="text-xs text-slate-500">Academic Year</p>
                <p className="mt-1 font-semibold">2026 - 2027</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">School Status</p>
                <p className="mt-1 font-semibold text-green-700">Active</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">System</p>
                <p className="mt-1 font-semibold">Al-Raxma School</p>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-10 text-center text-xs text-slate-400">
          © 2026 Al-Raxma School Management System. All rights reserved.
        </footer>
      </main>
    </div>
  );
}
