import Link from "next/link";
import { guidanceTopics } from "../../(content)/data/guidance-topics";
import { ecosystems } from "../../(content)/data/ecosystems";

type Props = {
  params: { slug: string };
};

export default async function GuidanceDetail({ params }: Props) {
  const { slug } = await params;
  const topic = guidanceTopics.find((g) => g.id === slug);

  if (!topic) {
    return (
      <div className="space-y-4">
        <p className="text-sm text-zinc-700">
          This guidance topic could not be found. It may have been renamed or
          removed.
        </p>
        <Link
          href="/guidance"
          className="text-sm font-medium text-zinc-700 underline-offset-2 hover:underline"
        >
          Back to guidance
        </Link>
      </div>
    );
  }

  const related =
    topic.relatedEcosystemIds?.map((id) =>
      ecosystems.find((eco) => eco.id === id)
    ) ?? [];

  return (
    <article className="space-y-6">
      <header className="space-y-2">
        <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
          How you can help
        </p>
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-900">
          {topic.title}
        </h2>
      </header>

      <section className="space-y-3">
        <p className="text-sm leading-relaxed text-zinc-700">
          {topic.problemSummary}
        </p>
        <div className="space-y-2 rounded-lg bg-zinc-50 p-4 border border-zinc-200">
          <h3 className="text-sm font-semibold text-zinc-900">
            Practical actions you can take
          </h3>
          <ul className="list-disc space-y-1 pl-5 text-sm text-zinc-700">
            {topic.actions.map((action) => (
              <li key={action}>{action}</li>
            ))}
          </ul>
        </div>
      </section>

      {related.length > 0 && (
        <section className="space-y-2">
          <h3 className="text-sm font-semibold text-zinc-900">
            Related ecosystems
          </h3>
          <ul className="grid gap-3 md:grid-cols-2">
            {related
              .filter(
                (eco): eco is NonNullable<(typeof related)[number]> => !!eco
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
          href="/guidance"
          className="rounded-full border border-zinc-300 px-3 py-1 text-zinc-700 transition hover:bg-zinc-50"
        >
          Back to guidance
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
