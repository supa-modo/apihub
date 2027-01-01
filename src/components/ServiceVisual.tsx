import React from "react";
import clsx from "clsx";
import {
  TbArrowsLeftRight,
  TbCheck,
  TbCloudCheck,
  TbFlag,
  TbGitCommit,
  TbHeartbeat,
  TbRocket,
  TbTestPipe,
} from "react-icons/tb";
import type { ServiceSlug } from "@/data/services";

/* Small illustrated scenes, one per service. Decorative: all sample data. */

const card = "rounded-xl bg-white text-ink shadow-[0_18px_40px_-16px_rgb(10_20_48/0.45)]";
const ease = "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]";

const Portal = () => (
  <div
    className={clsx(
      card,
      ease,
      "absolute -bottom-3 left-6 right-6 top-8 overflow-hidden group-hover:-translate-y-2 sm:left-10 sm:right-10",
    )}
  >
    <div className="flex items-center gap-1.5 border-b border-line px-4 py-3 text-xs font-semibold">
      <span className="mr-auto font-sora text-sm">Approvals</span>
      <span className="rounded-full bg-primary-600 px-3 py-1 text-white">Staff</span>
      <span className="rounded-full bg-mist px-3 py-1 text-body">Client</span>
      <span className="hidden rounded-full bg-mist px-3 py-1 text-body sm:block">Admin</span>
    </div>
    {[
      ["Supplier invoice", "Finance", "Approved", "bg-secondary-100 text-secondary-800"],
      ["New client account", "Operations", "In review", "bg-amber-100 text-amber-900"],
      ["Refund request", "Support", "Approved", "bg-secondary-100 text-secondary-800"],
      ["Monthly report", "Management", "Scheduled", "bg-primary-100 text-primary-800"],
    ].map(([item, team, state, tone]) => (
      <div
        key={item}
        className="flex items-center gap-4 border-b border-line px-4 py-3 text-[0.8125rem]"
      >
        <span className="flex-1 truncate font-semibold">{item}</span>
        <span className="hidden w-28 text-body sm:block">{team}</span>
        <span className={clsx("w-22 rounded-full py-0.5 text-center text-xs font-semibold", tone)}>
          {state}
        </span>
      </div>
    ))}
  </div>
);

const Phone = () => (
  <div
    className={clsx(
      ease,
      "absolute left-1/2 top-7 w-60 -translate-x-1/2 rounded-t-[2.2rem] bg-ink p-2.5 pb-0 shadow-2xl group-hover:-translate-y-3",
    )}
  >
    <div className="h-72 rounded-t-[1.7rem] bg-white px-4 pt-3 text-ink">
      <span className="mx-auto block h-4 w-16 rounded-full bg-ink" />
      <p className="mt-3 font-sora text-sm font-semibold">Today’s visits</p>
      <p className="mt-2 flex items-center gap-2 rounded-lg bg-secondary-100 px-2.5 py-2 text-xs font-semibold text-secondary-800">
        <TbCloudCheck className="h-4 w-4" />
        Back online, 3 visits synced
      </p>
      {["Kilimani branch", "Ngong Road site", "Thika depot"].map((v) => (
        <p
          key={v}
          className="flex items-center justify-between border-b border-line py-2.5 text-[0.8125rem] font-medium"
        >
          {v}
          <TbCheck className="h-4 w-4 text-secondary-600" strokeWidth={3} />
        </p>
      ))}
    </div>
  </div>
);

const Api = () => (
  <div className="absolute inset-x-6 top-8 space-y-3 font-mono text-[0.8125rem] leading-6 sm:inset-x-8">
    <div className={clsx(ease, "w-fit max-w-full rounded-xl rounded-bl-sm bg-white/10 px-4 py-2.5 group-hover:-translate-x-1")}>
      <span className="font-bold text-primary-300">POST</span> /v1/collections
    </div>
    <pre
      className={clsx(
        ease,
        "ml-auto w-fit max-w-full overflow-hidden rounded-xl rounded-tr-sm bg-white/[0.06] px-4 py-3 font-mono ring-1 ring-white/15 group-hover:translate-x-1",
      )}
    >
      <span className="font-bold text-secondary-300">201 Created</span>
      {"\n{\n"}
      {'  "reference": '}
      <span className="text-primary-300">"INV-204"</span>
      {',\n  "amount": '}
      <span className="text-secondary-300">12500</span>
      {',\n  "status": '}
      <span className="text-primary-300">"matched"</span>
      {"\n}"}
    </pre>
  </div>
);

const Pipeline = () => (
  <div className="absolute inset-x-6 top-10 sm:inset-x-10">
    <div className="relative">
      <div className="absolute left-6 right-6 top-6 h-0.5 bg-primary-300">
        <span className="signal absolute -top-[5px] -ml-1.5 h-3 w-3 rounded-full bg-secondary-500" />
      </div>
      <ol className="relative flex justify-between">
        {[
          [TbGitCommit, "Commit"],
          [TbTestPipe, "Test"],
          [TbRocket, "Deploy"],
          [TbHeartbeat, "Monitor"],
        ].map(([I, label], i) => {
          const Icon = I as typeof TbRocket;
          return (
            <li key={label as string} className="flex w-12 flex-col items-center gap-2">
              <span
                className={clsx(
                  "flex h-12 w-12 items-center justify-center rounded-full",
                  i === 3 ? "bg-secondary-600 text-white" : "bg-primary-600 text-white",
                )}
              >
                <Icon className="h-6 w-6" strokeWidth={1.7} />
              </span>
              <span className="text-[0.8125rem] font-semibold">{label as string}</span>
            </li>
          );
        })}
      </ol>
    </div>
    <div className={clsx(card, "mt-7 flex items-center gap-5 px-5 py-4")}>
      <span className="text-[0.8125rem] font-semibold leading-snug">
        Health checks
      </span>
      <span className="flex h-8 flex-1 items-stretch gap-[3px]">
        {Array.from({ length: 30 }, (_, i) => (
          <span
            key={i}
            className={clsx(
              "flex-1 origin-bottom rounded-full transition-transform duration-500 group-hover:scale-y-100",
              i === 11 ? "bg-amber-400" : "bg-secondary-500",
              i % 3 === 0 ? "scale-y-75" : i % 3 === 1 ? "scale-y-90" : "scale-y-60",
              i > 17 && "max-sm:hidden",
            )}
            style={{ transitionDelay: `${i * 12}ms` }}
          />
        ))}
      </span>
    </div>
  </div>
);

const Mapping = () => {
  const from = ["Customer name", "Phone number", "Amount due"];
  const to = ["Ledger balance", "Account name", "SMS recipient"];
  const Box: React.FC<{ title: string; rows: string[] }> = ({ title, rows }) => (
    <div className={clsx(card, "min-w-0 flex-1 overflow-hidden")}>
      <p className="bg-ink px-4 py-2.5 text-[0.8125rem] font-semibold text-white">
        {title}
      </p>
      {rows.map((r) => (
        <p
          key={r}
          className="flex h-12 items-center border-b border-line px-4 text-[0.8125rem] font-medium leading-tight last:border-0"
        >
          {r}
        </p>
      ))}
    </div>
  );
  return (
    <div className="absolute inset-x-6 top-9 flex items-end sm:inset-x-10">
      <Box title="CRM" rows={from} />
      <div className="relative h-36 w-14 flex-none sm:w-28">
        <svg
          viewBox="0 0 100 144"
          preserveAspectRatio="none"
          fill="none"
          className="h-full w-full"
        >
          {[
            [24, 72],
            [72, 120],
            [120, 24],
          ].map(([a, b], i) => (
            <path
              key={a}
              d={`M0 ${a}H22L78 ${b}H100`}
              vectorEffect="non-scaling-stroke"
              strokeWidth={2.5}
              className={i === 2 ? "stroke-secondary-600" : "stroke-primary-600"}
            />
          ))}
        </svg>
        <span className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-primary-700 shadow-lg transition-transform duration-700 group-hover:rotate-180">
          <TbArrowsLeftRight className="h-5 w-5" />
        </span>
      </div>
      <Box title="Accounts" rows={to} />
    </div>
  );
};

const Reconcile = () => (
  <div className="absolute inset-x-6 top-8 space-y-2.5 sm:inset-x-8">
    {[
      ["KES 12,500", "Matched to INV-204", true],
      ["KES 8,000", "Matched to INV-198", true],
      ["KES 3,250", "No reference, sent for review", false],
    ].map(([amount, note, ok], i) => (
      <div
        key={amount as string}
        className={clsx(
          card,
          ease,
          "flex items-center gap-3.5 px-4 py-3",
          i === 1 && "ml-4 -mr-2 group-hover:-translate-x-3 sm:ml-8",
          i !== 1 && "mr-2 group-hover:translate-x-1 sm:mr-6",
        )}
      >
        <span
          className={clsx(
            "flex h-9 w-9 flex-none items-center justify-center rounded-full",
            ok ? "bg-secondary-100 text-secondary-700" : "bg-amber-100 text-amber-800",
          )}
        >
          {ok ? (
            <TbCheck className="h-5 w-5" strokeWidth={2.5} />
          ) : (
            <TbFlag className="h-5 w-5" />
          )}
        </span>
        <span className="min-w-0">
          <span className="block font-sora text-[0.9375rem] font-semibold tabular-nums">
            {amount}
          </span>
          <span className="block truncate text-[0.8125rem] text-body">{note}</span>
        </span>
      </div>
    ))}
  </div>
);

const SCENES: Record<ServiceSlug, React.FC> = {
  "web-platforms": Portal,
  "mobile-apps": Phone,
  "api-architecture": Api,
  "cloud-devops": Pipeline,
  integrations: Mapping,
  payments: Reconcile,
};

const ServiceVisual: React.FC<{ slug: ServiceSlug }> = ({ slug }) => {
  const Scene = SCENES[slug];
  return (
    <div aria-hidden className="relative h-64 select-none overflow-hidden sm:h-[272px]">
      <Scene />
    </div>
  );
};

export default ServiceVisual;
