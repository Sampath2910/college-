import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronRight, MessageSquare, ShieldCheck, Sparkles, Wrench } from "lucide-react";
import { AcademicPackages } from "@/components/academic-packages";
import { BookmarkButton } from "@/components/bookmark-button";
import { JsonLd } from "@/components/json-ld";
import { ProjectGrid } from "@/components/project-card";
import { ProjectEnquiryDrawer } from "@/components/project-enquiry-drawer";
import { site, whatsappLink } from "@/lib/site";
import { DIFFICULTIES, PROJECT_TYPES, type ProjectDetail } from "@/lib/types";
import { publicGet } from "@/lib/server-api";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await publicGet<ProjectDetail>(`/projects/${slug}`);
  if (!project) return { title: "Project not found", robots: { index: false } };
  const description = project.card.shortDescription ?? `${project.card.title}: academic project specification, deliverables and implementation help.`;
  return {
    title: `${project.card.title} — Academic Project Kit & Implementation`,
    description: description.slice(0, 160),
    alternates: { canonical: `/projects/${slug}` },
    openGraph: { title: project.card.title, description: description.slice(0, 200), url: `/projects/${slug}`, type: "article" },
  };
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t pt-7">
      <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[0.9375rem] leading-relaxed text-foreground/85">
          <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-primary/70" />
          <span className="[overflow-wrap:anywhere]">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = await publicGet<ProjectDetail>(`/projects/${slug}`);
  if (!project) notFound();

  const { card, similar } = project;
  const hasWriteUp = Boolean(project.overview || project.problemStatement || project.features?.length || project.objectives?.length || project.modules?.length);

  const facts: [string, React.ReactNode][] = [
    ["Academic Level", "Final Year / Major Project"],
    ["Type", PROJECT_TYPES[card.projectType] ?? card.projectType],
    ...(card.category ? [["Domain", card.category]] as [string, React.ReactNode][] : []),
    ...(card.difficulty ? [["Difficulty", `${DIFFICULTIES[card.difficulty] ?? card.difficulty} (Estimated)`]] as [string, React.ReactNode][] : []),
    ...(card.primaryLanguage ? [["Primary Language", card.primaryLanguage]] as [string, React.ReactNode][] : []),
    ["Documentation", "IEEE Standard Format (.docx included)"],
    ["Viva Slides", "Editable Slide Deck (.pptx included)"],
    ["Delivery Timeline", "Instant or 2-4 Days (Customized)"],
    ["Support", "1-on-1 Remote Setup Guarantee"],
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: card.title,
    description: card.shortDescription ?? undefined,
    url: `${site.url}/projects/${card.slug}`,
    ...(card.primaryLanguage ? { programmingLanguage: card.primaryLanguage } : {}),
  };

  return (
    <div className="page py-8 sm:py-10">
      <JsonLd json={JSON.stringify(jsonLd).replace(/</g, "\\u003c")} />

      <nav aria-label="Breadcrumb" className="mb-6 flex min-w-0 items-center gap-1.5 text-xs text-muted-foreground">
        <Link href="/projects" className="shrink-0 hover:text-foreground">Projects</Link>
        {card.categorySlug && (
          <>
            <ChevronRight className="size-3 shrink-0 text-border" aria-hidden />
            <Link href={`/projects?category=${card.categorySlug}`} className="shrink-0 hover:text-foreground">{card.category}</Link>
          </>
        )}
        <ChevronRight className="size-3 shrink-0 text-border" aria-hidden />
        <span className="truncate text-foreground" aria-current="page">{card.title}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-14">
        {/* Reading column */}
        <div className="min-w-0 space-y-9">
          <header>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <ShieldCheck className="size-3.5" /> Verified Academic Project
              </span>
              {card.category && (
                <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-foreground/80">
                  {card.category}
                </span>
              )}
              {card.featured && (
                <span className="rounded-full bg-ochre-soft px-3 py-1 text-xs font-semibold text-ochre">
                  High Demand
                </span>
              )}
            </div>

            <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.12] [overflow-wrap:anywhere]">
              {card.title}
            </h1>

            {card.shortDescription && (
              <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-foreground/80 [overflow-wrap:anywhere]">
                {card.shortDescription}
              </p>
            )}

            {card.technologies.length > 0 && (
              <div className="mt-5">
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-2">Technologies Used</span>
                <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                  {card.technologies.map((tech) => (
                    <li key={tech}>
                      <span className="inline-block rounded-md border bg-card px-2.5 py-1 font-mono text-xs text-foreground/90 shadow-xs">
                        {tech}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </header>

          {/* Academic Deliverables Callout Card */}
          <div className="rounded-2xl border border-primary/25 bg-primary/5 p-6 sm:p-7 shadow-xs">
            <div className="flex items-center gap-2.5">
              <span className="flex size-7 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-xs">
                ✓
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-foreground">
                What You Get When We Build This Project For You
              </h3>
            </div>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Every deliverable is pre-formatted for your university review committees, synopsis approval, and final viva voce examination:
            </p>

            <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
              <div className="flex items-start gap-2.5 text-sm text-foreground/90">
                <Check className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span><strong>Full Runnable Source Code:</strong> Tested, error-free, and customized for your requirements.</span>
              </div>
              <div className="flex items-start gap-2.5 text-sm text-foreground/90">
                <Check className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span><strong>50+ Page IEEE Report (.docx):</strong> Editable draft with your student and college details.</span>
              </div>
              <div className="flex items-start gap-2.5 text-sm text-foreground/90">
                <Check className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span><strong>Viva Defense Slides (.pptx):</strong> Complete slide deck with project architecture and results.</span>
              </div>
              <div className="flex items-start gap-2.5 text-sm text-foreground/90">
                <Check className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span><strong>System Architecture & DFD:</strong> High-resolution diagrams for internal reviews.</span>
              </div>
              <div className="flex items-start gap-2.5 text-sm text-foreground/90">
                <Check className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span><strong>Database & Setup Scripts:</strong> Zero-headache database dumps and environment runbooks.</span>
              </div>
              <div className="flex items-start gap-2.5 text-sm text-foreground/90">
                <Check className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span><strong>1-on-1 Remote Setup Guarantee:</strong> Live AnyDesk/Meet support if you get stuck during setup.</span>
              </div>
            </div>
          </div>

          {!hasWriteUp && (
            <div className="rounded-xl border border-dashed bg-card p-5 text-sm leading-relaxed text-foreground/80">
              <p className="font-semibold text-foreground">Custom Academic Specification Available</p>
              <p className="mt-1">
                Our engineering team builds this project according to your college syllabus and department guidelines. 
                Contact us using the enquiry form to receive a detailed synopsis, project quotation, and custom milestone timeline.
              </p>
            </div>
          )}

          {project.overview && (
            <Section title="Project Overview">
              <div className="max-w-2xl space-y-4 text-[0.9375rem] leading-relaxed whitespace-pre-line text-foreground/85">
                {project.overview}
              </div>
            </Section>
          )}

          {project.problemStatement && (
            <Section title="Problem It Solves">
              <p className="max-w-2xl text-[0.9375rem] leading-relaxed text-foreground/85">
                {project.problemStatement}
              </p>
            </Section>
          )}

          {project.objectives?.length > 0 && (
            <Section title="Key Academic Objectives">
              <Bullets items={project.objectives} />
            </Section>
          )}

          {project.features?.length > 0 && (
            <Section title="System Features & Functionality">
              <Bullets items={project.features} />
            </Section>
          )}

          {project.modules?.length > 0 && (
            <Section title="Modular Architecture Breakdown">
              <Bullets items={project.modules} />
            </Section>
          )}

          {project.screenshots?.length > 0 && (
            <Section title="Interface Preview">
              <div className="grid gap-4 sm:grid-cols-2">
                {project.screenshots.map((shot) => (
                  <figure key={shot.url}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={shot.url} alt={`Preview of ${card.title}`} loading="lazy" decoding="async" className="w-full rounded-md border" />
                  </figure>
                ))}
              </div>
            </Section>
          )}

          <div className="border-t pt-9">
            <AcademicPackages projectId={card.id} projectTitle={card.title} packages={project.packages} />
          </div>
        </div>

        {/* Action Sidebar */}
        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-primary/30 bg-card p-6 shadow-md">
            <h2 className="text-xl font-bold tracking-tight">Need This Project?</h2>
            <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
              We customize the project, configure dependencies, and prepare all documentation and viva slides for you.
            </p>

            <div className="mt-5 space-y-3">
              <ProjectEnquiryDrawer
                projectId={card.id}
                projectTitle={card.title}
                buttonText="Enquire to Build This Project"
                className="btn-primary w-full py-3 text-sm font-semibold shadow-sm text-center"
              />

              <a
                href={whatsappLink(`Hi ProjectShelf, I want to build the project: "${card.title}". Please share details, customization options, and pricing.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-md border border-emerald-600/40 bg-emerald-500/10 px-4 py-2.5 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-500/20 dark:text-emerald-400"
              >
                <MessageSquare className="size-4" />
                <span>Chat with Admin on WhatsApp</span>
              </a>

              <a
                href="#packages"
                className="btn-outline w-full py-2.5 text-center text-xs"
              >
                View Academic Package Tiers
              </a>

              <BookmarkButton projectId={card.id} title={card.title} />
            </div>

            <dl className="mt-6 divide-y divide-border/70 border-t border-border/70 text-xs">
              {facts.map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="shrink-0 text-muted-foreground font-medium">{k}</dt>
                  <dd className="min-w-0 text-right font-medium text-foreground [overflow-wrap:anywhere]">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-xl border bg-secondary/40 p-5">
            <div className="flex items-center gap-2">
              <Sparkles className="size-4 text-primary" />
              <h3 className="font-sans text-sm font-bold tracking-normal">Have Custom Requirements?</h3>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-foreground/75">
              Did your guide ask for a specific algorithm, custom dataset, or unique UI? Tell us what you need and we will modify the system accordingly.
            </p>
            <div className="mt-3">
              <ProjectEnquiryDrawer
                projectId={card.id}
                projectTitle={card.title}
                buttonText="Request Custom Feature"
                className="btn-outline w-full text-xs"
              />
            </div>
          </div>
        </aside>
      </div>

      {similar?.length > 0 && (
        <section className="mt-16 border-t pt-10">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-2xl font-bold tracking-tight">Similar Academic Projects</h2>
            {card.categorySlug && (
              <Link href={`/projects?category=${card.categorySlug}`} className="text-sm font-medium text-primary hover:underline hover:underline-offset-4">
                More in {card.category}
              </Link>
            )}
          </div>
          <ProjectGrid cards={similar.slice(0, 3)} />
        </section>
      )}
    </div>
  );
}
