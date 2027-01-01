import React from "react";
import { TbArrowRight } from "react-icons/tb";
import { useConsultationModal } from "@/context/ConsultationModalContext";

const commitments = [
  { value: "30 minutes", label: "First strategy call, free" },
  { value: "1 business day", label: "To hear back from us" },
  { value: "Nairobi", label: "Working across Africa" },
];

const HeroSection: React.FC = () => {
  const { openModal } = useConsultationModal();

  return (
    <section className="relative overflow-hidden bg-white pt-16 lg:pt-28">
      <div className="relative lg:min-h-[min(720px,calc(100svh-112px))]">
        <div className="shell relative z-10 flex items-center py-12 md:py-16 lg:min-h-[inherit] lg:py-12">
          <div className="lg:w-[47%]">
            <h1 className="font-sora text-[clamp(2.125rem,1.3rem+2.9vw,3.5rem)] font-semibold leading-[1.07] tracking-[-0.035em] text-balance">
              Software, integrations and payments your business can run on
            </h1>
            <p className="lead mt-6 max-w-[34rem]">
              APIHub Solutions is a software engineering and consulting company.
              We plan, build and look after web platforms, mobile apps, APIs and
              M-Pesa payment systems for businesses in Kenya and across Africa.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openModal()}
                className="btn btn-primary"
              >
                Book a free strategy call
                <TbArrowRight aria-hidden />
              </button>
              <a href="#services" className="btn btn-outline">
                See what we do
              </a>
            </div>
            <dl className="mt-10 grid max-w-[34rem] grid-cols-1 gap-x-6 gap-y-3 border-t border-line pt-5 sm:grid-cols-3">
              {commitments.map((c) => (
                <div
                  key={c.value}
                  className="flex flex-row-reverse items-baseline justify-between gap-4 sm:flex-col-reverse sm:justify-end sm:gap-1"
                >
                  <dt className="text-sm text-body">{c.label}</dt>
                  <dd className="font-sora font-semibold tracking-tight">
                    {c.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Slanted brand field with the product shot resting across its edge */}
        <div className="relative h-[78vw] max-h-[560px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:max-h-none lg:w-[49%]">
          <div className="hero-panel absolute inset-0 overflow-hidden bg-linear-to-br from-primary-600 to-primary-800">
            <svg
              viewBox="0 0 400 400"
              fill="none"
              aria-hidden
              className="absolute -right-[6%] -top-[7%] w-[92%] text-white/12"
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
          </div>
          <img
            src="/hero.webp"
            alt="Sample APIHub dashboard on a laptop with its companion mobile app"
            width={1361}
            height={1024}
            className="absolute right-0 top-1/2 h-[112%] w-auto max-w-none -translate-y-1/2 object-contain object-right lg:h-auto lg:w-[108%]"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
