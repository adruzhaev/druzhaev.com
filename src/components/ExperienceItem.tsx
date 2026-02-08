import type { ExperienceEntry } from "@/data/resume";
import Link from "next/link";

export function ExperienceItem({ entry }: { entry: ExperienceEntry }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr] gap-6 md:gap-12 py-8">
      <div>
        <h3 className="font-medium">{entry.title}</h3>
        {entry.companyUrl ? (
          <Link
            href={entry.companyUrl}
            className="inline-flex items-center gap-1 text-muted hover:text-foreground transition-colors"
          >
            {entry.company}
            <svg
              className="w-3.5 h-3.5"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4 12L12 4M12 4H6M12 4V10"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        ) : (
          <p className="text-muted">{entry.company}</p>
        )}
        <p className="text-sm text-muted mt-1">{entry.dateRange}</p>
        {entry.location && (
          <p className="text-sm text-muted">{entry.location}</p>
        )}
      </div>

      <ul className="space-y-3">
        {entry.bullets.map((bullet, i) => (
          <li key={i} className="flex gap-3 text-sm">
            <span className="text-muted mt-0.5 shrink-0">•</span>
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
