import React from "react";
import clsx from "clsx";
import { TbArrowUp } from "react-icons/tb";
import NairobiCard from "@/components/NairobiCard";
import { CONTACT } from "@/data/contact";
import { INDUSTRIES, type IndustryId } from "@/data/industries";
import { SERVICES_CATALOG } from "@/data/services";

type RouteLink = { label: string; href: string; onClick?: () => void };

const company: RouteLink[] = [
  { label: "Consulting", href: "#consulting" },
  { label: "Why APIHub", href: "#about" },
  { label: "How we work", href: "#process" },
  { label: "Common questions", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

/** One branch of the link map: a station, its line, and a stop per link */
const Route: React.FC<{
  name: string;
  links: RouteLink[];
  line: string;
  station: string;
  className?: string;
}> = ({ name, links, line, station, className }) => (
  <nav aria-label={name} className={clsx("relative", className)}>
    <div className="relative flex items-center gap-3.5">
      <span
        aria-hidden
        className={clsx(
          "h-[18px] w-[18px] flex-none rounded-full border-4 bg-ink",
          station,
        )}
      />
      <h2 className="font-sora text-lg font-semibold tracking-tight">{name}</h2>
    </div>
    <ul className="relative pt-2.5">
      <span
        aria-hidden
        className={clsx("absolute bottom-[22px] left-2 top-0 w-0.5", line)}
      />
      {links.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            onClick={link.onClick}
            className="group relative flex min-h-11 items-center py-2 pl-8 text-[0.9375rem] leading-snug text-white/80 transition-colors hover:text-white"
          >
            <span
              aria-hidden
              className={clsx(
                "absolute left-2 h-0.5 w-3.5 origin-left transition-transform duration-300 group-hover:scale-x-125",
                line,
              )}
            />
            <span
              aria-hidden
              className="absolute left-5 h-[7px] w-[7px] -translate-x-1/2 rounded-full bg-white/70 transition-[background-color,scale] duration-300 group-hover:scale-150 group-hover:bg-secondary-400"
            />
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              {link.label}
            </span>
          </a>
        </li>
      ))}
    </ul>
  </nav>
);

const Footer: React.FC<{ onSelectIndustry: (id: IndustryId) => void }> = ({
  onSelectIndustry,
}) => (
  <footer className="overflow-hidden bg-ink text-white">
    <div className="shell pt-12 lg:pt-16">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-16">
        <div className="flex flex-col lg:col-span-7">
          <img
            src="/logo-light.webp"
            alt="APIHub Solutions"
            width={858}
            height={291}
            loading="lazy"
            className="-ml-2 h-16 w-auto self-start"
          />
          <p className="mt-6 max-w-[34rem] font-sora text-[clamp(1.375rem,1.1rem+1vw,1.875rem)] font-medium leading-snug tracking-tight text-balance">
            Software engineering and consulting, connected from Nairobi to the
            rest of Africa.
          </p>

          <div className="relative mt-10 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-[1.35fr_1.1fr_1fr] lg:mt-auto lg:pt-12">
            <Route
              name="Services"
              className="col-span-2 sm:col-span-1"
              line="bg-primary-500"
              station="border-primary-500"
              links={SERVICES_CATALOG.map((s) => ({
                label: s.title,
                href: `#${s.slug}`,
              }))}
            />
            <Route
              name="Industries"
              line="bg-secondary-500"
              station="border-secondary-500"
              links={INDUSTRIES.map((ind) => ({
                label: ind.name,
                href: "#solutions",
                onClick: () => onSelectIndustry(ind.id),
              }))}
            />
            <Route
              name="Company"
              line="bg-[#22b8e6]"
              station="border-[#22b8e6]"
              links={company}
            />
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <NairobiCard />
          <div className="corner-cut [--cut:var(--color-ink)]">
            <a href="#top" className="btn btn-white">
              Back to top
              <TbArrowUp aria-hidden className="!transform-none" />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-12 flex flex-col justify-between gap-2 text-sm text-white/70 sm:flex-row lg:mt-14">
        <p>
          &copy; {new Date().getFullYear()} APIHub Solutions. All rights
          reserved.
        </p>
        <p>{CONTACT.location}</p>
      </div>

      {/* Wordmark running off the page; the i is dotted with the logo's node */}
      <div aria-hidden className="@container mt-6 select-none">
        <p className="-mb-[0.3em] -ml-[0.055em] whitespace-nowrap font-sora text-[27.8cqw] font-bold leading-[1] tracking-[-0.055em] text-[#1c2c62]">
          Ap
          <span className="relative inline-block">
            ı
            <span className="absolute left-[56%] top-[0.055em] h-[0.17em] w-[0.17em] -translate-x-1/2 rounded-full bg-secondary-500" />
          </span>
          Hub
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
