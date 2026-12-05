
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../lib/supabase";

export default function ResetPasswordPage() {
  const router = useRouter();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("Verifying reset link...");
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;

    async function verifyLink() {
      const url = new URL(window.location.href);
      const code = url.searchParams.get("code");

      if (code) {
        const { error } =
          await supabase.auth.exchangeCodeForSession(code);

        if (error) {
          if (active) {
            setMessage("Reset link is invalid or expired. Request a new link.");
          }
          return;
        }
      }

      const { data, error } = await supabase.auth.getSession();

      if (!active) return;

      if (error || !data.session) {
        setMessage("Reset session is missing. Please request a new reset link.");
        return;
      }

      setReady(true);
      setMessage("");
    }

    verifyLink();

    return () => {
      active = false;
    };
  }, []);

  async function handleUpdatePassword(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();
    setMessage("");

    if (password.length < 8) {
      setMessage("Password must be at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.updateUser({
      password,
    });

    if (error) {
      setMessage(error.message);
      setLoading(false);
      return;
    }

    setMessage("Password updated successfully!");

    await supabase.auth.signOut();

    setTimeout(() => {
      router.replace("/login");
    }, 2000);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-green-950 p-5">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <div className="mb-6 text-center">
          <div className="text-5xl">🎓</div>
          <h1 className="mt-4 text-2xl font-bold text-green-950">
            AL-RAXMA
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            School Management System
          </p>
        </div>

        <h2 className="mb-2 text-xl font-bold text-slate-900">
          Create New Password
        </h2>

        <p className="mb-6 text-sm text-slate-500">
          Enter your new password below.
        </p>

        {!ready ? (
          <div className="rounded-xl bg-amber-50 p-3 text-sm text-amber-800">
            {message}
          </div>
        ) : (
          <form onSubmit={handleUpdatePassword} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                New Password
              </label>
              <input
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter new password"
                className="w-full rounded-xl border border-slate-300 p-3 text-slate-900"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Confirm Password
              </label>
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                className="w-full rounded-xl border border-slate-300 p-3 text-slate-900"
              />
            </div>

            {message && (
              <div className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
                {message}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-green-800 p-3 font-semibold text-white hover:bg-green-900 disabled:opacity-50"
            >
              {loading ? "Updating..." : "Update Password"}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
