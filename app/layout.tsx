import type { Metadata } from "next";
import { ThemeToggle } from "@/components/ThemeToggle";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Auth App",
  description: "Supabase authentication with Next.js"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-background text-text antialiased">
        <header className="flex justify-end p-4 sm:p-6">
          <ThemeToggle />
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
