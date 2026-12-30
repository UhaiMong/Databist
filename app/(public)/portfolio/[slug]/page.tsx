import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import connectDB from "@/lib/db/connectDB";
import { Portfolio } from "@/lib/models";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import CTA from "@/app/components/public/button/CTA";
import { phone, whatsApp } from "@/lib/constant";
import { buildPageMetadata } from "@/lib/seo";

interface PortfolioDetailPageProps {
  params: Promise<{ slug: string }>;
}

async function getItem(slug: string) {
  await connectDB();
  const item = await Portfolio.findOne({ slug, status: "completed" }).lean();
  return item ? JSON.parse(JSON.stringify(item)) : null;
}

export async function generateMetadata({
  params,
}: PortfolioDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = await getItem(slug);

  if (!item) return { title: "Case Study Not Found" };

  return buildPageMetadata({
    title: item.title,
    description: item.summary,
    path: `/portfolio/${item.slug}`,
    image: item.thumbnail,
  });
}

export const revalidate = 60;

const mono = { fontFamily: "var(--font-plex-mono)" };
const serif = { fontFamily: "var(--font-fraunces)" };

// Fields are plain text from the dashboard. Blank lines split paragraphs, and
// "## Heading" lines become headings. A leading "Project Description" line is
// dropped because the section already has its own title.
function PlainText({ text }: { text: string }) {
  const blocks = text
    .replace(/\r\n/g, "\n")
    .replace(/^\s*(?:#{1,6}\s*)?project description:?[ \t]*(?:\n|$)/i, "")
    .replace(/^#{1,6}\s.+$/gm, "\n$&\n")
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);

  return (
    <div className="space-y-5 leading-relaxed text-[#C9C6BA]">
      {blocks.map((block, i) => {
        const heading = block.match(/^#{1,6}\s+(.+)$/);
        return heading ? (
          <h3 key={i} className="pt-3 text-xl italic text-ink" style={serif}>
            {heading[1]}
          </h3>
        ) : (
          <p key={i} className="whitespace-pre-line wrap-break-word">
            {block}
          </p>
        );
      })}
    </div>
  );
}

// "Exam, Attendance, Report" reads better as a list; sentences stay as text.
function toResultList(text: string): string[] {
  if (/[.\n]/.test(text)) return [];
  const parts = text
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
  return parts.length > 1 && parts.every((part) => part.length <= 40)
    ? parts
    : [];
}

function DetailSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-[#2A2B31] py-10 first:border-t-0 first:pt-0">
      <h2 className="mb-5 text-2xl italic text-ink sm:text-3xl" style={serif}>
        {title}
      </h2>
      {children}
    </section>
  );
}

export default async function PortfolioDetailPage({
  params,
}: PortfolioDetailPageProps) {
  const { slug } = await params;
  const item = await getItem(slug);
  if (!item) notFound();

  const summary = item.summary?.trim();
  const results = item.resultsSummary?.trim();
  const description = item.description?.trim();
  const resultList = results ? toResultList(results) : [];
  const facts = [
    { label: "Service", value: item.serviceType },
    { label: "Industry", value: item.industry },
  ].filter((fact) => fact.value);

  return (
    <article className="flow-root bg-page-bg text-ink">
      <div className="mx-auto max-w-6xl px-4 pb-4 pt-12 sm:px-6 md:pt-16">
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-2 text-sm text-[#C9C6BA] transition-colors hover:text-brand-gold"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to
          Portfolio
        </Link>

        <h1
          className="mt-8 max-w-4xl text-4xl italic leading-tight text-ink wrap-break-word sm:text-5xl md:text-6xl"
          style={serif}
        >
          {item.title}
        </h1>

        <div className="relative mt-10 aspect-video overflow-hidden rounded-sm bg-[#15161B] ring-1 ring-[#2A2B31]">
          <Image
            src={item.thumbnail}
            alt={item.title}
            fill
            loading="eager"
            sizes="(max-width: 1152px) 100vw, 1104px"
            className="object-cover object-top"
          />
        </div>

        <div className="mt-10 grid items-start gap-10 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
          {/* Project facts: above the text on mobile, sticky beside it on desktop */}
          <aside className="rounded-sm bg-[#15161B] p-6 ring-1 ring-[#2A2B31] lg:sticky lg:top-24 lg:order-last">
            <dl className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              {facts.map(({ label, value }) => (
                <div key={label}>
                  <dt className="text-xs text-[#8A8779]" style={mono}>
                    {label}
                  </dt>
                  <dd className="mt-1 text-ink wrap-break-word">{value}</dd>
                </div>
              ))}
            </dl>
            {item.externalLink && (
              <a
                href={item.externalLink}
                target="_blank"
                rel="noopener noreferrer"
                className="brand-gradient mt-6 flex h-12 items-center justify-center gap-2 rounded-xl px-5 font-semibold text-white transition-opacity hover:opacity-90"
              >
                Visit live project
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </aside>

          <div className="min-w-0 max-w-2xl">
            {summary && (
              <DetailSection title="Short overview">
                <p className="whitespace-pre-line text-lg leading-relaxed text-ink wrap-break-word">
                  {summary}
                </p>
              </DetailSection>
            )}

            {results && (
              <DetailSection title="Results of this project">
                {resultList.length > 0 ? (
                  <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                    {resultList.map((result, i) => (
                      <li key={i} className="flex gap-3 text-[#C9C6BA]">
                        <Check
                          className="mt-1 h-4 w-4 shrink-0 text-brand-gold"
                          aria-hidden="true"
                        />
                        {result}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <PlainText text={results} />
                )}
              </DetailSection>
            )}

            {description && (
              <DetailSection title="About this project">
                <PlainText text={description} />
              </DetailSection>
            )}
          </div>
        </div>
      </div>

      {/* No _id here: the CTA would send it to booking as a service id. */}
      <CTA
        service={{ name: "a project like this" }}
        styleCall="bg-primary text-slate-200"
        styleWhatsApp="bg-green-800 text-white hover:bg-green-500 hover:text-white transaction-colors duration-300 px-3"
        contactNo={phone}
        whatsappNo={whatsApp}
        imageUrl="/contact.jpg"
      />
    </article>
  );
}
