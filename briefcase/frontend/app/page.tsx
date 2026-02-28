"use client";

import { useAuth, useUser, SignInButton } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function LandingPage() {
  const { isSignedIn } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isSignedIn) {
      router.push("/brief");
    }
  }, [isSignedIn, router]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4">
      <p className="mb-6 text-[11px] uppercase tracking-widest text-gray-500">
        BRIEFCASE
      </p>

      <h1 className="mb-4 text-center text-5xl font-light text-white">
        Your inbox, intelligently summarized.
      </h1>

      <p className="mb-10 max-w-lg text-center text-lg text-gray-400">
        Connect Gmail and get a clear brief of what actually needs your
        attention — every morning.
      </p>

      <SignInButton
        mode="modal"
        forceRedirectUrl="/brief"
      >
        <button className="rounded-lg bg-white px-8 py-3 text-sm font-medium text-black transition-colors hover:bg-gray-100">
          Connect Gmail →
        </button>
      </SignInButton>

      <p className="mt-4 text-xs text-gray-500">
        Read-only access. We never store your emails.
      </p>
    </div>
  );
}
