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
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-[#fdf8fc] px-5 text-center text-[#2b1a2e]">
      <p className="text-sm font-medium text-[#6a566d]">
        No registration or account is required. Opening anonymous learning experiences...
      </p>
      <Link
        href="/#paths"
        className="rounded-xl bg-[#7a2e7e] px-4 py-2 text-sm font-semibold text-white no-underline"
      >
        Choose Learning Experience
      </Link>
    </div>
  );
}
