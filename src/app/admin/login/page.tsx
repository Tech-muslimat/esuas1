"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  LogIn,
  Sparkles,
} from "lucide-react";
import logoImg from "@assets/logo.png";
import { QuickExitButton } from "@/components/landing/QuickExitCover";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import {
  authenticateAdmin,
  DEMO_ADMIN_EMAIL,
  DEMO_ADMIN_PASSCODE,
  getAdminSession,
  setAdminSession,
} from "@/lib/admin-auth";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [passcode, setPasscode] = useState("");
  const [showPasscode, setShowPasscode] = useState(false);
  const [error, setError] = useState("");
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    const existing = getAdminSession();
    if (existing) {
      router.replace("/admin");
      return;
    }
    setCheckingSession(false);
  }, [router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !passcode.trim()) {
      setError("Please enter both your admin email and passcode.");
      return;
    }

    const matched = authenticateAdmin(email, passcode);
    if (!matched) {
      setError(
        "Invalid or suspended admin credentials. Use the demo credentials below or check your passcode."
      );
      return;
    }

    setAdminSession({
      email: matched.email,
      name: matched.name,
      role: matched.role,
      signedInAt: new Date().toISOString(),
    });
    router.push("/admin");
  };

  const fillDemoCredentials = () => {
    setEmail(DEMO_ADMIN_EMAIL);
    setPasscode(DEMO_ADMIN_PASSCODE);
    setError("");
  };

  if (checkingSession) {
    return (
      <div className="min-h-screen bg-[#fdf8fc] flex items-center justify-center p-4 text-sm text-[#6a566d]">
        Checking admin session...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fdf8fc] bg-[radial-gradient(ellipse_at_top,_rgba(122,46,126,0.11),_transparent_60%)] text-[#2b1a2e] antialiased flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-[#ead8e8]/80 bg-[#fdf8fc]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-3 px-5 py-3">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-[1.15rem] font-extrabold tracking-tight text-[#7a2e7e] no-underline"
          >
            <Image
              src={logoImg}
              alt="እሷስ logo"
              className="h-9 w-9 rounded-xl object-cover shadow-sm ring-1 ring-[#7a2e7e]/15"
              priority
            />
            <span>እሷስ Admin</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#ead8e8] bg-white px-3 py-2 text-xs sm:text-sm font-medium text-[#2b1a2e] no-underline shadow-xs transition-colors hover:bg-[#f1dff0]/60"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
            <QuickExitButton />
          </div>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md space-y-6">
          <div className="text-center space-y-3">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white p-1.5 shadow-md ring-1 ring-[#ead8e8]">
              <Image
                src={logoImg}
                alt="እሷስ"
                className="h-full w-full rounded-xl object-cover"
              />
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#2b1a2e]">
              Sign in to Admin Dashboard
            </h1>
          </div>

          <Card className="rounded-3xl border-[#ead8e8] bg-white/95 shadow-[0_20px_50px_rgba(122,46,126,0.10)] backdrop-blur-sm">
            <CardContent className="pt-7 px-6 pb-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="admin-email"
                    className="text-xs font-semibold block mb-1.5 text-[#2b1a2e]"
                  >
                    Admin Email / Username
                  </label>
                  <Input
                    id="admin-email"
                    type="text"
                    autoComplete="username"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@esuas.org"
                  />
                </div>

                <div>
                  <label
                    htmlFor="admin-passcode"
                    className="text-xs font-semibold block mb-1.5 text-[#2b1a2e]"
                  >
                    Passcode
                  </label>
                  <div className="relative">
                    <Input
                      id="admin-passcode"
                      type={showPasscode ? "text" : "password"}
                      autoComplete="current-password"
                      value={passcode}
                      onChange={(e) => setPasscode(e.target.value)}
                      placeholder="Enter admin passcode"
                      className="pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPasscode((prev) => !prev)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6a566d] hover:text-[#2b1a2e]"
                      aria-label={showPasscode ? "Hide passcode" : "Show passcode"}
                    >
                      {showPasscode ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {error && (
                  <p className="rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive font-medium">
                    {error}
                  </p>
                )}

                <Button type="submit" className="w-full">
                  <LogIn className="h-4 w-4" />
                  Sign In to Admin
                </Button>
              </form>

              <div className="mt-4 rounded-xl border border-[#ead8e8] bg-[#fdf8fc] p-3 text-xs space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-[#7a2e7e] inline-flex items-center gap-1">
                    <Sparkles className="h-3.5 w-3.5" />
                    Demo Admin Credentials
                  </span>
                  <button
                    type="button"
                    onClick={fillDemoCredentials}
                    className="font-semibold text-[#7a2e7e] underline hover:opacity-80"
                  >
                    Auto-fill
                  </button>
                </div>
                <p className="text-[#6a566d]">
                  Email: <code className="font-semibold text-[#2b1a2e]">{DEMO_ADMIN_EMAIL}</code>
                  <br />
                  Passcode: <code className="font-semibold text-[#2b1a2e]">{DEMO_ADMIN_PASSCODE}</code>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
