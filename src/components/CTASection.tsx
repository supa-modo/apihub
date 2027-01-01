import React from "react";
import { TbArrowRight } from "react-icons/tb";
import { useConsultationModal } from "@/context/ConsultationModalContext";
import { CONTACT } from "@/data/contact";

const CTASection: React.FC = () => {
  const { openModal } = useConsultationModal();

  const details = [
    { label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { label: "Phone", value: CONTACT.phone, href: CONTACT.phoneHref },
    { label: "Office", value: CONTACT.location },
    { label: "Hours", value: CONTACT.hours },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-primary-700 text-white"
      aria-labelledby="cta-heading"
    >
      {/* Cropped connector from the logo */}
      <svg
        viewBox="0 0 400 400"
        fill="none"
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-28 w-[420px] text-white/10 lg:-right-10 lg:w-[620px]"
      >
        <g stroke="currentColor" strokeWidth="30">
          <path d="M104 96 200 42l96 54" />
          <path d="M56 158v118l88 51" />
          <path d="M344 158v118l-88 51" />
          <path d="M344 100l-62 36M56 100l62 36M200 356v-72" />
        </g>
        <g fill="currentColor">
          <circle cx="352" cy="96" r="34" />
          <circle cx="48" cy="96" r="34" />
          <circle cx="200" cy="366" r="34" />
        </g>
      </svg>

      <div className="band shell relative">
        <h2
          id="cta-heading"
          className="max-w-4xl font-sora text-[clamp(2rem,1.2rem+3.2vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-balance"
        >
          Bring us the problem. We’ll help you work out what to build.
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
          Your first 30-minute strategy call is free and carries no obligation.
          Share your timeline and current systems, and we will put you in touch
          with the right engineer sooner.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => openModal()}
            className="btn btn-white"
          >
            Book a consultation
            <TbArrowRight aria-hidden />
          </button>
          <a
            href={`mailto:${CONTACT.email}?subject=Project%20inquiry`}
            className="btn btn-ghost-light"
          >
            Email the team
          </a>
        </div>

        <dl className="mt-14 grid gap-x-8 gap-y-6 border-t border-white/30 pt-8 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {details.map((d) => (
            <div key={d.label}>
              <dt className="text-[0.9375rem] text-white/80">{d.label}</dt>
              <dd className="mt-1 text-lg font-semibold">
                {d.href ? (
                  <a
                    href={d.href}
                    className="underline-offset-4 hover:underline"
                  >
                    {d.value}
                  </a>
                ) : (
                  d.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default CTASection;
