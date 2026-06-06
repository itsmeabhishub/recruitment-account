"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { jobs as allJobs, jobIndustries, type Job, type WorkMode, type EmploymentType } from "@/data/jobs";
import { useJobFilters } from "@/store/job-filters";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Chip } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

const workModes: WorkMode[] = ["On-site", "Remote", "Hybrid"];
const employmentTypes: EmploymentType[] = ["Full-time", "Contract", "Consulting"];

/** Simulates an async data source so TanStack Query is the data boundary. */
async function fetchJobs(): Promise<Job[]> {
  await new Promise((r) => setTimeout(r, 150));
  return allJobs;
}

function JobCard({ job }: { job: Job }) {
  return (
    <article
      className={cn(
        "flex flex-col gap-4 rounded-2xl border bg-surface-container-lowest p-6 transition-all sm:flex-row sm:items-center",
        job.featured ? "border-secondary shadow-ambient-lg" : "border-outline-variant/40 hover:border-secondary/40 hover:shadow-ambient",
      )}
    >
      <span
        className={cn(
          "flex h-12 w-12 shrink-0 items-center justify-center rounded-lg",
          job.featured ? "bg-secondary/10 text-secondary" : "bg-surface-container text-on-surface-variant",
        )}
      >
        <Icon name={job.icon} className="text-2xl" filled={job.featured} />
      </span>
      <div className="flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <Link href={`/jobs/${job.slug}`} className="font-headline-md text-lg font-semibold text-on-surface hover:text-secondary">
            {job.title}
          </Link>
          {job.isNew && <Chip tone="neutral" className="text-secondary">New</Chip>}
          {job.featured && <Chip tone="dark">Featured</Chip>}
        </div>
        <p className="mt-0.5 text-on-surface-variant">
          {job.company} • {job.location}
        </p>
        <p className="mt-2 flex flex-wrap items-center gap-4 text-sm text-on-surface-variant">
          <span className="flex items-center gap-1"><Icon name="payments" className="text-base" /> {job.salary}</span>
          <span className="flex items-center gap-1"><Icon name="schedule" className="text-base" /> {job.posted}</span>
        </p>
      </div>
      <div className="flex flex-col items-start gap-2 sm:items-end">
        <Button href={`/jobs/${job.slug}`} variant={job.featured ? "primary" : "dark"} size="sm">
          {job.featured ? "Priority Apply" : "Apply Now"}
        </Button>
        {job.confidential ? (
          <span className="text-sm text-secondary">Confidential Search</span>
        ) : (
          <button className="flex items-center gap-1 text-sm text-on-surface-variant hover:text-secondary">
            <Icon name="bookmark" className="text-base" /> Save Role
          </button>
        )}
      </div>
    </article>
  );
}

export function JobBoard() {
  const f = useJobFilters();
  const [page, setPage] = useState(1);
  const { data = [], isLoading } = useQuery({ queryKey: ["jobs"], queryFn: fetchJobs });

  const filtered = useMemo(() => {
    let list = data.filter((j) => {
      if (f.query && !`${j.title} ${j.company}`.toLowerCase().includes(f.query.toLowerCase())) return false;
      if (f.location && !j.location.toLowerCase().includes(f.location.toLowerCase())) return false;
      if (f.workModes.length && !f.workModes.includes(j.workMode)) return false;
      if (f.industry !== "All Industries" && j.industry !== f.industry) return false;
      if (f.employmentType && j.employmentType !== f.employmentType) return false;
      if (j.salaryValue < f.minSalary) return false;
      return true;
    });
    list = [...list].sort((a, b) => {
      if (f.sort === "Highest Salary") return b.salaryValue - a.salaryValue;
      if (f.sort === "Alphabetical") return a.title.localeCompare(b.title);
      return a.postedDays - b.postedDays;
    });
    return list;
  }, [data, f.query, f.location, f.workModes, f.industry, f.employmentType, f.minSalary, f.sort]);

  return (
    <div>
      {/* Search bar */}
      <div className="mb-8 flex flex-col gap-3 rounded-2xl border border-outline-variant/40 bg-surface-container-lowest p-4 shadow-ambient md:flex-row md:items-center">
        <label className="flex flex-1 items-center gap-2 border-outline-variant/40 px-2 md:border-r">
          <Icon name="search" className="text-on-surface-variant" />
          <input
            value={f.query}
            onChange={(e) => f.setQuery(e.target.value)}
            placeholder="Job title, keywords, or company…"
            aria-label="Search jobs"
            className="w-full bg-transparent py-2 outline-none"
          />
        </label>
        <label className="flex flex-1 items-center gap-2 px-2">
          <Icon name="location_on" className="text-on-surface-variant" />
          <input
            value={f.location}
            onChange={(e) => f.setLocation(e.target.value)}
            placeholder="City or region…"
            aria-label="Location"
            className="w-full bg-transparent py-2 outline-none"
          />
        </label>
        <Button variant="dark">Find Careers</Button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[260px_1fr]">
        {/* Filters */}
        <aside className="space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant">Filters</h2>
            <button onClick={() => { f.clear(); setPage(1); }} className="text-sm font-bold text-secondary">
              Clear all
            </button>
          </div>

          <fieldset>
            <legend className="mb-3 font-bold text-on-surface">Work Mode</legend>
            <div className="space-y-2">
              {workModes.map((m) => (
                <label key={m} className="flex cursor-pointer items-center gap-3 text-on-surface-variant">
                  <input
                    type="checkbox"
                    checked={f.workModes.includes(m)}
                    onChange={() => { f.toggleWorkMode(m); setPage(1); }}
                    className="h-4 w-4 rounded border-outline text-secondary focus:ring-secondary"
                  />
                  {m}
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <label className="mb-2 block font-bold text-on-surface" htmlFor="industry">Industry</label>
            <select
              id="industry"
              value={f.industry}
              onChange={(e) => { f.setIndustry(e.target.value); setPage(1); }}
              className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-2 outline-none focus:ring-2 focus:ring-secondary/30"
            >
              {jobIndustries.map((i) => (
                <option key={i}>{i}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block font-bold text-on-surface" htmlFor="salary">Salary Range (USD)</label>
            <input
              id="salary"
              type="range"
              min={150000}
              max={500000}
              step={10000}
              value={f.minSalary}
              onChange={(e) => { f.setMinSalary(Number(e.target.value)); setPage(1); }}
              className="w-full accent-secondary"
            />
            <div className="mt-1 flex justify-between text-sm text-on-surface-variant">
              <span>${Math.round(f.minSalary / 1000)}k</span>
              <span>$500k+</span>
            </div>
          </div>

          <fieldset>
            <legend className="mb-3 font-bold text-on-surface">Employment Type</legend>
            <div className="flex flex-wrap gap-2">
              {employmentTypes.map((t) => (
                <button
                  key={t}
                  onClick={() => { f.setEmploymentType(f.employmentType === t ? null : t); setPage(1); }}
                  className={cn(
                    "rounded-lg border px-3 py-1.5 text-sm transition-colors",
                    f.employmentType === t
                      ? "border-secondary bg-secondary/10 text-secondary"
                      : "border-outline-variant text-on-surface-variant hover:border-secondary/40",
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </fieldset>
        </aside>

        {/* Results */}
        <div>
          <div className="mb-4 flex items-center justify-between">
            <p className="text-on-surface-variant">
              <span className="font-bold text-on-surface">{filtered.length}</span> roles matching your profile
            </p>
            <label className="flex items-center gap-2 text-sm">
              <span className="font-label-sm uppercase tracking-wide text-on-surface-variant">Sort by:</span>
              <select
                value={f.sort}
                onChange={(e) => f.setSort(e.target.value as typeof f.sort)}
                className="rounded-lg border border-outline-variant bg-transparent px-2 py-1 font-bold text-secondary outline-none"
              >
                <option>Most Recent</option>
                <option>Highest Salary</option>
                <option>Alphabetical</option>
              </select>
            </label>
          </div>

          {isLoading ? (
            <div className="space-y-4">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-32 animate-pulse rounded-2xl bg-surface-container" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-outline-variant p-12 text-center text-on-surface-variant">
              <Icon name="search_off" className="mb-2 text-4xl" />
              <p>No roles match your current filters. Try widening your criteria.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map((job) => (
                <JobCard key={job.slug} job={job} />
              ))}
            </div>
          )}

          {/* Pagination (static visual parity) */}
          <nav className="mt-10 flex items-center justify-center gap-2" aria-label="Pagination">
            <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-outline-variant text-on-surface-variant" aria-label="Previous">
              <Icon name="chevron_left" />
            </button>
            {[1, 2, 3].map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                aria-current={page === p ? "page" : undefined}
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-lg border",
                  page === p ? "border-primary bg-primary text-on-primary" : "border-outline-variant text-on-surface",
                )}
              >
                {p}
              </button>
            ))}
            <span className="px-1 text-on-surface-variant">…</span>
            <button onClick={() => setPage(8)} className="flex h-9 w-9 items-center justify-center rounded-lg border border-outline-variant text-on-surface">8</button>
            <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-outline-variant text-on-surface-variant" aria-label="Next">
              <Icon name="chevron_right" />
            </button>
          </nav>
        </div>
      </div>
    </div>
  );
}
