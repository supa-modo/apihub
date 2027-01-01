import React from "react";
import {
  TbBuildingBank,
  TbCalculator,
  TbChartBar,
  TbDeviceMobile,
  TbFileCheck,
  TbMessage,
  TbUsers,
  TbWallet,
} from "react-icons/tb";

const inputs = [
  { icon: TbWallet, label: "M-Pesa" },
  { icon: TbBuildingBank, label: "Bank APIs" },
  { icon: TbCalculator, label: "Accounting" },
  { icon: TbMessage, label: "SMS and email" },
];

const outputs = [
  { icon: TbUsers, label: "Client portal" },
  { icon: TbDeviceMobile, label: "Mobile app" },
  { icon: TbChartBar, label: "Live reports" },
  { icon: TbFileCheck, label: "Audit trail" },
];

const reasons = [
  {
    title: "Architecture that leaves room",
    desc: "Clean APIs and sensible data design, so the next module is an addition and not a rewrite.",
  },
  {
    title: "Security from the first sprint",
    desc: "Role-based access, rate limits, backups and traceable actions are part of the build, not an extra.",
  },
  {
    title: "Progress you can see",
    desc: "Working demos at regular intervals, with scope and costs discussed in the open.",
  },
  {
    title: "Proven, modern tools",
    desc: "Widely used technology that other engineers know, so your system never depends on us alone.",
  },
];

/** Row centres, as a % of the diagram height, for four evenly spread chips */
const ROWS = [12.5, 37.5, 62.5, 87.5];

const Chips: React.FC<{ items: typeof inputs }> = ({ items }) => (
  <ul className="relative grid grid-rows-4">
    {items.map(({ icon: Icon, label }) => (
      <li key={label} className="flex items-center">
        <span className="flex w-full flex-col items-center gap-1.5 rounded-md border border-line bg-white px-1.5 py-3 text-center text-[0.8125rem] font-semibold leading-tight sm:flex-row sm:gap-3 sm:px-4 sm:py-4 sm:text-left sm:text-[0.9375rem]">
          <Icon
            aria-hidden
            className="h-5 w-5 shrink-0 text-primary-600"
            strokeWidth={1.7}
          />
          {label}
        </span>
      </li>
    ))}
  </ul>
);

const Wires: React.FC<{ flip?: boolean }> = ({ flip }) => (
  <svg
    viewBox="0 0 100 100"
    preserveAspectRatio="none"
    fill="none"
    aria-hidden
    className={`h-full w-full ${flip ? "-scale-x-100" : ""}`}
  >
    {ROWS.map((y, i) => (
      <path
        key={y}
        d={`M0 ${y}H28L72 ${44 + i * 4}H100`}
        vectorEffect="non-scaling-stroke"
        strokeWidth={2}
        className={flip ? "stroke-secondary-500" : "stroke-primary-400"}
      />
    ))}
  </svg>
);

const WhyChooseUs: React.FC = () => (
  <section
    id="about"
    className="band bg-white"
    aria-labelledby="about-heading"
  >
    <div className="shell">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <h2 id="about-heading" className="title">
            One dependable hub, not another tool to log in to
          </h2>
          <p className="lead mt-5">
            Most businesses already have the systems they need. What is missing
            is the layer between them. We build that layer, so a payment made
            on a phone shows up in the right account, report and customer
            record without anyone retyping it.
          </p>
        </div>

        <figure className="lg:col-span-7">
          <figcaption className="sr-only">
            M-Pesa, bank APIs, accounting, SMS and email feed into an APIHub
            system, which powers a client portal, mobile app, live reports and
            an audit trail.
          </figcaption>
          <div className="grid h-[400px] grid-cols-[minmax(0,1fr)_minmax(0,0.4fr)_88px_minmax(0,0.4fr)_minmax(0,1fr)] sm:h-[420px] sm:grid-cols-[minmax(0,1fr)_minmax(0,0.5fr)_140px_minmax(0,0.5fr)_minmax(0,1fr)]">
            <Chips items={inputs} />
            <Wires />
            <div className="flex items-center">
              <div className="flex aspect-square w-full items-center justify-center [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)] bg-ink">
                <img
                  src="/logo31.png"
                  alt=""
                  width={209}
                  height={195}
                  className="w-[58%]"
                />
              </div>
            </div>
            <Wires flip />
            <Chips items={outputs} />
          </div>
        </figure>
      </div>

      <dl className="mt-14 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
        {reasons.map((r) => (
          <div key={r.title} className="border-t-2 border-ink pt-5">
            <dt className="font-sora text-lg font-semibold leading-snug tracking-tight">
              {r.title}
            </dt>
            <dd className="mt-2.5 leading-relaxed text-body">{r.desc}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default WhyChooseUs;
