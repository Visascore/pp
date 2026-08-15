"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false);
    if (error) {
      setError("Login incorrect. Check the email and password and retry.");
      return;
    }
    router.replace("/admin");
    router.refresh();
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0B3B8C] px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm border-2 border-black bg-white shadow-win-lg"
      >
        <div
          className="flex h-7 items-center justify-center border-b-2 border-black"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to bottom, #000 0px, #000 1px, #fff 1px, #fff 3px)",
          }}
        >
          <span className="bg-white px-2 font-pixel text-[10px] text-black">
            System Login
          </span>
        </div>

        <div className="space-y-4 bg-platinum p-6">
          <p className="text-xs text-ink">
            Sign in to add case studies, images, and sections.
          </p>

          <label className="block text-xs">
            Email
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full border-2 border-black bg-white px-2 py-1.5 text-sm shadow-inset outline-none"
              autoComplete="email"
            />
          </label>

          <label className="block text-xs">
            Password
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full border-2 border-black bg-white px-2 py-1.5 text-sm shadow-inset outline-none"
              autoComplete="current-password"
            />
          </label>

          {error && (
            <p className="border-2 border-black bg-white px-2 py-1.5 text-xs text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full border-2 border-black bg-white py-1.5 font-pixel text-[10px] shadow-win active:translate-y-[1px] active:shadow-none disabled:opacity-60"
          >
            {loading ? "Checking…" : "Log In"}
          </button>

          <a
            href="/"
            className="block text-center text-[11px] underline decoration-dotted underline-offset-2"
          >
            ← back to desktop
          </a>
        </div>
      </form>
    </div>
  );
}
