
"use client";

import { useEffect, useMemo, useState } from "react";
import { supabase } from "../lib/supabase";

type Student = {
  id: number;
  admission_no: string;
  first_name: string;
  last_name: string;
  gender: string;
  phone: string | null;
  status: string;
};

type StudentForm = {
  admission_no: string;
  first_name: string;
  last_name: string;
  gender: string;
  phone: string;
  status: string;
};

const emptyForm: StudentForm = {
  admission_no: "",
  first_name: "",
  last_name: "",
  gender: "",
  phone: "",
  status: "Active",
};

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<StudentForm>(emptyForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function loadStudents() {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("students")
      .select("id, admission_no, first_name, last_name, gender, phone, status")
      .order("created_at", { ascending: false });

    if (error) {
      setError(error.message);
    } else {
      setStudents((data || []) as Student[]);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadStudents();
  }, []);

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
    setError("");
    setSuccess("");
    setShowForm(true);
  }

  function editStudent(student: Student) {
    setEditingId(student.id);
    setForm({
      admission_no: student.admission_no,
      first_name: student.first_name,
      last_name: student.last_name,
      gender: student.gender,
      phone: student.phone || "",
      status: student.status,
    });
    setError("");
    setSuccess("");
    setShowForm(true);
  }

  async function saveStudent(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    const studentData = {
      admission_no: form.admission_no.trim(),
      first_name: form.first_name.trim(),
      last_name: form.last_name.trim(),
      gender: form.gender,
      phone: form.phone.trim() || null,
      status: form.status,
    };

    const result =
      editingId !== null
        ? await supabase
            .from("students")
            .update(studentData)
            .eq("id", editingId)
        : await supabase
            .from("students")
            .insert([studentData]);

    if (result.error) {
      setError(result.error.message);
      setSaving(false);
      return;
    }

    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
    setSuccess(
      editingId !== null
        ? "Student updated successfully."
        : "Student registered successfully."
    );

    await loadStudents();
    setSaving(false);
  }

  async function deleteStudent(id: number) {
    if (!confirm("Are you sure you want to delete this student?")) {
      return;
    }

    setError("");
    setSuccess("");

    const { error } = await supabase
      .from("students")
      .delete()
      .eq("id", id);

    if (error) {
      setError(error.message);
      return;
    }

    setSuccess("Student deleted successfully.");
    await loadStudents();
  }

  return (
    <main className="min-h-screen bg-slate-50 p-5 text-slate-900 md:p-8">
      <div className="mx-auto max-w-7xl">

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

        {error && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            Error: {error}
          </div>
        )}

        {success && (
          <div className="mb-5 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
            {success}
          </div>
        )}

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
                <label
                  key={key}
                  className="text-sm font-medium text-slate-700"
                >
                  {label}
                  <input
                    required={key !== "phone"}
                    type="text"
                    value={form[key as keyof StudentForm]}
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

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800 disabled:opacity-50"
              >
                {saving
                  ? "Saving..."
                  : editingId !== null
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
                {loading ? (
                  <tr>
                    <td colSpan={6} className="p-12 text-center text-slate-400">
                      Loading students...
                    </td>
                  </tr>
                ) : (
                  <>
                    {filtered.map((student) => (
                      <tr
                        key={student.id}
                        className="border-t hover:bg-slate-50"
                      >
                        <td className="p-4">{student.admission_no}</td>

                        <td className="p-4 font-semibold">
                          {student.first_name} {student.last_name}
                        </td>

                        <td className="p-4">{student.gender}</td>

                        <td className="p-4">{student.phone || "-"}</td>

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
                  </>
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
