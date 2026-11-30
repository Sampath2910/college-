"use client";

import { useState } from "react";
import { Check, ShieldCheck, Sparkles } from "lucide-react";
import { PackageOrderModal } from "@/components/package-order-modal";
import type { PackageOption } from "@/lib/types";

type Props = { projectId: number; projectTitle: string; packages?: PackageOption[] };

export function AcademicPackages({ projectId, projectTitle, packages }: Props) {
  const [selected, setSelected] = useState<PackageOption | null>(null);
  if (!packages || packages.length === 0) return null;

  return (
    <section id="packages" className="scroll-mt-24">
      <div className="flex items-center gap-2">
        <Sparkles className="size-5 text-primary" />
        <p className="ref text-primary">Academic Deliverables & Mentorship</p>
      </div>
      <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight">Support Packages & Project Kits</h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-foreground/75">
        Choose the package that matches your college milestone. We deliver verified runnable code, personalized IEEE documentation, defense slides, and 1-on-1 technical mentorship.
      </p>

      <ul className="mt-6 space-y-4">
        {packages.map((pkg) => (
          <li
            key={pkg.type}
            className={`grid gap-5 rounded-2xl border bg-card p-5 sm:p-6 md:grid-cols-[1fr_auto] md:gap-8 shadow-xs transition-shadow hover:shadow-md ${
              pkg.popular ? "border-primary ring-1 ring-primary/30" : "border-border/80"
            }`}
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <h3 className="text-xl font-bold text-foreground">{pkg.title}</h3>
                {pkg.popular && (
                  <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                    Most Popular Choice
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground/75">{pkg.subtitle}</p>
              <ul className="mt-4 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-foreground/85">
                    <Check className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex items-center justify-between gap-4 border-t pt-4 md:w-48 md:flex-col md:items-end md:justify-center md:border-t-0 md:border-l md:pt-0 md:pl-8">
              <p className="md:text-right">
                <span className="font-display text-3xl font-bold leading-none text-foreground">
                  ₹{pkg.priceInr.toLocaleString("en-IN")}
                </span>
                {pkg.originalPriceInr != null && pkg.originalPriceInr > pkg.priceInr && (
                  <span className="ml-2 text-sm text-muted-foreground line-through">
                    ₹{pkg.originalPriceInr.toLocaleString("en-IN")}
                  </span>
                )}
                <span className="mt-1 block text-xs text-muted-foreground">one-time payment</span>
              </p>
              <button
                type="button"
                onClick={() => setSelected(pkg)}
                className={`w-full py-2.5 text-xs font-semibold shadow-xs ${pkg.popular ? "btn-primary" : "btn-outline"}`}
              >
                Order This Package
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-border/70 bg-secondary/30 p-4 text-xs text-muted-foreground">
        <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" />
        <p className="leading-relaxed">
          <strong>Academic Assurance:</strong> Deliverables are customized with your student name, roll number, and institution branding. Includes full setup instructions and video/remote assistance.
        </p>
      </div>

      <PackageOrderModal
        projectId={projectId}
        projectTitle={projectTitle}
        selectedPackage={selected}
        open={selected !== null}
        onClose={() => setSelected(null)}
      />
    </section>
  );
}
