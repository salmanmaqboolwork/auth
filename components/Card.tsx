import type { PropsWithChildren } from "react";

type CardProps = PropsWithChildren<{
  title: string;
  description?: string;
}>;

export function Card({ title, description, children }: CardProps) {
  return (
    <div className="w-full max-w-md rounded-2xl border border-text/10 bg-background p-6 shadow-sm sm:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-text">{title}</h1>
        {description ? <p className="mt-1 text-sm text-text/70">{description}</p> : null}
      </div>
      {children}
    </div>
  );
}
