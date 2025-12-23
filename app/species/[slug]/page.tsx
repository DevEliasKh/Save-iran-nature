import Link from "next/link";
import { species } from "../../(content)/data/species";
import { ecosystems } from "../../(content)/data/ecosystems";

type Props = {
  params: { slug: string };
};

export default async function SpeciesDetail({ params }: Props) {
  const { slug } = await params;
  const sp = species.find((s) => s.id === slug);

  if (!sp) {
    return (
      <div className="space-y-4">
        <p className="text-sm text-zinc-700">
          This species could not be found. It may have been renamed or removed.
        </p>
        <Link
          href="/species"
          className="text-sm font-medium text-zinc-700 underline-offset-2 hover:underline"
        >
          Back to species
        </Link>
      </div>
    );
  }

  const relatedEcosystems =
    sp.ecosystemIds?.map((id) => ecosystems.find((eco) => eco.id === id)) ?? [];

  const displayName = sp.commonName ?? sp.scientificName ?? "Native species";

  return (
    <article className="space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
          Native species
        </p>
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-900">
          {displayName}
        </h2>
        {sp.scientificName && (
          <p className="text-sm italic text-zinc-600">{sp.scientificName}</p>
        )}
      </div>

      <section className="space-y-3">
        <p className="text-sm leading-relaxed text-zinc-700">
          {sp.description}
        </p>
        <p className="text-sm leading-relaxed text-zinc-700">
          <span className="font-medium text-zinc-800">Typical habitat: </span>
          {sp.habitat}
        </p>
        {sp.roleInEcosystem && (
          <p className="text-sm leading-relaxed text-zinc-700">
            <span className="font-medium text-zinc-800">
              Role in the ecosystem:{" "}
            </span>
            {sp.roleInEcosystem}
          </p>
        )}
      </section>

      {relatedEcosystems.length > 0 && (
        <section className="space-y-2">
          <h3 className="text-sm font-semibold text-zinc-900">
            Related ecosystems
          </h3>
          <ul className="grid gap-3 md:grid-cols-2">
            {relatedEcosystems
              .filter(
                (eco): eco is NonNullable<(typeof relatedEcosystems)[number]> =>
                  !!eco
              )
              .map((eco) => (
                <li key={eco.id}>
                  <Link
                    href={`/ecosystems/${eco.id}`}
                    className="block rounded-lg border border-zinc-200 bg-white p-3 text-sm text-zinc-800 shadow-sm transition hover:border-zinc-300 hover:bg-zinc-50"
                  >
                    <p className="font-medium">{eco.name}</p>
                    <p className="text-[11px] uppercase tracking-wide text-zinc-500">
                      {eco.region}
                    </p>
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      )}

      <nav className="flex flex-wrap gap-3 text-sm">
        <Link
          href="/species"
          className="rounded-full border border-zinc-300 px-3 py-1 text-zinc-700 transition hover:bg-zinc-50"
        >
          Back to species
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
