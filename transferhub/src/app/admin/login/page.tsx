"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { GlassCard, SectionHeading } from "@/components/ui/GlassCard";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@transferhub.app");
  const [password, setPassword] = useState("TransferHub!2026");
  const [csrf, setCsrf] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/api/admin/auth")
      .then((r) => r.json())
      .then((d) => setCsrf(d.csrfToken))
      .catch(() => setError("Could not initialize secure session"));
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-csrf-token": csrf,
        },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Login failed");
        const csrfRes = await fetch("/api/admin/auth");
        const csrfData = await csrfRes.json();
        setCsrf(csrfData.csrfToken);
        return;
      }
      router.push("/admin");
    } catch {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md items-center px-4 py-16">
      <GlassCard className="w-full p-6" hover={false}>
        <SectionHeading
          eyebrow="Secure admin"
          title="Sign in"
          subtitle="JWT session · CSRF · rate limited · validated input"
        />
        <form onSubmit={onSubmit} className="space-y-4">
          <label className="block text-sm">
            <span className="mb-1.5 block text-[var(--text-dim)]">Email</span>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              required
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-soft)] px-3 py-3 outline-none"
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1.5 block text-[var(--text-dim)]">Password</span>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              required
              minLength={8}
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-soft)] px-3 py-3 outline-none"
            />
          </label>
          {error && <p className="text-sm text-rose-300">{error}</p>}
          <button
            type="submit"
            disabled={loading || !csrf}
            className="w-full rounded-xl bg-emerald-500 py-3 text-sm font-bold text-black disabled:opacity-50"
          >
            {loading ? "Signing in…" : "Enter dashboard"}
          </button>
        </form>
        <p className="mt-4 text-xs text-[var(--text-dim)]">
          Demo: admin@transferhub.app / TransferHub!2026 —{" "}
          <Link href="/docs" className="text-[var(--accent)]">
            security notes
          </Link>
        </p>
      </GlassCard>
    </div>
  );
}
