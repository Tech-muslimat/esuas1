"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/#paths");
  }, [router]);

  return (
    <main className="min-h-screen bg-[#fdf8fc] flex items-center justify-center p-6 text-center text-[#2b1a2e]">
      <div className="max-w-md space-y-3 rounded-2xl border border-[#ead8e8] bg-white p-6 shadow-sm">
        <p className="text-base font-bold">No registration or account needed</p>
        <p className="text-sm text-[#6a566d]">
          Esuas opens anonymously without names, phone numbers, or sign-up forms. Taking you to
          choose your learning path now.
        </p>
        <Link
          href="/#paths"
          className="inline-flex items-center justify-center rounded-xl bg-[#7a2e7e] px-4 py-2 text-sm font-semibold text-white no-underline"
        >
          Choose your learning path
        </Link>
      </div>
    </main>
  );
}
