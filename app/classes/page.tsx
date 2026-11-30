
"use client";

import { useState } from "react";

type SchoolClass = {
  id: number;
  className: string;
  level: string;
  section: string;
  room: string;
  capacity: number;
};

export default function ClassesPage() {
  const [classes, setClasses] = useState<SchoolClass[]>([]);
  const [className, setClassName] = useState("");
  const [level, setLevel] = useState("");
  const [section, setSection] = useState("");
  const [room, setRoom] = useState("");
  const [capacity, setCapacity] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState<number | null>(null);

  function saveClass(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (
      !className.trim() ||
      !level ||
      !section.trim() ||
      !room.trim() ||
      !capacity ||
      Number(capacity) < 1
    ) {
      alert("Please fill in all fields correctly.");
      return;
    }

    const classData = {
      className,
      level,
      section,
      room,
      capacity: Number(capacity),
    };

    if (editId !== null) {
      setClasses(
        classes.map((item) =>
          item.id === editId ? { ...item, ...classData } : item
        )
      );
      setEditId(null);
    } else {
      setClasses([
        ...classes,
        { id: Date.now(), ...classData },
      ]);
    }

    clearForm();
  }

  function clearForm() {
    setClassName("");
    setLevel("");
    setSection("");
    setRoom("");
    setCapacity("");
    setEditId(null);
  }

  function editClass(item: SchoolClass) {
    setClassName(item.className);
    setLevel(item.level);
    setSection(item.section);
    setRoom(item.room);
    setCapacity(String(item.capacity));
    setEditId(item.id);
  }

  function deleteClass(id: number) {
    if (confirm("Are you sure you want to delete this class?")) {
      setClasses(classes.filter((item) => item.id !== id));
    }
  }

  const filteredClasses = classes.filter((item) =>
    `${item.className} ${item.level} ${item.section} ${item.room}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-gray-100 p-6 text-gray-800">
      <div className="mx-auto max-w-6xl">

        <h1 className="mb-2 text-3xl font-bold text-green-900">
          Al-Raxma School
        </h1>

        <h2 className="mb-6 text-xl font-semibold">
          Classes Management
        </h2>

        <div className="mb-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl bg-white p-5 shadow">
            <p className="text-gray-500">Total Classes</p>
            <h3 className="mt-2 text-3xl font-bold text-green-800">
              {classes.length}
            </h3>
          </div>

          <div className="rounded-xl bg-white p-5 shadow">
            <p className="text-gray-500">Primary Classes</p>
            <h3 className="mt-2 text-3xl font-bold text-green-800">
              {classes.filter((c) => c.level === "Primary").length}
            </h3>
          </div>

          <div className="rounded-xl bg-white p-5 shadow">
            <p className="text-gray-500">Secondary Classes</p>
            <h3 className="mt-2 text-3xl font-bold text-green-800">
              {classes.filter((c) => c.level === "Secondary").length}
            </h3>
          </div>
        </div>

        <form
          onSubmit={saveClass}
          className="mb-8 grid gap-4 rounded-xl bg-white p-6 shadow md:grid-cols-3"
        >
          <input
            className="rounded-lg border p-3"
            placeholder="Class Name (e.g. Grade 1)"
            value={className}
            onChange={(e) => setClassName(e.target.value)}
          />

          <select
            className="rounded-lg border p-3"
            value={level}
            onChange={(e) => setLevel(e.target.value)}
          >
            <option value="">Select Level</option>
            <option value="Primary">Primary</option>
            <option value="Secondary">Secondary</option>
          </select>

          <input
            className="rounded-lg border p-3"
            placeholder="Section (e.g. A)"
            value={section}
            onChange={(e) => setSection(e.target.value)}
          />

          <input
            className="rounded-lg border p-3"
            placeholder="Room Number"
            value={room}
            onChange={(e) => setRoom(e.target.value)}
          />

          <input
            type="number"
            min="1"
            className="rounded-lg border p-3"
            placeholder="Student Capacity"
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
          />

          <button
            type="submit"
            className="rounded-lg bg-green-700 p-3 font-semibold text-white hover:bg-green-800"
          >
            {editId !== null ? "Update Class" : "Add Class"}
          </button>

          {editId !== null && (
            <button
              type="button"
              onClick={clearForm}
              className="rounded-lg bg-gray-500 p-3 text-white"
            >
              Cancel Edit
            </button>
          )}
        </form>

        <input
          className="mb-5 w-full rounded-lg border bg-white p-3"
          placeholder="Search classes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="overflow-x-auto rounded-xl bg-white shadow">
          <table className="w-full text-left">
            <thead className="bg-green-900 text-white">
              <tr>
                <th className="p-4">Class Name</th>
                <th className="p-4">Level</th>
                <th className="p-4">Section</th>
                <th className="p-4">Room</th>
                <th className="p-4">Capacity</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredClasses.map((item) => (
                <tr key={item.id} className="border-b">
                  <td className="p-4 font-semibold">
                    {item.className}
                  </td>
                  <td className="p-4">{item.level}</td>
                  <td className="p-4">{item.section}</td>
                  <td className="p-4">{item.room}</td>
                  <td className="p-4">{item.capacity}</td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => editClass(item)}
                        className="rounded bg-yellow-500 px-3 py-2 text-white"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => deleteClass(item.id)}
                        className="rounded bg-red-600 px-3 py-2 text-white"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredClasses.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-6 text-center text-gray-500">
                    No classes found.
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
