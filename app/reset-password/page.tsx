"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { Alert } from "@/components/Alert";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Input } from "@/components/Input";
import { supabase } from "@/lib/supabase";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    const { error: authError } = await supabase.auth.updateUser({ password });
    setLoading(false);

    if (authError) {
      setError(authError.message);
      return;
    }

    setSuccess("Password updated successfully. You can now sign in.");
    setPassword("");
  };

  return (
    <div className="flex min-h-[calc(100vh-88px)] items-center justify-center px-4">
      <Card title="Reset password" description="Enter your new password below.">
        <form onSubmit={onSubmit} className="space-y-4">
          {error ? <Alert type="error" message={error} /> : null}
          {success ? <Alert type="success" message={success} /> : null}
          <Input
            id="reset-password"
            label="New password"
            type="password"
            placeholder="Enter a new password"
            required
            minLength={6}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <Button type="submit" loading={loading}>
            Update password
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
