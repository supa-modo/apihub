import React from "react";

const steps = [
  {
    title: "Discovery and audit",
    desc: "We map the process, users, data sources, integrations and risks before writing any code.",
    output: "Agreed success measures",
  },
  {
    title: "Architecture and scope",
    desc: "Workflows, screens, API contracts, database design and security controls, set out in one plan.",
    output: "A delivery plan you approve",
  },
  {
    title: "Build in usable releases",
    desc: "Working increments with demos, feedback and automated checks, documented as the system grows.",
    output: "Software you can try early",
  },
  {
    title: "Launch with confidence",
    desc: "Deployment, monitoring, backups and user handover, with checks on the workflows that matter most.",
    output: "A live, monitored system",
  },
  {
    title: "Improve from real data",
    desc: "We refine performance, reports and automation based on how your team actually uses the product.",
    output: "Measured improvements",
  },
];

const ProcessSection: React.FC = () => (
  <section
    id="process"
    className="band bg-mist"
    aria-labelledby="process-heading"
  >
    <div className="shell">
      <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
        <h2 id="process-heading" className="title lg:col-span-7">
          A practical path from idea to dependable software
        </h2>
        <p className="lead lg:col-span-5">
          Clear scope, visible progress and a disciplined launch. Each stage
          ends with something you can hold us to.
        </p>
      </div>

      <ol className="mt-12 lg:mt-16 lg:grid lg:grid-cols-5">
        {steps.map((step, i) => {
          const last = i === steps.length - 1;
          return (
            <li
              key={step.title}
              className="relative flex flex-col pb-10 pl-14 last:pb-0 lg:pb-0 lg:pl-0 lg:pr-7 lg:pt-16"
            >
              {/* Connector: vertical on phones, horizontal on desktop */}
              {!last && (
                <span
                  aria-hidden
                  className="absolute bottom-0 left-[17px] top-9 w-0.5 bg-primary-300 lg:bottom-auto lg:left-9 lg:right-0 lg:top-[17px] lg:h-0.5 lg:w-auto"
                />
              )}
              <span
                aria-hidden
                className={`absolute left-0 top-0 flex h-9 w-9 items-center justify-center rounded-full font-sora text-[0.9375rem] font-semibold text-white ${
                  last ? "bg-secondary-600" : "bg-primary-600"
                }`}
              >
                {i + 1}
              </span>
              <h3 className="pt-1 font-sora text-lg font-semibold leading-snug tracking-tight lg:pt-0">
                {step.title}
              </h3>
              <p className="mt-2.5 leading-relaxed text-body">{step.desc}</p>
              <p className="mt-4 text-[0.9375rem] font-semibold text-primary-700 lg:mt-auto lg:pt-5">
                {step.output}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  </section>
);

export default ProcessSection;
