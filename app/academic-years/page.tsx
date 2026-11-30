
"use client";

import { useEffect, useState } from "react";

type AcademicYear = {
  id: number;
  name: string;
  startDate: string;
  endDate: string;
  status: "Active" | "Inactive";
  isCurrent: boolean;
};

const initialYears: AcademicYear[] = [
  {
    id: 1,
    name: "2024 - 2025",
    startDate: "2024-09-01",
    endDate: "2025-06-30",
    status: "Inactive",
    isCurrent: false,
  },
  {
    id: 2,
    name: "2025 - 2026",
    startDate: "2025-09-01",
    endDate: "2026-06-30",
    status: "Inactive",
    isCurrent: false,
  },
  {
    id: 3,
    name: "2026 - 2027",
    startDate: "2026-09-01",
    endDate: "2027-06-30",
    status: "Active",
    isCurrent: true,
  },
];

const emptyForm = {
  name: "",
  startDate: "",
  endDate: "",
};

export default function AcademicYearsPage() {
  const [years, setYears] = useState<AcademicYear[]>(initialYears);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [loaded, setLoaded] = useState(false);

  // Load saved academic years
  useEffect(() => {
    try {
      const saved = localStorage.getItem("alraxma-academic-years");

      if (saved) {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          setYears(parsed);
        }
      }
    } catch {
      console.error("Could not load academic years.");
    }

    setLoaded(true);
  }, []);

  // Save academic years
  useEffect(() => {
    if (!loaded) return;

    localStorage.setItem(
      "alraxma-academic-years",
      JSON.stringify(years)
    );
  }, [years, loaded]);

  const currentYear = years.find((y) => y.isCurrent);

  const activeCount = years.filter(
    (y) => y.status === "Active"
  ).length;

  const inactiveCount = years.filter(
    (y) => y.status === "Inactive"
  ).length;

  const filteredYears = years.filter((y) => {
    const matchesSearch = y.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || y.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const name = form.name.trim();

    if (!name || !form.startDate || !form.endDate) {
      alert("Please complete all fields.");
      return;
    }

    if (form.endDate <= form.startDate) {
      alert("End date must be after start date.");
      return;
    }

    const duplicate = years.some(
      (y) =>
        y.name.toLowerCase() === name.toLowerCase() &&
        y.id !== editingId
    );

    if (duplicate) {
      alert("This academic year already exists.");
      return;
    }

    const updatedYear: AcademicYear = {
      id: editingId ?? Date.now(),
      name,
      startDate: form.startDate,
      endDate: form.endDate,
      status: "Active",
      isCurrent: editingId !== null
        ? years.find((y) => y.id === editingId)?.isCurrent ?? false
        : false,
    };

    if (editingId !== null) {
      setYears((prev) =>
        prev.map((y) =>
          y.id === editingId ? updatedYear : y
        )
      );
    } else {
      setYears((prev) => [...prev, updatedYear]);
    }

    resetForm();
  }

  function handleEdit(year: AcademicYear) {
    setForm({
      name: year.name,
      startDate: year.startDate,
      endDate: year.endDate,
    });

    setEditingId(year.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleDelete(id: number) {
    const year = years.find((y) => y.id === id);

    if (!year) return;

    if (year.isCurrent) {
      alert("You cannot delete the current academic year.");
      return;
    }

    if (
      window.confirm(
        "Are you sure you want to delete this academic year?"
      )
    ) {
      setYears((prev) => prev.filter((y) => y.id !== id));
    }
  }

  function setCurrentYear(id: number) {
    const selected = years.find((y) => y.id === id);

    if (!selected) return;

    if (selected.status !== "Active") {
      alert("Activate this academic year before making it current.");
      return;
    }

    if (
      !window.confirm(
        `Set ${selected.name} as the current academic year?`
      )
    ) {
      return;
    }

    setYears((prev) =>
      prev.map((y) => ({
        ...y,
        isCurrent: y.id === id,
      }))
    );
  }

  function toggleStatus(id: number) {
    const year = years.find((y) => y.id === id);

    if (!year) return;

    if (year.isCurrent && year.status === "Active") {
      alert("Set another academic year as current before deactivating this one.");
      return;
    }

    setYears((prev) =>
      prev.map((y) =>
        y.id === id
          ? {
              ...y,
              status: y.status === "Active" ? "Inactive" : "Active",
            }
          : y
      )
    );
  }

  function formatDate(date: string) {
    if (!date) return "-";

    return new Date(date + "T00:00:00").toLocaleDateString(
      "en-GB",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  }

  return (
    <main className="academic-page">
      <style jsx global>{`
        .academic-page,
        .academic-page * {
          box-sizing: border-box;
        }

        .academic-page {
          min-height: 100vh;
          padding: 30px;
          background: #f5f6f8 !important;
          color: #111827 !important;
          font-family: Arial, sans-serif;
        }

        .academic-page h1,
        .academic-page h2,
        .academic-page h3,
        .academic-page p,
        .academic-page label,
        .academic-page th,
        .academic-page td {
          color: #111827 !important;
          opacity: 1 !important;
        }

        .academic-page .muted {
          color: #64748b !important;
        }

        .academic-page .card {
          background: #fff !important;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          padding: 23px;
          box-shadow: 0 2px 6px rgba(0,0,0,.04);
        }

        .academic-page input,
        .academic-page select {
          width: 100%;
          min-height: 46px;
          padding: 11px 13px;
          border: 1px solid #cbd5e1 !important;
          border-radius: 8px;
          background: #fff !important;
          color: #111827 !important;
          outline: none;
          font-size: 14px;
          opacity: 1 !important;
        }

        .academic-page input::placeholder {
          color: #94a3b8 !important;
          opacity: 1 !important;
        }

        .academic-page input:focus,
        .academic-page select:focus {
          border-color: #00883f !important;
          box-shadow: 0 0 0 2px rgba(0,136,63,.12);
        }

        .academic-page button {
          cursor: pointer;
          border: none;
          border-radius: 8px;
          padding: 11px 16px;
          font-weight: 600;
          font-size: 13px;
        }

        .academic-page .green-btn {
          background: #00883f !important;
          color: white !important;
        }

        .academic-page .green-btn:hover {
          background: #006b32 !important;
        }

        .academic-page .cancel-btn {
          background: #e2e8f0 !important;
          color: #111827 !important;
        }

        .academic-page .edit-btn {
          background: #e0f2fe !important;
          color: #075985 !important;
        }

        .academic-page .delete-btn {
          background: #fee2e2 !important;
          color: #b91c1c !important;
        }

        .academic-page .status-active {
          background: #dcfce7 !important;
          color: #166534 !important;
        }

        .academic-page .status-inactive {
          background: #f1f5f9 !important;
          color: #475569 !important;
        }

        .academic-page .current-badge {
          background: #dcfce7 !important;
          color: #166534 !important;
        }

        .academic-page .badge {
          display: inline-block;
          padding: 6px 11px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 700;
          white-space: nowrap;
        }

        .academic-page .form-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }

        .academic-page .field label {
          display: block;
          margin-bottom: 9px;
          font-size: 14px;
          font-weight: 700;
        }

        .academic-page table {
          width: 100%;
          min-width: 850px;
          border-collapse: collapse;
          background: white !important;
        }

        .academic-page th {
          padding: 15px;
          text-align: left;
          background: #f1f5f9 !important;
          color: #334155 !important;
          border-bottom: 1px solid #cbd5e1;
        }

        .academic-page td {
          padding: 16px 15px;
          border-bottom: 1px solid #e2e8f0;
          color: #1e293b !important;
        }

        .academic-page tbody tr:hover {
          background: #f8fafc !important;
        }

        @media(max-width: 900px) {
          .academic-page .form-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media(max-width: 600px) {
          .academic-page {
            padding: 16px;
          }

          .academic-page .form-grid {
            grid-template-columns: 1fr;
          }

          .academic-page .card {
            padding: 16px;
          }
        }
      `}</style>

      {/* HEADER */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">
            Academic Years Management
          </h1>
          <p className="muted mt-2 text-sm">
            Manage school academic years and current sessions.
          </p>
        </div>

        <button
          className="green-btn"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          + Add Academic Year
        </button>
      </div>

      {/* STATISTICS */}
      <div className="mb-7 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <div className="card">
          <p className="muted text-sm">Total Academic Years</p>
          <h2 className="mt-3 text-3xl font-bold">
            {years.length}
          </h2>
          <p className="muted mt-2 text-xs">All school years</p>
        </div>

        <div className="card">
          <p className="muted text-sm">Current Academic Year</p>
          <h2 className="mt-3 text-xl font-bold text-green-700">
            {currentYear?.name ?? "Not Set"}
          </h2>
          <p className="muted mt-2 text-xs">Current session</p>
        </div>

        <div className="card">
          <p className="muted text-sm">Active Years</p>
          <h2 className="mt-3 text-3xl font-bold text-green-700">
            {activeCount}
          </h2>
          <p className="muted mt-2 text-xs">Active academic years</p>
        </div>

        <div className="card">
          <p className="muted text-sm">Inactive Years</p>
          <h2 className="mt-3 text-3xl font-bold">
            {inactiveCount}
          </h2>
          <p className="muted mt-2 text-xs">Closed academic years</p>
        </div>
      </div>

      {/* CURRENT YEAR INFORMATION */}
      <div className="card mb-7">
        <h2 className="mb-3 text-lg font-bold">
          Current Academic Information
        </h2>

        {currentYear ? (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl font-bold text-green-700">
                {currentYear.name}
              </h3>
              <p className="muted mt-2 text-sm">
                {formatDate(currentYear.startDate)} -{" "}
                {formatDate(currentYear.endDate)}
              </p>
            </div>

            <span className="badge current-badge">
              CURRENT YEAR
            </span>
          </div>
        ) : (
          <p className="muted">
            No current academic year selected.
          </p>
        )}
      </div>

      {/* ADD / EDIT FORM */}
      {showForm && (
        <div className="card mb-7">
          <h2 className="mb-6 text-xl font-bold">
            {editingId !== null
              ? "Edit Academic Year"
              : "Add New Academic Year"}
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="field">
                <label>Academic Year Name *</label>
                <input
                  required
                  placeholder="e.g. 2027 - 2028"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                />
              </div>

              <div className="field">
                <label>Start Date *</label>
                <input
                  type="date"
                  required
                  value={form.startDate}
                  onChange={(e) =>
                    setForm({ ...form, startDate: e.target.value })
                  }
                />
              </div>

              <div className="field">
                <label>End Date *</label>
                <input
                  type="date"
                  required
                  value={form.endDate}
                  min={form.startDate || undefined}
                  onChange={(e) =>
                    setForm({ ...form, endDate: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <button type="submit" className="green-btn">
                {editingId !== null ? "Update Academic Year" : "Save Academic Year"}
              </button>

              <button
                type="button"
                className="cancel-btn"
                onClick={resetForm}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ACADEMIC YEARS TABLE */}
      <div className="card">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold">
              All Academic Years
            </h2>
            <p className="muted mt-1 text-sm">
              {filteredYears.length} records found
            </p>
          </div>

          <input
            type="search"
            placeholder="Search academic year..."
            className="sm:max-w-64"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* FILTER */}
        <div className="mb-5">
          <select
            className="sm:max-w-52"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Academic Year</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Status</th>
                <th>Current</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredYears.map((year) => (
                <tr key={year.id}>
                  <td>
                    <strong>{year.name}</strong>
                  </td>

                  <td>{formatDate(year.startDate)}</td>

                  <td>{formatDate(year.endDate)}</td>

                  <td>
                    <span className={`badge ${
                      year.status === "Active"
                        ? "status-active"
                        : "status-inactive"
                    }`}>
                      {year.status}
                    </span>
                  </td>

                  <td>
                    {year.isCurrent ? (
                      <span className="badge current-badge">
                        Current
                      </span>
                    ) : (
                      <button
                        className="green-btn"
                        onClick={() => setCurrentYear(year.id)}
                      >
                        Set Current
                      </button>
                    )}
                  </td>

                  <td>
                    <div className="flex flex-wrap gap-2">
                      <button
                        className="edit-btn"
                        onClick={() => handleEdit(year)}
                      >
                        Edit
                      </button>

                      <button
                        className="cancel-btn"
                        onClick={() => toggleStatus(year.id)}
                      >
                        {year.status === "Active"
                          ? "Deactivate"
                          : "Activate"}
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(year.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredYears.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-10 text-center">
                    No academic years found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
