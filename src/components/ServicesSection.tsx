import React from "react";
import clsx from "clsx";
import { TbArrowUpRight } from "react-icons/tb";
import ServiceVisual from "@/components/ServiceVisual";
import { useConsultationModal } from "@/context/ConsultationModalContext";
import { SERVICES_CATALOG, type ServiceSlug } from "@/data/services";

/** Tile width on desktop, ground colour and matching text colour */
const TILES: Record<ServiceSlug, { span: string; ground: string; text: string }> = {
  "web-platforms": {
    span: "lg:col-span-7",
    ground: "bg-primary-600 text-white",
    text: "text-white/85",
  },
  "mobile-apps": {
    span: "lg:col-span-5",
    ground: "bg-secondary-200 text-ink",
    text: "text-ink/80",
  },
  "api-architecture": {
    span: "lg:col-span-5",
    ground: "bg-ink text-white",
    text: "text-white/75",
  },
  "cloud-devops": {
    span: "lg:col-span-7",
    ground: "bg-[#e9ecf3] text-ink",
    text: "text-body",
  },
  integrations: {
    span: "lg:col-span-7",
    ground: "bg-primary-200 text-ink",
    text: "text-ink/80",
  },
  payments: {
    span: "lg:col-span-5",
    ground: "bg-secondary-800 text-white",
    text: "text-white/85",
  },
};

const ServicesSection: React.FC = () => {
  const { openModal } = useConsultationModal();

  return (
    <section
      id="services"
      className="py-16 bg-white lg:w-[90rem] mx-auto"
      aria-labelledby="services-heading"
    >
      <div className="">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
          <h2 id="services-heading" className="title lg:col-span-6">
            Engineering for operations that cannot rely on guesswork
          </h2>
          <p className="lead lg:col-span-6">
            We connect payments, customers, teams and data into software shaped
            around measurable work: faster collections, cleaner reconciliation
            and approvals you can trace.
          </p>
        </div>

        <div className="mt-10 grid gap-4 lg:mt-14 lg:grid-cols-12 lg:gap-5">
          {SERVICES_CATALOG.map((service) => {
            const tile = TILES[service.slug];
            return (
              <article
                key={service.slug}
                id={service.slug}
                className={clsx(
                  "group relative flex scroll-mt-24 flex-col overflow-hidden rounded-[1.75rem] rounded-br-[21px]",
                  tile.span,
                  tile.ground,
                )}
              >
                <ServiceVisual slug={service.slug} />
                <div className="relative flex-1 px-6 pb-20 pt-6 sm:px-8 sm:pt-7">
                  <h3 className="font-sora text-[1.375rem] font-semibold leading-tight tracking-tight sm:text-2xl">
                    {service.title}
                  </h3>
                  <p className={clsx("mt-3 max-w-[38rem] leading-relaxed", tile.text)}>
                    {service.description}
                  </p>
                  <ul className="sr-only">
                    {service.deliverables.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
                <div className="corner-cut">
                  <button
                    type="button"
                    onClick={() => openModal(service.title)}
                    className="btn btn-primary"
                  >
                    Discuss this
                    <span className="sr-only">: {service.title}</span>
                    <TbArrowUpRight aria-hidden />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
