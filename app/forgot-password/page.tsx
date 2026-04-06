"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { Alert } from "@/components/Alert";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Input } from "@/components/Input";
import { supabase } from "@/lib/supabase";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    const redirectTo = `${window.location.origin}/reset-password`;
    const { error: authError } = await supabase.auth.resetPasswordForEmail(email, { redirectTo });
    setLoading(false);

    if (authError) {
      setError(authError.message);
      return;
    }

    setSuccess("Reset email sent. Please check your inbox.");
  };

  return (
    <div className="flex min-h-[calc(100vh-88px)] items-center justify-center px-4">
      <Card title="Forgot password" description="We will send you a link to reset your password.">
        <form onSubmit={onSubmit} className="space-y-4">
          {error ? <Alert type="error" message={error} /> : null}
          {success ? <Alert type="success" message={success} /> : null}
          <Input
            id="forgot-email"
            label="Email"
            type="email"
            placeholder="you@example.com"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <Button type="submit" loading={loading}>
            Send reset email
          </Button>
        </form>
        <p className="mt-4 text-sm text-text/80">
          Back to{" "}
          <Link href="/signin" className="text-primary hover:underline">
            Sign in
          </Link>
        </p>
      </Card>
    </div>
  );
}
