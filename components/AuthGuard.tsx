"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import type { ReactNode } from "react";

type AuthGuardProps = {
  children: ReactNode;
};

export function AuthGuard({ children }: AuthGuardProps) {
  const router = useRouter();
  const { user, initialLoading } = useAuth();

  useEffect(() => {
    if (!initialLoading && !user) {
      router.replace("/signin");
    }
  }, [initialLoading, user, router]);

  if (initialLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-text/70">Checking session...</div>
    );
  }

  if (!user) {
    return null;
  }

  return <>{children}</>;
}
