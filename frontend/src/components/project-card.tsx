import Link from "next/link";
import { CheckCircle2, Sparkles } from "lucide-react";
import { DIFFICULTIES, PROJECT_TYPES, type ProjectCard as Card } from "@/lib/types";

export function ProjectCard({ card, reason }: { card: Card; reason?: string }) {
  return (
    <article className="group relative flex h-full min-w-0 flex-col rounded-xl border border-border/80 bg-card p-5 transition-[border-color,box-shadow] duration-200 hover:border-primary/50 hover:shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full bg-secondary px-2.5 py-0.5 font-mono text-[0.6875rem] font-medium text-foreground/80">
          {card.category ?? PROJECT_TYPES[card.projectType] ?? "Academic Project"}
        </span>
        {card.difficulty && (
          <span className="font-mono text-[0.6875rem] font-semibold text-primary">
            {DIFFICULTIES[card.difficulty] ?? card.difficulty}
          </span>
        )}
      </div>

      <h3 className="mt-3 text-lg font-bold leading-snug [overflow-wrap:anywhere]">
        <Link href={`/projects/${card.slug}`} className="decoration-primary/50 underline-offset-4 after:absolute after:inset-0 group-hover:underline">
          {card.title}
        </Link>
      </h3>

      {card.shortDescription && (
        <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-foreground/75 [overflow-wrap:anywhere]">
          {card.shortDescription}
        </p>
      )}

      {reason && (
        <p className="mt-3 border-l-2 border-primary/60 pl-3 text-xs leading-relaxed text-foreground/70">
          {reason}
        </p>
      )}

      {card.technologies.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
          {card.technologies.slice(0, 4).map((t) => (
            <li key={t} className="rounded-sm bg-secondary px-2 py-0.5 font-mono text-[0.6875rem] text-foreground/80">
              {t}
            </li>
          ))}
          {card.technologies.length > 4 && (
            <li className="px-1 py-0.5 font-mono text-[0.6875rem] text-muted-foreground">
              +{card.technologies.length - 4}
            </li>
          )}
        </ul>
      )}

      {/* Footer row with deliverables badge */}
      <div className="mt-auto pt-4">
        <div className="flex items-center justify-between border-t border-border/70 pt-3 text-xs">
          <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-medium text-[0.75rem]">
            <CheckCircle2 className="size-3.5" /> Turnkey Kit Ready
          </span>
          <span className="text-[0.6875rem] text-muted-foreground group-hover:text-primary font-medium transition-colors">
            View Details &rarr;
          </span>
        </div>
      </div>
    </article>
  );
}

export function ProjectGrid({ cards, columns = 3 }: { cards: Card[]; columns?: 2 | 3 }) {
  return (
    <ul className={`grid gap-4 sm:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""}`}>
      {cards.map((c) => (
        <li key={c.id} className="min-w-0">
          <ProjectCard card={c} />
        </li>
      ))}
    </ul>
  );
}
