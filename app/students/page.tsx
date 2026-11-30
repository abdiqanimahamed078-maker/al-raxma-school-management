
"use client";

import { useMemo, useState } from "react";

type Student = {
  id: number;
  admission_no: string;
  first_name: string;
  last_name: string;
  gender: string;
  phone: string;
  status: string;
};

const emptyForm = {
  admission_no: "",
  first_name: "",
  last_name: "",
  gender: "",
  phone: "",
  status: "Active",
};

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([
    {
      id: 1,
      admission_no: "123",
      first_name: "Abdiqani",
      last_name: "Mahamed Hassan",
      gender: "Male",
      phone: "4568008",
      status: "Active",
    },
  ]);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);

  const filtered = useMemo(
    () =>
      students.filter((s) =>
        `${s.first_name} ${s.last_name} ${s.admission_no}`
          .toLowerCase()
          .includes(search.toLowerCase())
      ),
    [students, search]
  );

  function openAddForm() {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  }

  function editStudent(student: Student) {
    setEditingId(student.id);
    setForm({
      admission_no: student.admission_no,
      first_name: student.first_name,
      last_name: student.last_name,
      gender: student.gender,
      phone: student.phone,
      status: student.status,
    });
    setShowForm(true);
  }

  function saveStudent(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (editingId !== null) {
      setStudents((previous) =>
        previous.map((student) =>
          student.id === editingId
            ? { ...form, id: editingId }
            : student
        )
      );
    } else {
      setStudents((previous) => [
        ...previous,
        { ...form, id: Date.now() },
      ]);
    }

    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  }

  function deleteStudent(id: number) {
    if (confirm("Are you sure you want to delete this student?")) {
      setStudents((previous) =>
        previous.filter((student) => student.id !== id)
      );
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 p-5 text-slate-900 md:p-8">
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <a href="/" className="text-sm text-green-700 hover:underline">
              ← Back to Dashboard
            </a>

            <h1 className="mt-3 text-3xl font-bold">
              Student Management
            </h1>

            <p className="mt-2 text-slate-500">
              Manage and organize your school students.
            </p>
          </div>

          <button
            onClick={openAddForm}
            className="rounded-xl bg-green-700 px-5 py-3 font-semibold text-white hover:bg-green-800"
          >
            + Add New Student
          </button>
        </div>

        {/* STATISTICS */}
        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-slate-500">Total Students</p>
            <h2 className="mt-2 text-3xl font-bold text-green-800">
              {students.length}
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-slate-500">Active Students</p>
            <h2 className="mt-2 text-3xl font-bold text-green-800">
              {students.filter((s) => s.status === "Active").length}
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-slate-500">Inactive Students</p>
            <h2 className="mt-2 text-3xl font-bold text-orange-600">
              {students.filter((s) => s.status === "Inactive").length}
            </h2>
          </div>
        </div>

        {/* ADD / UPDATE FORM */}
        {showForm && (
          <form
            onSubmit={saveStudent}
            className="mb-6 rounded-2xl bg-white p-6 shadow-sm"
          >
            <h2 className="mb-5 text-xl font-bold text-slate-800">
              {editingId !== null
                ? "Update Student Information"
                : "Register New Student"}
            </h2>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

              {[
                ["admission_no", "Admission Number"],
                ["first_name", "First Name"],
                ["last_name", "Last Name"],
                ["phone", "Phone Number"],
              ].map(([key, label]) => (
                <label key={key} className="text-sm font-medium text-slate-700">
                  {label}

                  <input
                    required
                    type="text"
                    value={form[key as keyof typeof form]}
                    onChange={(e) =>
                      setForm({ ...form, [key]: e.target.value })
                    }
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-white p-3 text-slate-900 outline-none focus:border-green-600"
                  />
                </label>
              ))}

              <label className="text-sm font-medium text-slate-700">
                Gender

                <select
                  required
                  value={form.gender}
                  onChange={(e) =>
                    setForm({ ...form, gender: e.target.value })
                  }
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-white p-3 text-slate-900"
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </label>

              <label className="text-sm font-medium text-slate-700">
                Status

                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm({ ...form, status: e.target.value })
                  }
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-white p-3 text-slate-900"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </label>
            </div>

            {/* FORM BUTTONS */}
            <div className="mt-6 flex flex-wrap gap-3">

              <button
                type="submit"
                className="rounded-xl bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800"
              >
                {editingId !== null
                  ? "Update Student"
                  : "Save Student"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                  setForm(emptyForm);
                }}
                className="rounded-xl border border-slate-300 px-6 py-3 text-slate-700 hover:bg-slate-100"
              >
                Cancel
              </button>

            </div>
          </form>
        )}

        {/* STUDENT TABLE */}
        <section className="overflow-hidden rounded-2xl bg-white shadow-sm">

          <div className="flex flex-wrap items-center justify-between gap-4 border-b p-5">
            <h2 className="font-bold text-slate-800">
              All Students
            </h2>

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search students..."
              className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-900 placeholder:text-slate-400 sm:w-72"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-900">

              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="p-4">Admission No.</th>
                  <th className="p-4">Student Name</th>
                  <th className="p-4">Gender</th>
                  <th className="p-4">Phone</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>

              <tbody>
                {filtered.map((student) => (
                  <tr key={student.id} className="border-t hover:bg-slate-50">

                    <td className="p-4">
                      {student.admission_no}
                    </td>

                    <td className="p-4 font-semibold">
                      {student.first_name} {student.last_name}
                    </td>

                    <td className="p-4">
                      {student.gender}
                    </td>

                    <td className="p-4">
                      {student.phone}
                    </td>

                    <td className="p-4">
                      <span
                        className={`rounded-full px-3 py-1 ${
                          student.status === "Active"
                            ? "bg-green-100 text-green-800"
                            : "bg-orange-100 text-orange-800"
                        }`}
                      >
                        {student.status}
                      </span>
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-3">

                        <button
                          onClick={() => editStudent(student)}
                          className="font-semibold text-blue-600 hover:underline"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => deleteStudent(student.id)}
                          className="font-semibold text-red-600 hover:underline"
                        >
                          Delete
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}

                {filtered.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="p-12 text-center text-slate-400"
                    >
                      No students found. Add your first student.
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>
        </section>

        <p className="mt-5 text-center text-xs text-slate-400">
          AL-RAXMA School Management System
        </p>

      </div>
    </main>
  );
}
