"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";

interface PortfolioItem {
  _id: string;
  title: string;
  slug: string;
  thumbnail: string;
  serviceType: string;
  industry: string;
  summary: string;
}

interface PortfolioGridProps {
  items: PortfolioItem[];
}

const serif = { fontFamily: "var(--font-fraunces)" };

function FilterSelect({
  label,
  allLabel,
  value,
  options,
  onChange,
}: {
  label: string;
  allLabel: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="block w-full sm:w-60">
      <span className="mb-2 block text-sm text-[#C9C6BA]">{label}</span>
      <span className="relative block">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-11 w-full cursor-pointer appearance-none truncate rounded-sm border border-[#2A2B31] bg-[#15161B] pl-3 pr-10 text-sm text-ink transition-colors hover:border-brand-gold/60 focus-visible:border-brand-gold focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-gold"
        >
          <option value="all">{allLabel}</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A8779]"
          aria-hidden="true"
        />
      </span>
    </label>
  );
}

function ProjectCard({ item }: { item: PortfolioItem }) {
  return (
    <Link
      href={`/portfolio/${item.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-sm bg-[#15161B] ring-1 ring-[#2A2B31] transition-shadow duration-300 hover:ring-brand-gold/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
    >
      <div className="relative aspect-video overflow-hidden border-b border-[#2A2B31]">
        <Image
          src={item.thumbnail}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h2
          className="text-2xl italic leading-snug text-ink wrap-break-word"
          style={serif}
        >
          {item.title}
        </h2>
        <p className="mt-2 text-sm text-brand-gold">{item.serviceType}</p>
        <p className="mt-1 text-sm text-[#8A8779]">{item.industry}</p>
        <p className="mb-6 mt-4 line-clamp-3 text-sm leading-relaxed text-[#C9C6BA]">
          {item.summary}
        </p>
        <span className="mt-auto inline-flex items-center gap-2 border-t border-[#2A2B31] pt-4 text-sm font-medium text-ink transition-colors group-hover:text-brand-gold">
          View project
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}

export default function PortfolioGrid({ items }: PortfolioGridProps) {
  const [serviceType, setServiceType] = useState("all");
  const [industry, setIndustry] = useState("all");

  const serviceTypes = useMemo(
    () => Array.from(new Set(items.map((i) => i.serviceType))),
    [items],
  );
  const industries = useMemo(
    () => Array.from(new Set(items.map((i) => i.industry))),
    [items],
  );

  const filtered = items.filter(
    (i) =>
      (serviceType === "all" || i.serviceType === serviceType) &&
      (industry === "all" || i.industry === industry),
  );

  return (
    <div>
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end">
        <FilterSelect
          label="Service"
          allLabel="All services"
          value={serviceType}
          options={serviceTypes}
          onChange={setServiceType}
        />
        <FilterSelect
          label="Industry"
          allLabel="All industries"
          value={industry}
          options={industries}
          onChange={setIndustry}
        />
        <p
          className="text-sm text-[#8A8779] sm:ml-auto sm:pb-3"
          aria-live="polite"
        >
          {filtered.length} {filtered.length === 1 ? "project" : "projects"}
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-sm px-6 py-16 text-center ring-1 ring-[#2A2B31]">
          <p className="text-[#C9C6BA]">
            {items.length === 0
              ? "No projects to show yet."
              : "No projects match these filters."}
          </p>
          {items.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setServiceType("all");
                setIndustry("all");
              }}
              className="mt-4 cursor-pointer text-sm font-medium text-brand-gold underline underline-offset-4"
            >
              Show all projects
            </button>
          )}
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <ProjectCard key={item._id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
