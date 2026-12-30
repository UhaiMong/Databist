import { Metadata } from "next";
import {
  Code2,
  Megaphone,
  Search,
  BrainCircuit,
  type LucideIcon,
} from "lucide-react";
import CTA from "@/app/components/public/button/CTA";
import { phone, whatsApp } from "@/lib/constant";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Since 2022, Databist has helped businesses in Bangladesh, the UAE, and beyond grow with web development, digital marketing, SEO, and AI driven data solutions.",
  path: "/about",
  image: "/aboutBanner.jpg",
});

// The public layout reads nav and settings from the database.
export const revalidate = 60;

const SERVICES: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: "Web Development Solutions",
    text: "We build websites, online stores, and web apps that load fast and work well on any screen. They are easy for your customers to use, and easy for your team to manage.",
    icon: Code2,
  },
  {
    title: "Digital Marketing Services",
    text: "We help the right people find you on social media, on Google, and in their inbox. We plan the campaign, make the content, run the ads, and show you what your money is doing.",
    icon: Megaphone,
  },
  {
    title: "SEO Services",
    text: "We help your site show up when people search for what you sell. That means fixing technical problems, writing useful pages, and building trust with search engines step by step.",
    icon: Search,
  },
  {
    title: "AI Driven Data Solutions",
    text: "Your business already has useful data. We use AI to collect it, clean it, and turn it into simple reports and smart tools, so you can stop guessing and save hours of manual work.",
    icon: BrainCircuit,
  },
];

const VALUES = [
  {
    title: "Be honest",
    text: "If something will not work for you, we will say so. Even if it means a smaller project for us.",
  },
  {
    title: "Keep it simple",
    text: "No heavy words and no confusing reports. You should always know what we are doing and why.",
  },
  {
    title: "Care about results",
    text: "A nice design is good. A nice design that brings you customers is better. We work for the second one.",
  },
  {
    title: "Own our work",
    text: "When we make a mistake, we tell you and we fix it. We do not hide it or blame someone else.",
  },
  {
    title: "Keep learning",
    text: "The web changes every month. We test new tools ourselves before we suggest them to you.",
  },
  {
    title: "Stay close",
    text: "Launch day is not goodbye. We like to stay in touch and help as your business grows.",
  },
];

const DIRECTION = [
  {
    label: "Our mission",
    title: "Make good digital work easy to get",
    text: "We want every business, big or small, to have a strong website, clear marketing, and data it can trust. Our job is to make that simple, fairly priced, and free of stress.",
  },
  {
    label: "Our vision",
    title: "Be the team businesses trust to grow with",
    text: "We see a future where a small shop in Bangladesh can use the same smart tools as a large global brand. We want to be the partner that helps them get there.",
  },
];

const mono = { fontFamily: "var(--font-plex-mono)" };
const serif = { fontFamily: "var(--font-fraunces)" };

function SectionHeading({ label, title }: { label: string; title: string }) {
  return (
    <div className="mb-12 max-w-xl">
      <span
        className="block text-[11px] uppercase tracking-[0.25em] text-[#8A8779]"
        style={mono}
      >
        {label}
      </span>
      <h2 className="mt-3 text-4xl italic text-ink sm:text-5xl" style={serif}>
        {title}
      </h2>
    </div>
  );
}

export default function AboutUsPage() {
  return (
    <div className="bg-page-bg text-ink">
      {/* Who we are */}
      <section className="px-4 pb-20 pt-20 sm:px-6 md:pt-28">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="mb-6 block h-px w-10 bg-brand-gold" />
            <span
              className="block text-[11px] uppercase tracking-[0.25em] text-[#8A8779]"
              style={mono}
            >
              About Databist
            </span>
            <h1
              className="mt-3 text-4xl italic leading-tight text-ink sm:text-5xl md:text-6xl"
              style={serif}
            >
              Who we are
            </h1>
            <p className="mt-6 max-w-md text-xl leading-relaxed text-ink">
              We are a digital team that has been helping businesses grow
              online since 2022.
            </p>
          </div>

          <div className="space-y-5 text-base leading-relaxed text-[#C9C6BA] lg:pt-12">
            <p>
              Databist started with a simple idea. Many business owners were
              paying one person for a website, another for ads, and someone else
              for SEO. Nobody was looking at the full picture.
            </p>
            <p>
              So we put it all under one roof. Our developers, marketers, and
              data people work together on the same goal, which is yours. You
              talk to one team, and that team takes care of the rest.
            </p>
            <p>
              Today we work with businesses in Bangladesh, the UAE, and beyond.
              The way we work has not changed. We listen first, tell you the
              truth, and then get the job done.
            </p>
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="border-t border-[#2A2B31] px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <SectionHeading label="Our services" title="What we do" />
          <div className="grid gap-6 md:grid-cols-2">
            {SERVICES.map(({ title, text, icon: Icon }) => (
              <div
                key={title}
                className="rounded-sm bg-[#15161B] p-6 ring-1 ring-[#2A2B31] sm:p-8"
              >
                <Icon className="h-6 w-6 text-brand-gold" aria-hidden="true" />
                <h3 className="mt-5 text-xl italic text-ink" style={serif}>
                  {title}
                </h3>
                <p className="mt-3 leading-relaxed text-[#C9C6BA]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our values */}
      <section className="border-t border-[#2A2B31] px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <SectionHeading label="How we work" title="Our values" />
          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map(({ title, text }) => (
              <div key={title} className="border-t border-brand-gold/40 pt-5">
                <h3 className="text-xl italic text-ink" style={serif}>
                  {title}
                </h3>
                <p className="mt-2 leading-relaxed text-[#C9C6BA]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission and vision */}
      <section className="border-t border-[#2A2B31] px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <SectionHeading label="Where we are going" title="Mission and vision" />
          <div className="grid gap-6 md:grid-cols-2">
            {DIRECTION.map(({ label, title, text }) => (
              <div
                key={label}
                className="rounded-sm bg-[#15161B] p-6 ring-1 ring-[#2A2B31] sm:p-10"
              >
                <span
                  className="block text-xs uppercase tracking-[0.2em] text-brand-gold"
                  style={mono}
                >
                  {label}
                </span>
                <h3
                  className="mt-4 text-2xl italic leading-snug text-ink"
                  style={serif}
                >
                  {title}
                </h3>
                <p className="mt-4 leading-relaxed text-[#C9C6BA]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="w-full border border-transparent bg-page-bg">
        <CTA
          service={{ name: "Databist" }}
          styleCall="bg-primary"
          styleWhatsApp="bg-green-800 text-white hover:bg-green-500 hover:text-white transaction-colors duration-300 px-3"
          contactNo={phone}
          whatsappNo={whatsApp}
          imageUrl="/contact.jpg"
        />
      </div>
    </div>
  );
}
