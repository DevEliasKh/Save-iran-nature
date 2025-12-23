import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Save Iran Nature",
  description:
    "An educational platform about Iran’s ecosystems, native species, and ways to care for nature.",
};

function MainNav() {
  return (
    <nav
      aria-label="Main navigation"
      className="mt-3 flex flex-wrap gap-3 text-sm text-zinc-700"
    >
      <Link
        href="/"
        className="rounded-full border border-transparent px-3 py-1 transition hover:border-zinc-300 hover:bg-zinc-50"
      >
        Home
      </Link>
      <Link
        href="/ecosystems"
        className="rounded-full border border-transparent px-3 py-1 transition hover:border-zinc-300 hover:bg-zinc-50"
      >
        Ecosystems
      </Link>
      <Link
        href="/species"
        className="rounded-full border border-transparent px-3 py-1 transition hover:border-zinc-300 hover:bg-zinc-50"
      >
        Species
      </Link>
      <Link
        href="/guidance"
        className="rounded-full border border-transparent px-3 py-1 transition hover:border-zinc-300 hover:bg-zinc-50"
      >
        How to help
      </Link>
    </nav>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground antialiased">
        <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-4 py-6 sm:px-6 lg:px-8">
          <header className="mb-8 border-b border-zinc-200 pb-4">
            <h1 className="text-xl font-semibold tracking-tight text-zinc-900">
              Save Iran Nature
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-zinc-600">
              A calm, educational guide to Iran’s ecosystems, native species, and
              everyday actions that protect them.
            </p>
            <MainNav />
          </header>
          <main className="flex-1 pb-8">{children}</main>
          <footer className="mt-8 border-t border-zinc-200 pt-4 text-xs text-zinc-500">
            <p>Early educational prototype – content is curated and evolving.</p>
          </footer>
        </div>
      </body>
    </html>
  );
}
