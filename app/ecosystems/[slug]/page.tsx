import Link from "next/link";
import { ecosystems } from "../../(content)/data/ecosystems";
import { species } from "../../(content)/data/species";

type Props = {
  params: { slug: string };
};

export default async function EcosystemDetail({ params }: Props) {
  const { slug } = await params;
  const ecosystem = ecosystems.find((eco) => eco.id === slug);

  if (!ecosystem) {
    return (
      <div className="space-y-4">
        <p className="text-sm text-zinc-700">
          This ecosystem could not be found. It may have been renamed or
          removed.
        </p>
        <Link
          href="/ecosystems"
          className="text-sm font-medium text-zinc-700 underline-offset-2 hover:underline"
        >
          Back to ecosystems
        </Link>
      </div>
    );
  }

  const relatedSpecies =
    ecosystem.relatedSpeciesIds?.map((id) =>
      species.find((sp) => sp.id === id)
    ) ?? [];

  return (
    <article className="space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
          Ecosystem
        </p>
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-900">
          {ecosystem.name}
        </h2>
        <p className="text-xs uppercase tracking-wide text-zinc-500">
          {ecosystem.region}
        </p>
      </div>

      <section className="space-y-3">
        <p className="text-sm leading-relaxed text-zinc-700">
          {ecosystem.summary}
        </p>
        <p className="text-sm leading-relaxed text-zinc-700">
          {ecosystem.environmentalSignificance}
        </p>
      </section>

      {ecosystem.keyThreats && ecosystem.keyThreats.length > 0 && (
        <section className="space-y-2">
          <h3 className="text-sm font-semibold text-zinc-900">Key pressures</h3>
          <ul className="list-disc space-y-1 pl-5 text-sm text-zinc-700">
            {ecosystem.keyThreats.map((threat) => (
              <li key={threat}>{threat}</li>
            ))}
          </ul>
        </section>
      )}

      {relatedSpecies.length > 0 && (
        <section className="space-y-2">
          <h3 className="text-sm font-semibold text-zinc-900">
            Selected native species
          </h3>
          <ul className="grid gap-3 md:grid-cols-2">
            {relatedSpecies
              .filter(
                (sp): sp is NonNullable<(typeof relatedSpecies)[number]> => !!sp
              )
              .map((sp) => (
                <li key={sp.id}>
                  <Link
                    href={`/species/${sp.id}`}
                    className="block rounded-lg border border-zinc-200 bg-white p-3 text-sm text-zinc-800 shadow-sm transition hover:border-zinc-300 hover:bg-zinc-50"
                  >
                    <p className="font-medium">
                      {sp.commonName ?? sp.scientificName ?? "Native species"}
                    </p>
                    {sp.commonName && sp.scientificName && (
                      <p className="text-[11px] italic text-zinc-500">
                        {sp.scientificName}
                      </p>
                    )}
                    <p className="mt-1 text-xs text-zinc-600 line-clamp-3">
                      {sp.description}
                    </p>
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      )}

      <nav className="flex flex-wrap gap-3 text-sm">
        <Link
          href="/ecosystems"
          className="rounded-full border border-zinc-300 px-3 py-1 text-zinc-700 transition hover:bg-zinc-50"
        >
          Back to ecosystems
        </Link>
        <Link
          href="/"
          className="rounded-full border border-zinc-300 px-3 py-1 text-zinc-700 transition hover:bg-zinc-50"
        >
          Back to home
        </Link>
      </nav>
    </article>
  );
}
