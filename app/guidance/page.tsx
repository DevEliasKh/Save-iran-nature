import Link from "next/link";
import { guidanceTopics } from "../(content)/data/guidance-topics";

export default function GuidanceIndex() {
  return (
    <div className="space-y-4">
      <header className="max-w-2xl space-y-2">
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-900">
          How you can help
        </h2>
        <p className="text-sm text-zinc-700">
          Simple, practical actions you can take to reduce harm to forests,
          rivers, and other natural places in Iran.
        </p>
      </header>

      <ul className="grid gap-4 md:grid-cols-2">
        {guidanceTopics.map((topic) => (
          <li key={topic.id}>
            <Link
              href={`/guidance/${topic.id}`}
              className="block rounded-lg border border-zinc-200 bg-white p-4 shadow-sm transition hover:border-zinc-300 hover:bg-zinc-50"
            >
              <h3 className="text-sm font-semibold text-zinc-900">
                {topic.title}
              </h3>
              <p className="mt-2 text-xs text-zinc-600 line-clamp-3">
                {topic.problemSummary}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

