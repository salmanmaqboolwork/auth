"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Alert } from "@/components/Alert";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Input } from "@/components/Input";
import { useAuth } from "@/hooks/useAuth";

export default function SignInPage() {
  const router = useRouter();
  const { user, initialLoading, signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!initialLoading && user) {
      router.replace("/dashboard");
    }
  }, [initialLoading, user, router]);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    const { error: authError } = await signIn(email, password);
    setLoading(false);

    if (authError) {
      setError(authError.message);
      return;
    }

    router.replace("/dashboard");
  };

  return (
    <div className="flex min-h-[calc(100vh-88px)] items-center justify-center px-4">
      <Card title="Welcome back" description="Sign in to continue to your dashboard.">
        <form onSubmit={onSubmit} className="space-y-4">
          {error ? <Alert type="error" message={error} /> : null}
          <Input
            id="signin-email"
            label="Email"
            type="email"
            placeholder="you@example.com"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <Input
            id="signin-password"
            label="Password"
            type="password"
            placeholder="********"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <Button type="submit" loading={loading}>
            Sign In
          </Button>
        </form>
        <div className="mt-4 flex flex-wrap gap-3 text-sm text-text/80">
          <Link href="/signup" className="text-primary hover:underline">
            Create account
          </Link>
          <Link href="/forgot-password" className="text-primary hover:underline">
            Forgot password?
          </Link>
        </div>
      </Card>
    </div>
  );
}
