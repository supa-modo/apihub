import React, { useRef } from "react";
import { TbArrowRight } from "react-icons/tb";
import { useConsultationModal } from "@/context/ConsultationModalContext";
import { INDUSTRIES, type IndustryId } from "@/data/industries";

type Props = { active: IndustryId; onChange: (id: IndustryId) => void };

const SolutionsSection: React.FC<Props> = ({ active, onChange }) => {
  const { openModal } = useConsultationModal();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const last = INDUSTRIES.length - 1;
    const next = {
      ArrowDown: i === last ? 0 : i + 1,
      ArrowRight: i === last ? 0 : i + 1,
      ArrowUp: i === 0 ? last : i - 1,
      ArrowLeft: i === 0 ? last : i - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    onChange(INDUSTRIES[next].id);
    tabs.current[next]?.focus();
  };

  return (
    <section
      id="solutions"
      className="band bg-ink text-white"
      aria-labelledby="solutions-heading"
    >
      <div className="shell">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
          <h2 id="solutions-heading" className="title lg:col-span-7">
            Purpose-built solutions for complex industries
          </h2>
          <p className="lead text-white/75 lg:col-span-5">
            Every sector has its own rules, records and payment habits. We design around those first, then the screens.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          <div
            role="tablist"
            aria-label="Industries"
            className="grid grid-cols-2 gap-x-4 self-start lg:col-span-4 lg:grid-cols-1"
          >
            {INDUSTRIES.map((ind, i) => {
              const on = ind.id === active;
              return (
                <button
                  key={ind.id}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${ind.id}`}
                  aria-selected={on}
                  aria-controls={`panel-${ind.id}`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => onChange(ind.id)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className={`group relative border-t py-4 text-left transition-colors duration-300 lg:py-7 ${
                    on
                      ? "border-primary-400 text-white"
                      : "border-white/20 text-white/70 hover:text-white"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full bg-secondary-400 transition-transform duration-300 ${
                      on ? "scale-100" : "scale-0"
                    }`}
                  />
                  <span className="flex items-center justify-between gap-3">
                    <span className="font-sora text-base font-semibold leading-snug tracking-tight md:text-xl lg:text-2xl">
                      {ind.name}
                    </span>
                    <TbArrowRight
                      aria-hidden
                      className={`hidden h-5 w-5 shrink-0 transition-all duration-300 lg:block ${
                        on ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"
                      }`}
                    />
                  </span>
                  <span className="mt-1 hidden text-[0.9375rem] text-white/70 sm:block">
                    {ind.audience}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8">
            {INDUSTRIES.map((ind) => (
              <div
                key={ind.id}
                role="tabpanel"
                id={`panel-${ind.id}`}
                aria-labelledby={`tab-${ind.id}`}
                hidden={ind.id !== active}
                className="panel-in"
              >
                <div className="slant-corner aspect-4/3 overflow-hidden bg-ink-soft sm:aspect-16/9 lg:aspect-2/1">
                  <img
                    src={ind.image}
                    alt={ind.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-12">
                  <div>
                    <h3 className="font-sora text-2xl font-semibold leading-snug tracking-tight text-balance">
                      {ind.headline}
                    </h3>
                    <p className="mt-4 leading-relaxed text-white/75">
                      {ind.problem}
                    </p>
                  </div>
                  <div>
                    <ul>
                      {ind.builds.map((b) => (
                        <li
                          key={b}
                          className="border-b border-white/15 py-3 font-medium first:pt-0"
                        >
                          {b}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 text-[0.9375rem] text-white/75">
                      Connects to {ind.connects.join(", ")}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-5 border-t border-white/20 pt-8 md:flex-row md:items-center lg:mt-16">
          <p className="max-w-2xl leading-relaxed text-white/75">
            In a different sector? The same foundations of payments, approvals,
            records and reporting carry over to most operations.
          </p>
          <button
            type="button"
            onClick={() => openModal()}
            className="btn btn-white shrink-0"
          >
            Tell us about your industry
            <TbArrowRight aria-hidden />
          </button>
        </div>
      </div>
    </section>
  );
};

export default SolutionsSection;
