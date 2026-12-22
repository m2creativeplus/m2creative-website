"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import MainLayout from "@/components/layout/MainLayout";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [totp, setTotp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await signIn("credentials", {
      email,
      password,
      totp,
      redirect: false,
    });

    if (res?.error) {
      setError("Invalid credentials or authenticator code");
      setLoading(false);
    } else {
      router.push("/admin");
      router.refresh();
    }
  };

  return (
    <MainLayout>
      <div className="min-h-[75vh] flex items-center justify-center bg-[#09090b] px-6 py-20">
        <div className="bg-[#141417] p-8 sm:p-10 border border-white/15 max-w-md w-full">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C9A84C] text-center mb-2">
            M2-ORG-001 // RESTRICTED ACCESS
          </p>
          <h1 className="text-2xl font-bold text-white mb-6 text-center">
            M2 Operations Console
          </h1>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-2"
              >
                Admin Email (if required)
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#09090b] border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#C9A84C]"
              />
            </div>
            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-2"
              >
                Access Passphrase
              </label>
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#09090b] border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#C9A84C]"
                required
              />
            </div>
            <div>
              <label
                htmlFor="admin-totp"
                className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-2"
              >
                Authenticator Code (6-digit TOTP, if enabled)
              </label>
              <input
                id="admin-totp"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                placeholder="000000"
                value={totp}
                onChange={(e) => setTotp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                className="w-full bg-[#09090b] border border-white/15 px-4 py-3 text-sm font-mono tracking-[0.25em] text-white focus:outline-none focus:border-[#C9A84C]"
              />
            </div>
            {error && (
              <p className="text-red-400 text-xs font-mono" role="alert">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#C9A84C] text-[#09090b] py-3 text-xs font-mono font-bold uppercase tracking-[0.18em] hover:bg-[#e2b65d] transition-colors disabled:opacity-50"
            >
              {loading ? "Verifying..." : "Sign In"}
            </button>
          </form>
        </div>
      </div>
    </MainLayout>
  );
}
