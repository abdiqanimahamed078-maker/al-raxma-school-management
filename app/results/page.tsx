
"use client";

import { useState } from "react";

type Result = {
  id: number;
  student: string;
  admission: string;
  className: string;
  subject: string;
  exam: string;
  marks: number;
  total: number;
};

const initialResults: Result[] = [
  {
    id: 1,
    student: "Ahmed Mohamed",
    admission: "AR001",
    className: "Form One",
    subject: "Mathematics",
    exam: "Midterm",
    marks: 85,
    total: 100,
  },
  {
    id: 2,
    student: "Abdi Hassan",
    admission: "AR002",
    className: "Form Two",
    subject: "English",
    exam: "Midterm",
    marks: 72,
    total: 100,
  },
  {
    id: 3,
    student: "Fatima Ali",
    admission: "AR003",
    className: "Grade Five",
    subject: "Science",
    exam: "Final",
    marks: 93,
    total: 100,
  },
];

const classes = [
  "Grade One", "Grade Two", "Grade Three", "Grade Four",
  "Grade Five", "Grade Six", "Grade Seven", "Grade Eight",
  "Form One", "Form Two", "Form Three", "Form Four",
];

const subjects = [
  "ICT", "English", "Chemistry", "Physics", "Mathematics",
  "Biology", "Somali", "Arabic", "Islamic Studies",
  "Geography", "History", "Science",
];

const exams = ["Midterm", "Final", "Monthly Test", "Quiz"];

function getGrade(marks: number, total: number) {
  const percentage = (marks / total) * 100;

  if (percentage >= 90) return "A+";
  if (percentage >= 80) return "A";
  if (percentage >= 70) return "B";
  if (percentage >= 60) return "C";
  if (percentage >= 50) return "D";
  return "F";
}

const emptyForm = {
  student: "",
  admission: "",
  className: "",
  subject: "",
  exam: "Midterm",
  marks: "",
  total: "100",
};

export default function ResultsPage() {
  const [results, setResults] = useState<Result[]>(initialResults);
  const [search, setSearch] = useState("");
  const [classFilter, setClassFilter] = useState("All");
  const [examFilter, setExamFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);

  const filteredResults = results.filter((r) => {
    const matchesSearch =
      `${r.student} ${r.admission} ${r.subject}`
        .toLowerCase()
        .includes(search.toLowerCase());

    return (
      matchesSearch &&
      (classFilter === "All" || r.className === classFilter) &&
      (examFilter === "All" || r.exam === examFilter)
    );
  });

  const average = results.length
    ? results.reduce((sum, r) => sum + (r.marks / r.total) * 100, 0) /
      results.length
    : 0;

  const passed = results.filter(
    (r) => (r.marks / r.total) * 100 >= 50
  ).length;

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const marks = Number(form.marks);
    const total = Number(form.total);

    if (
      !form.student.trim() ||
      !form.admission.trim() ||
      !form.className ||
      !form.subject ||
      !Number.isFinite(marks) ||
      !Number.isFinite(total) ||
      total <= 0 ||
      marks < 0 ||
      marks > total
    ) {
      alert("Please enter valid student and marks information.");
      return;
    }

    const newResult: Result = {
      id: editingId ?? Date.now(),
      student: form.student.trim(),
      admission: form.admission.trim(),
      className: form.className,
      subject: form.subject,
      exam: form.exam,
      marks,
      total,
    };

    if (editingId !== null) {
      setResults((prev) =>
        prev.map((r) => r.id === editingId ? newResult : r)
      );
    } else {
      setResults((prev) => [...prev, newResult]);
    }

    resetForm();
  }

  function handleEdit(r: Result) {
    setForm({
      student: r.student,
      admission: r.admission,
      className: r.className,
      subject: r.subject,
      exam: r.exam,
      marks: String(r.marks),
      total: String(r.total),
    });

    setEditingId(r.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleDelete(id: number) {
    if (window.confirm("Are you sure you want to delete this result?")) {
      setResults((prev) => prev.filter((r) => r.id !== id));
    }
  }

  return (
    <main className="results-page">
      <style jsx global>{`
        .results-page,
        .results-page * {
          box-sizing: border-box;
        }

        .results-page {
          background: #f5f6f8 !important;
          color: #111827 !important;
          min-height: 100vh;
          padding: 30px;
          font-family: Arial, sans-serif;
        }

        .results-page h1,
        .results-page h2,
        .results-page h3,
        .results-page p,
        .results-page label,
        .results-page span,
        .results-page td,
        .results-page th {
          color: #111827 !important;
          opacity: 1 !important;
        }

        .results-page .muted {
          color: #64748b !important;
        }

        .results-page .card {
          background: #ffffff !important;
          border: 1px solid #e1e5eb;
          border-radius: 14px;
          padding: 23px;
          box-shadow: 0 2px 6px rgba(0,0,0,.04);
        }

        .results-page input,
        .results-page select {
          width: 100%;
          min-height: 46px;
          padding: 11px 13px;
          background: #ffffff !important;
          color: #111827 !important;
          border: 1px solid #cbd5e1 !important;
          border-radius: 8px;
          outline: none;
          font-size: 14px;
          opacity: 1 !important;
        }

        .results-page input::placeholder {
          color: #94a3b8 !important;
          opacity: 1 !important;
        }

        .results-page input:focus,
        .results-page select:focus {
          border-color: #00883f !important;
          box-shadow: 0 0 0 2px rgba(0,136,63,.12);
        }

        .results-page button {
          cursor: pointer;
          border: none;
          border-radius: 8px;
          padding: 11px 17px;
          font-weight: 600;
          font-size: 14px;
        }

        .results-page .green-btn {
          background: #00883f !important;
          color: #ffffff !important;
        }

        .results-page .green-btn:hover {
          background: #006b32 !important;
        }

        .results-page .cancel-btn {
          background: #e2e8f0 !important;
          color: #111827 !important;
        }

        .results-page table {
          width: 100%;
          min-width: 950px;
          border-collapse: collapse;
          background: #ffffff !important;
        }

        .results-page th {
          background: #f1f5f9 !important;
          color: #334155 !important;
          text-align: left;
          padding: 15px;
          font-weight: 700;
          border-bottom: 1px solid #cbd5e1;
        }

        .results-page td {
          color: #1e293b !important;
          padding: 15px;
          border-bottom: 1px solid #e2e8f0;
        }

        .results-page tbody tr:hover {
          background: #f8fafc !important;
        }

        .results-page .edit-btn {
          background: #e0f2fe !important;
          color: #075985 !important;
        }

        .results-page .delete-btn {
          background: #fee2e2 !important;
          color: #b91c1c !important;
        }

        .results-page .badge {
          display: inline-block;
          padding: 6px 11px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 700;
        }

        .results-page .passed {
          background: #dcfce7 !important;
          color: #166534 !important;
        }

        .results-page .failed {
          background: #fee2e2 !important;
          color: #991b1b !important;
        }

        .results-page .form-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }

        .results-page .field label {
          display: block;
          margin-bottom: 9px;
          font-size: 14px;
          font-weight: 700;
          color: #1e293b !important;
        }

        @media(max-width: 900px) {
          .results-page .form-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media(max-width: 600px) {
          .results-page {
            padding: 16px;
          }

          .results-page .form-grid {
            grid-template-columns: 1fr;
          }

          .results-page .card {
            padding: 16px;
          }
        }
      `}</style>

      {/* HEADER */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Results Management</h1>
          <p className="muted mt-2 text-sm">
            Manage student examination results and grades.
          </p>
        </div>

        <button
          className="green-btn"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          + Add New Result
        </button>
      </div>

      {/* STATISTICS */}
      <div className="mb-7 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { title: "Total Results", value: results.length, color: "#111827" },
          { title: "Average Marks", value: `${average.toFixed(1)}%`, color: "#111827" },
          { title: "Passed Students", value: passed, color: "#00883f" },
          { title: "Failed Students", value: results.length - passed, color: "#dc2626" },
        ].map((stat) => (
          <div className="card" key={stat.title}>
            <p className="muted text-sm">{stat.title}</p>
            <h2
              className="mt-3 text-3xl font-bold"
              style={{ color: stat.color }}
            >
              {stat.value}
            </h2>
            <p className="muted mt-2 text-xs">Examination records</p>
          </div>
        ))}
      </div>

      {/* FORM */}
      {showForm && (
        <div className="card mb-7">
          <h2 className="mb-7 text-xl font-bold">
            {editingId !== null ? "Edit Result" : "Add New Result"}
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="field">
                <label>Student Name *</label>
                <input
                  required
                  placeholder="Enter student name"
                  value={form.student}
                  onChange={(e) =>
                    setForm({ ...form, student: e.target.value })
                  }
                />
              </div>

              <div className="field">
                <label>Admission Number *</label>
                <input
                  required
                  placeholder="e.g. AR001"
                  value={form.admission}
                  onChange={(e) =>
                    setForm({ ...form, admission: e.target.value })
                  }
                />
              </div>

              <div className="field">
                <label>Class *</label>
                <select
                  required
                  value={form.className}
                  onChange={(e) =>
                    setForm({ ...form, className: e.target.value })
                  }
                >
                  <option value="">Select Class</option>
                  {classes.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label>Subject *</label>
                <select
                  required
                  value={form.subject}
                  onChange={(e) =>
                    setForm({ ...form, subject: e.target.value })
                  }
                >
                  <option value="">Select Subject</option>
                  {subjects.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label>Examination *</label>
                <select
                  value={form.exam}
                  onChange={(e) =>
                    setForm({ ...form, exam: e.target.value })
                  }
                >
                  {exams.map((exam) => (
                    <option key={exam}>{exam}</option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label>Total Marks *</label>
                <input
                  type="number"
                  min="1"
                  required
                  value={form.total}
                  onChange={(e) =>
                    setForm({ ...form, total: e.target.value })
                  }
                />
              </div>

              <div className="field">
                <label>Obtained Marks *</label>
                <input
                  type="number"
                  min="0"
                  max={form.total || undefined}
                  required
                  placeholder="Enter obtained marks"
                  value={form.marks}
                  onChange={(e) =>
                    setForm({ ...form, marks: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <button type="submit" className="green-btn">
                {editingId !== null ? "Update Result" : "Save Result"}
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

      {/* RESULTS TABLE */}
      <div className="card">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold">Student Results</h2>
            <p className="muted mt-1 text-sm">
              {filteredResults.length} records found
            </p>
          </div>

          <input
            type="search"
            placeholder="Search student..."
            className="sm:max-w-64"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* FILTERS */}
        <div className="mb-5 flex flex-wrap gap-3">
          <select
            className="sm:max-w-52"
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
          >
            <option value="All">All Classes</option>
            {classes.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>

          <select
            className="sm:max-w-52"
            value={examFilter}
            onChange={(e) => setExamFilter(e.target.value)}
          >
            <option value="All">All Examinations</option>
            {exams.map((exam) => (
              <option key={exam}>{exam}</option>
            ))}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Student</th>
                <th>Admission No.</th>
                <th>Class</th>
                <th>Subject</th>
                <th>Exam</th>
                <th>Marks</th>
                <th>Grade</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredResults.map((r) => {
                const percentage = (r.marks / r.total) * 100;
                const isPassed = percentage >= 50;

                return (
                  <tr key={r.id}>
                    <td><strong>{r.student}</strong></td>
                    <td>{r.admission}</td>
                    <td>{r.className}</td>
                    <td>{r.subject}</td>
                    <td>{r.exam}</td>
                    <td>{r.marks}/{r.total}</td>
                    <td><strong>{getGrade(r.marks, r.total)}</strong></td>
                    <td>
                      <span className={`badge ${isPassed ? "passed" : "failed"}`}>
                        {isPassed ? "Passed" : "Failed"}
                      </span>
                    </td>
                    <td>
                      <div className="flex gap-2">
                        <button
                          className="edit-btn"
                          onClick={() => handleEdit(r)}
                        >
                          Edit
                        </button>
                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(r.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredResults.length === 0 && (
                <tr>
                  <td colSpan={9} className="p-10 text-center">
                    No results found.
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
