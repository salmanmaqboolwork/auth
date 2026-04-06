"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Alert } from "@/components/Alert";
import { AuthGuard } from "@/components/AuthGuard";
import { Button } from "@/components/Button";
import { useAuth } from "@/hooks/useAuth";

export default function DashboardPage() {
  const router = useRouter();
  const { user, signOut } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onLogout = async () => {
    setError("");
    setLoading(true);
    const { error: authError } = await signOut();
    setLoading(false);

    if (authError) {
      setError(authError.message);
      return;
    }

    router.replace("/signin");
  };

  return (
    <AuthGuard>
      <div className="mx-auto flex min-h-[calc(100vh-88px)] w-full max-w-4xl flex-col px-4 py-8 sm:px-6">
        <div className="rounded-2xl border border-text/10 bg-background p-6 shadow-sm">
          <h1 className="text-2xl font-semibold text-text">Dashboard</h1>
          <p className="mt-2 text-sm text-text/70">You are signed in as:</p>
          <p className="mt-1 font-medium text-primary">{user?.email}</p>

          {error ? (
            <div className="mt-4">
              <Alert type="error" message={error} />
            </div>
          ) : null}

          <iframe src="https://retoolproagency.retool.com/embedded/public/2a928221-a722-4539-8b1b-7cbec70d8d98" width="100%" height="800px"></iframe>

          <div className="mt-6 max-w-44">
            <Button type="button" loading={loading} onClick={onLogout}>
              Sign Out
            </Button>
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}
