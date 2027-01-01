import React from "react";
import { TbArrowRight, TbCheck } from "react-icons/tb";
import { useConsultationModal } from "@/context/ConsultationModalContext";

const engagements = [
  {
    situation: "“Something is wrong, but we can’t pin it down.”",
    name: "Systems audit",
    desc: "We review your software, integrations and the process around them, then tell you plainly what to keep, fix or replace.",
    receive: [
      "Findings ranked by business risk",
      "Security and reliability review",
      "A fix-first action list",
    ],
    panel: "bg-white text-ink",
    muted: "text-body",
    rule: "border-line",
    tick: "text-secondary-600",
  },
  {
    situation: "“We know the goal, but not the route.”",
    name: "Architecture and roadmap",
    desc: "We turn a business goal into a plan your board can approve and any competent team can build from, including ours.",
    receive: [
      "Workflows, screens and data model",
      "API and integration contracts",
      "Milestones and delivery scope",
    ],
    panel: "bg-primary-100 text-ink",
    muted: "text-ink/75",
    rule: "border-primary-300/70",
    tick: "text-primary-700",
  },
  {
    situation: "“We need it built, or rebuilt, properly.”",
    name: "Delivery and modernisation",
    desc: "One squad covers design, engineering, cloud and integrations. We build new, or replace weak modules while you keep operating.",
    receive: [
      "Working releases with demos",
      "Documentation and team handover",
      "Monitoring and ongoing improvement",
    ],
    panel: "bg-primary-700 text-white",
    muted: "text-white/85",
    rule: "border-white/25",
    tick: "text-secondary-300",
  },
];

const ConsultingSection: React.FC = () => {
  const { openModal } = useConsultationModal();

  return (
    <section
      id="consulting"
      className="band bg-mist"
      aria-labelledby="consulting-heading"
    >
      <div className="shell">
        <div className="max-w-3xl">
          <h2 id="consulting-heading" className="title">
            Good advice first. Code only where it pays for itself.
          </h2>
          <p className="lead mt-5">
            You don’t need a finished brief to talk to us. Start from the
            sentence that sounds most like your situation.
          </p>
        </div>

        <div className="mt-12 grid lg:mt-16 lg:grid-cols-3">
          {engagements.map((e) => (
            <article
              key={e.name}
              className={`flex flex-col p-7 md:p-9 xl:p-11 ${e.panel}`}
            >
              <p className="font-sora text-[1.375rem] font-medium leading-snug tracking-tight text-balance lg:min-h-[5.5rem] xl:text-2xl">
                {e.situation}
              </p>
              <div className={`mt-7 border-t pt-7 ${e.rule}`}>
                <h3 className="text-lg font-semibold">{e.name}</h3>
                <p className={`mt-2 leading-relaxed ${e.muted}`}>{e.desc}</p>
              </div>
              <ul className="mt-7 space-y-3 text-[0.9375rem] font-medium lg:mt-auto lg:pt-8">
                {e.receive.map((r) => (
                  <li key={r} className="flex gap-3">
                    <TbCheck
                      aria-hidden
                      strokeWidth={2.5}
                      className={`mt-0.5 h-[18px] w-[18px] shrink-0 ${e.tick}`}
                    />
                    {r}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
          <p className="lead max-w-2xl">
            Most clients start with a free 30-minute call. If we are not the
            right fit, we will say so.
          </p>
          <button
            type="button"
            onClick={() => openModal()}
            className="btn btn-outline shrink-0"
          >
            Talk through your situation
            <TbArrowRight aria-hidden />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ConsultingSection;
