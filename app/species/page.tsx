import Link from "next/link";
import { species } from "../(content)/data/species";

export default function SpeciesIndex() {
  return (
    <div className="space-y-4">
      <header className="max-w-2xl space-y-2">
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-900">
          Native plants and species
        </h2>
        <p className="text-sm text-zinc-700">
          A growing set of native plants and species that help tell the story of
          Iran’s forests and landscapes.
        </p>
      </header>

      <ul className="grid gap-4 md:grid-cols-2">
        {species.map((sp) => (
          <li key={sp.id}>
            <Link
              href={`/species/${sp.id}`}
              className="block rounded-lg border border-zinc-200 bg-white p-4 shadow-sm transition hover:border-zinc-300 hover:bg-zinc-50"
            >
              <h3 className="text-sm font-semibold text-zinc-900">
                {sp.commonName ?? sp.scientificName ?? "Native species"}
              </h3>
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
    </div>
  );
}


