
"use client";

import { useState } from "react";

type Examination = {
  id: number;
  name: string;
  examType: string;
  className: string;
  subject: string;
  date: string;
  totalMarks: number;
};

const primarySubjects = [
  "SOC",
  "SCI",
  "SOM",
  "MATH",
  "ICT",
  "ISL",
  "ARB",
  "ENG",
];

const secondarySubjects = [
  "ICT",
  "ENG",
  "CHEM",
  "PHY",
  "MATH",
  "GEO",
  "HIS",
  "ISL",
  "ARB",
  "SOM",
  "BIO",
];

export default function ExaminationsPage() {
  const [examinations, setExaminations] = useState<Examination[]>([]);

  const [examType, setExamType] = useState("Mid-Term");
  const [className, setClassName] = useState("");
  const [subject, setSubject] = useState("");
  const [date, setDate] = useState("");
  const [totalMarks, setTotalMarks] = useState("100");
  const [editId, setEditId] = useState<number | null>(null);

  const availableSubjects = className.startsWith("Grade")
    ? primarySubjects
    : className.startsWith("Form")
    ? secondarySubjects
    : [];

  function saveExamination(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!className || !subject || !date || !totalMarks) {
      alert("Please fill in all fields.");
      return;
    }

    const examData = {
      name: `${subject} - ${examType}`,
      examType,
      className,
      subject,
      date,
      totalMarks: Number(totalMarks),
    };

    if (editId !== null) {
      setExaminations((previous) =>
        previous.map((exam) =>
          exam.id === editId
            ? { ...exam, ...examData }
            : exam
        )
      );
    } else {
      setExaminations((previous) => [
        ...previous,
        {
          id: Date.now(),
          ...examData,
        },
      ]);
    }

    resetForm();
  }

  function resetForm() {
    setExamType("Mid-Term");
    setClassName("");
    setSubject("");
    setDate("");
    setTotalMarks("100");
    setEditId(null);
  }

  function editExamination(exam: Examination) {
    setExamType(exam.examType);
    setClassName(exam.className);
    setSubject(exam.subject);
    setDate(exam.date);
    setTotalMarks(String(exam.totalMarks));
    setEditId(exam.id);
  }

  function deleteExamination(id: number) {
    if (confirm("Are you sure you want to delete this examination?")) {
      setExaminations((previous) =>
        previous.filter((exam) => exam.id !== id)
      );
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 p-6 text-gray-800">
      <div className="mx-auto max-w-7xl">

        <h1 className="text-3xl font-bold text-green-900">
          Examinations Management
        </h1>

        <p className="mb-6 mt-1 text-sm text-gray-500">
          Create and manage school examinations
        </p>

        {/* Total Examinations */}
        <div className="mb-6 rounded-xl bg-white p-5 shadow">
          <p className="text-sm text-gray-500">
            Total Examinations
          </p>

          <p className="mt-2 text-3xl font-bold text-green-800">
            {examinations.length}
          </p>
        </div>

        {/* Examination Form */}
        <form
          onSubmit={saveExamination}
          className="mb-8 grid gap-4 rounded-xl bg-white p-6 shadow md:grid-cols-3"
        >

          {/* Exam Type */}
          <select
            className="rounded-lg border p-3"
            value={examType}
            onChange={(e) => setExamType(e.target.value)}
          >
            <option value="Mid-Term">Mid-Term</option>
            <option value="Final Examination">Final Examination</option>
            <option value="Monthly Test">Monthly Test</option>
            <option value="Quiz">Quiz</option>
            <option value="Mock Examination">Mock Examination</option>
          </select>

          {/* Select Class */}
          <select
            className="rounded-lg border p-3"
            value={className}
            onChange={(e) => {
              setClassName(e.target.value);
              setSubject("");
            }}
          >
            <option value="">Select Class</option>

            {[
              "Grade 1",
              "Grade 2",
              "Grade 3",
              "Grade 4",
              "Grade 5",
              "Grade 6",
              "Grade 7",
              "Grade 8",
              "Form 1",
              "Form 2",
              "Form 3",
              "Form 4",
            ].map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          {/* Select Subject */}
          <select
            className="rounded-lg border p-3"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            disabled={!className}
          >
            <option value="">Select Subject</option>

            {availableSubjects.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          {/* Examination Date */}
          <input
            type="date"
            className="rounded-lg border p-3"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          {/* Total Marks */}
          <input
            type="number"
            min="1"
            className="rounded-lg border p-3"
            placeholder="Total Marks"
            value={totalMarks}
            onChange={(e) => setTotalMarks(e.target.value)}
          />

          {/* Buttons */}
          <div className="flex gap-2 md:col-span-3">

            <button
              type="submit"
              className="rounded-lg bg-green-800 px-6 py-3 font-semibold text-white hover:bg-green-900"
            >
              {editId !== null
                ? "Update Examination"
                : "Add Examination"}
            </button>

            {editId !== null && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded-lg bg-gray-500 px-5 py-3 text-white"
              >
                Cancel
              </button>
            )}

          </div>
        </form>

        {/* Examinations Table */}
        <div className="overflow-x-auto rounded-xl bg-white shadow">

          <table className="w-full text-left text-sm">

            <thead className="bg-green-800 text-white">
              <tr>
                <th className="p-4">#</th>
                <th className="p-4">Exam Name</th>
                <th className="p-4">Type</th>
                <th className="p-4">Class</th>
                <th className="p-4">Subject</th>
                <th className="p-4">Date</th>
                <th className="p-4">Total Marks</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>

            <tbody>

              {examinations.map((exam, index) => (
                <tr
                  key={exam.id}
                  className="border-t hover:bg-green-50"
                >
                  <td className="p-4">{index + 1}</td>

                  <td className="p-4 font-semibold">
                    {exam.name}
                  </td>

                  <td className="p-4">
                    {exam.examType}
                  </td>

                  <td className="p-4">
                    {exam.className}
                  </td>

                  <td className="p-4">
                    {exam.subject}
                  </td>

                  <td className="p-4">
                    {exam.date}
                  </td>

                  <td className="p-4">
                    {exam.totalMarks}
                  </td>

                  <td className="p-4">
                    <div className="flex gap-2">

                      <button
                        type="button"
                        onClick={() => editExamination(exam)}
                        className="rounded bg-yellow-500 px-3 py-2 text-white"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => deleteExamination(exam.id)}
                        className="rounded bg-red-600 px-3 py-2 text-white"
                      >
                        Delete
                      </button>

                    </div>
                  </td>
                </tr>
              ))}

              {examinations.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="p-8 text-center text-gray-500"
                  >
                    No examinations registered yet.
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
