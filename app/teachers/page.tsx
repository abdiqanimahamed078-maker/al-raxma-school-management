
"use client";

import { useState } from "react";

type Teacher = {
  id: number;
  name: string;
  phone: string;
  subject: string;
};

export default function TeachersPage() {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState<number | null>(null);

  function saveTeacher(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim() || !phone.trim() || !subject.trim()) {
      alert("Fadlan buuxi dhammaan meelaha.");
      return;
    }

    if (editId !== null) {
      setTeachers(
        teachers.map((teacher) =>
          teacher.id === editId
            ? { ...teacher, name, phone, subject }
            : teacher
        )
      );
      setEditId(null);
    } else {
      setTeachers([
        ...teachers,
        { id: Date.now(), name, phone, subject },
      ]);
    }

    setName("");
    setPhone("");
    setSubject("");
  }

  function editTeacher(teacher: Teacher) {
    setName(teacher.name);
    setPhone(teacher.phone);
    setSubject(teacher.subject);
    setEditId(teacher.id);
  }

  function deleteTeacher(id: number) {
    if (confirm("Ma hubtaa inaad tirtirayso macallinkan?")) {
      setTeachers(teachers.filter((teacher) => teacher.id !== id));
    }
  }

  const filteredTeachers = teachers.filter((teacher) =>
    `${teacher.name} ${teacher.phone} ${teacher.subject}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-gray-100 p-6 text-gray-800">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-2 text-3xl font-bold text-blue-900">
          Al-Raxma School
        </h1>
        <h2 className="mb-6 text-xl font-semibold">Macallimiinta</h2>

        <form
          onSubmit={saveTeacher}
          className="mb-8 grid gap-4 rounded-xl bg-white p-6 shadow md:grid-cols-4"
        >
          <input
            className="rounded-lg border p-3"
            placeholder="Magaca macallinka"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            className="rounded-lg border p-3"
            placeholder="Telefoonka"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <input
            className="rounded-lg border p-3"
            placeholder="Maadada uu dhigo"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />
          <button className="rounded-lg bg-blue-700 p-3 font-semibold text-white hover:bg-blue-800">
            {editId !== null ? "Cusboonaysii" : "Ku dar macallin"}
          </button>
        </form>

        <input
          className="mb-5 w-full rounded-lg border bg-white p-3"
          placeholder="Raadi macallin..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="overflow-x-auto rounded-xl bg-white shadow">
          <table className="w-full text-left">
            <thead className="bg-blue-900 text-white">
              <tr>
                <th className="p-4">Magaca</th>
                <th className="p-4">Telefoonka</th>
                <th className="p-4">Maadada</th>
                <th className="p-4">Ficil</th>
              </tr>
            </thead>
            <tbody>
              {filteredTeachers.map((teacher) => (
                <tr key={teacher.id} className="border-b">
                  <td className="p-4">{teacher.name}</td>
                  <td className="p-4">{teacher.phone}</td>
                  <td className="p-4">{teacher.subject}</td>
                  <td className="flex gap-2 p-4">
                    <button
                      type="button"
                      onClick={() => editTeacher(teacher)}
                      className="rounded bg-yellow-500 px-3 py-2 text-white"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteTeacher(teacher.id)}
                      className="rounded bg-red-600 px-3 py-2 text-white"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {filteredTeachers.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-6 text-center text-gray-500">
                    Macallimiin lama helin.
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
