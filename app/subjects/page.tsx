
"use client";

import { useState } from "react";

type Subject = {
  code: string;
  name: string;
  level: string;
  classes: string;
};

const initialSubjects: Subject[] = [
  { code: "MAT", name: "Mathematics", level: "Primary & Secondary", classes: "Grade 1-8, Form 1-4" },
  { code: "SOM", name: "Somali", level: "Primary & Secondary", classes: "Grade 1-8, Form 1-4" },
  { code: "ENG", name: "English", level: "Primary & Secondary", classes: "Grade 1-8, Form 1-4" },
  { code: "ARB", name: "Arabic", level: "Primary & Secondary", classes: "Grade 1-8, Form 1-4" },
  { code: "ISL", name: "Islamic Studies", level: "Primary & Secondary", classes: "Grade 1-8, Form 1-4" },
  { code: "SCI", name: "Science", level: "Primary", classes: "Grade 1-8" },
  { code: "BIO", name: "Biology", level: "Secondary", classes: "Form 1-4" },
  { code: "CHE", name: "Chemistry", level: "Secondary", classes: "Form 1-4" },
  { code: "PHY", name: "Physics", level: "Secondary", classes: "Form 1-4" },
];

export default function SubjectsPage() {
  const [subjects, setSubjects] = useState<Subject[]>(initialSubjects);
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [level, setLevel] = useState("Primary");
  const [editCode, setEditCode] = useState<string | null>(null);

  function saveSubject(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!code.trim() || !name.trim()) {
      alert("Please enter subject code and name.");
      return;
    }

    const cleanCode = code.trim().toUpperCase();

    if (editCode === null && subjects.some(s => s.code === cleanCode)) {
      alert("This subject code already exists.");
      return;
    }

    if (editCode !== null) {
      setSubjects(subjects.map(s =>
        s.code === editCode
          ? {
              code: cleanCode,
              name: name.trim(),
              level,
              classes: level === "Primary" ? "Grade 1-8" :
                level === "Secondary" ? "Form 1-4" :
                "Grade 1-8, Form 1-4"
            }
          : s
      ));
      setEditCode(null);
    } else {
      setSubjects([
        ...subjects,
        {
          code: cleanCode,
          name: name.trim(),
          level,
          classes: level === "Primary" ? "Grade 1-8" :
            level === "Secondary" ? "Form 1-4" :
            "Grade 1-8, Form 1-4"
        }
      ]);
    }

    setCode("");
    setName("");
    setLevel("Primary");
  }

  function editSubject(subject: Subject) {
    setCode(subject.code);
    setName(subject.name);
    setLevel(subject.level);
    setEditCode(subject.code);
  }

  function deleteSubject(subjectCode: string) {
    if (confirm("Are you sure you want to delete this subject?")) {
      setSubjects(subjects.filter(s => s.code !== subjectCode));
    }
  }

  function cancelEdit() {
    setCode("");
    setName("");
    setLevel("Primary");
    setEditCode(null);
  }

  return (
    <main className="min-h-screen bg-gray-50 p-6 text-gray-800">
      <div className="mx-auto max-w-6xl">

        <h1 className="text-3xl font-bold text-green-900">
          Subjects Management
        </h1>
        <p className="mb-6 text-sm text-gray-500">
          Manage all school subjects
        </p>

        <div className="mb-6 rounded-xl bg-white p-5 shadow">
          <p className="text-sm text-gray-500">Total Subjects</p>
          <h2 className="mt-2 text-3xl font-bold text-green-800">
            {subjects.length}
          </h2>
        </div>

        <form
          onSubmit={saveSubject}
          className="mb-8 grid gap-4 rounded-xl border border-green-100 bg-white p-6 shadow md:grid-cols-4"
        >
          <input
            type="text"
            placeholder="Subject Code"
            className="rounded-lg border p-3"
            value={code}
            onChange={e => setCode(e.target.value)}
          />

          <input
            type="text"
            placeholder="Subject Name"
            className="rounded-lg border p-3"
            value={name}
            onChange={e => setName(e.target.value)}
          />

          <select
            className="rounded-lg border p-3"
            value={level}
            onChange={e => setLevel(e.target.value)}
          >
            <option value="Primary">Primary</option>
            <option value="Secondary">Secondary</option>
            <option value="Primary & Secondary">Primary & Secondary</option>
          </select>

          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 rounded-lg bg-green-800 p-3 font-semibold text-white hover:bg-green-900"
            >
              {editCode !== null ? "Update Subject" : "Add Subject"}
            </button>

            {editCode !== null && (
              <button
                type="button"
                onClick={cancelEdit}
                className="rounded-lg bg-gray-500 px-3 text-white"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        <div className="overflow-x-auto rounded-xl border bg-white shadow">
          <table className="w-full text-left text-sm">
            <thead className="bg-green-800 text-white">
              <tr>
                <th className="p-4">#</th>
                <th className="p-4">Code</th>
                <th className="p-4">Subject</th>
                <th className="p-4">Level</th>
                <th className="p-4">Classes</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {subjects.map((subject, index) => (
                <tr key={subject.code} className="border-t hover:bg-green-50">
                  <td className="p-4">{index + 1}</td>
                  <td className="p-4 font-bold text-green-900">
                    {subject.code}
                  </td>
                  <td className="p-4">{subject.name}</td>
                  <td className="p-4">{subject.level}</td>
                  <td className="p-4">{subject.classes}</td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => editSubject(subject)}
                        className="rounded bg-yellow-500 px-3 py-2 text-white"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => deleteSubject(subject.code)}
                        className="rounded bg-red-600 px-3 py-2 text-white"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {subjects.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-gray-500">
                    No subjects registered yet.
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
