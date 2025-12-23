import Link from "next/link";
import { ecosystems } from "./(content)/data/ecosystems";
import { species } from "./(content)/data/species";
import { guidanceTopics } from "./(content)/data/guidance-topics";

export default function Home() {
  return (
    <div className="space-y-10">
      <section className="max-w-2xl space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-900">
          Understanding Iran’s natural systems
        </h2>
        <p className="text-sm leading-relaxed text-zinc-700">
          This project is a calm, educational space to learn about Iran’s
          forests, rivers, and other ecosystems – and the native plants and
          everyday choices that shape their future.
        </p>
        <p className="text-sm leading-relaxed text-zinc-700">
          Start with a few representative places and species. Over time, this
          knowledge base can grow with more regions, plants, and guidance.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <Link
          href="/ecosystems"
          className="block rounded-lg border border-zinc-200 bg-white p-4 shadow-sm transition hover:border-zinc-300 hover:bg-zinc-50"
        >
          <h3 className="text-sm font-semibold text-zinc-900">Ecosystems</h3>
          <p className="mt-2 text-xs text-zinc-600">
            Explore a small set of Iran’s forests and landscapes, why they
            matter, and what pressures they face.
          </p>
        </Link>

        <Link
          href="/species"
          className="block rounded-lg border border-zinc-200 bg-white p-4 shadow-sm transition hover:border-zinc-300 hover:bg-zinc-50"
        >
          <h3 className="text-sm font-semibold text-zinc-900">Native species</h3>
          <p className="mt-2 text-xs text-zinc-600">
            Meet selected native plants and species that bring these ecosystems
            to life.
          </p>
        </Link>

        <Link
          href="/guidance"
          className="block rounded-lg border border-zinc-200 bg-white p-4 shadow-sm transition hover:border-zinc-300 hover:bg-zinc-50"
        >
          <h3 className="text-sm font-semibold text-zinc-900">How to help</h3>
          <p className="mt-2 text-xs text-zinc-600">
            Find simple, practical ways individuals can reduce harm and care for
            nature in daily life.
          </p>
        </Link>
      </section>

      <section className="space-y-4" aria-labelledby="home-ecosystems-heading">
        <div className="flex items-baseline justify-between gap-2">
          <h3
            id="home-ecosystems-heading"
            className="text-sm font-semibold tracking-tight text-zinc-900"
          >
            Featured ecosystems
          </h3>
          <Link
            href="/ecosystems"
            className="text-xs font-medium text-zinc-600 underline-offset-2 hover:underline"
          >
            View all
          </Link>
        </div>
        <ul className="grid gap-4 md:grid-cols-2">
          {ecosystems.map((eco) => (
            <li key={eco.id}>
              <Link
                href={`/ecosystems/${eco.id}`}
                className="block rounded-lg border border-zinc-200 bg-white p-4 shadow-sm transition hover:border-zinc-300 hover:bg-zinc-50"
              >
                <h4 className="text-sm font-semibold text-zinc-900">
                  {eco.name}
                </h4>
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
      </section>

      <section className="space-y-4" aria-labelledby="home-species-heading">
        <div className="flex items-baseline justify-between gap-2">
          <h3
            id="home-species-heading"
            className="text-sm font-semibold tracking-tight text-zinc-900"
          >
            Featured species
          </h3>
          <Link
            href="/species"
            className="text-xs font-medium text-zinc-600 underline-offset-2 hover:underline"
          >
            View all
          </Link>
        </div>
        <ul className="grid gap-4 md:grid-cols-2">
          {species.map((sp) => (
            <li key={sp.id}>
              <Link
                href={`/species/${sp.id}`}
                className="block rounded-lg border border-zinc-200 bg-white p-4 shadow-sm transition hover:border-zinc-300 hover:bg-zinc-50"
              >
                <h4 className="text-sm font-semibold text-zinc-900">
                  {sp.commonName ?? sp.scientificName ?? "Native species"}
                </h4>
                {sp.commonName && sp.scientificName && (
                  <p className="mt-0.5 text-[11px] italic text-zinc-500">
                    {sp.scientificName}
                  </p>
                )}
                <p className="mt-2 text-xs text-zinc-600 line-clamp-3">
                  {sp.description}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-4" aria-labelledby="home-guidance-heading">
        <div className="flex items-baseline justify-between gap-2">
          <h3
            id="home-guidance-heading"
            className="text-sm font-semibold tracking-tight text-zinc-900"
          >
            Practical guidance
          </h3>
          <Link
            href="/guidance"
            className="text-xs font-medium text-zinc-600 underline-offset-2 hover:underline"
          >
            View all
          </Link>
        </div>
        <ul className="grid gap-4 md:grid-cols-2">
          {guidanceTopics.map((topic) => (
            <li key={topic.id}>
              <Link
                href={`/guidance/${topic.id}`}
                className="block rounded-lg border border-zinc-200 bg-white p-4 shadow-sm transition hover:border-zinc-300 hover:bg-zinc-50"
              >
                <h4 className="text-sm font-semibold text-zinc-900">
                  {topic.title}
                </h4>
                <p className="mt-2 text-xs text-zinc-600 line-clamp-3">
                  {topic.problemSummary}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
