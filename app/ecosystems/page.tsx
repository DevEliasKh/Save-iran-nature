import Link from "next/link";
import { ecosystems } from "../(content)/data/ecosystems";

export default function EcosystemsIndex() {
  return (
    <div className="space-y-4">
      <header className="max-w-2xl space-y-2">
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-900">
          Ecosystems
        </h2>
        <p className="text-sm text-zinc-700">
          A small, curated set of forests and landscapes in Iran. Each page
          focuses on where it is, why it matters, and how it is changing.
        </p>
      </header>

      <ul className="grid gap-4 md:grid-cols-2">
        {ecosystems.map((eco) => (
          <li key={eco.id}>
            <Link
              href={`/ecosystems/${eco.id}`}
              className="block rounded-lg border border-zinc-200 bg-white p-4 shadow-sm transition hover:border-zinc-300 hover:bg-zinc-50"
            >
              <h3 className="text-sm font-semibold text-zinc-900">
                {eco.name}
              </h3>
              <p className="mt-1 text-[11px] uppercase tracking-wide text-zinc-500">
                {eco.region}
              </p>
              <p className="mt-2 text-xs text-zinc-600 line-clamp-3">
                {eco.summary}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}


