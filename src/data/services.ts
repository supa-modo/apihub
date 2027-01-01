/** Shared catalog for Services section, navbar menu and consultation booking dropdown - keep in sync */
export const SERVICES_CATALOG = [
  {
    title: "Web Platforms & Portals",
    slug: "web-platforms",
    description:
      "Customer portals, admin dashboards, SaaS products, and internal business platforms built around your exact workflows, roles, approvals, and reporting needs.",
    deliverables: [
      "Client and staff portals",
      "Workflow dashboards",
      "Role-based access and reporting",
    ],
  },
  {
    title: "Mobile Field Apps",
    slug: "mobile-apps",
    description:
      "Mobile apps for teams, customers, agents, and field operations where speed, offline tolerance, clean UX, and reliable backend syncing matter.",
    deliverables: [
      "Android and iOS apps",
      "Offline-first data capture",
      "Push alerts and account actions",
    ],
  },
  {
    title: "API Architecture",
    slug: "api-architecture",
    description:
      "Secure APIs that expose the right business capabilities to apps, partners, payments, CRMs, ERPs, and reporting tools without fragile shortcuts.",
    deliverables: [
      "REST and GraphQL APIs",
      "OpenAPI documentation",
      "Authentication and rate limits",
    ],
  },
  {
    title: "Cloud, DevOps & Reliability",
    slug: "cloud-devops",
    description:
      "Production cloud setups with CI/CD, observability, backups, uptime practices, and deployment workflows that keep your software dependable after launch.",
    deliverables: [
      "CI/CD and environments",
      "Monitoring and backups",
      "Cloud cost and uptime controls",
    ],
  },
  {
    title: "System Integrations",
    slug: "integrations",
    description:
      "Integrations that connect payments, accounting, CRM, ERP, SMS, email, insurance, banking, and partner systems while preserving clean audit trails.",
    deliverables: [
      "ERP, CRM and payment links",
      "Data sync and reconciliation",
      "Webhook and job processing",
    ],
  },
  {
    title: "Fintech & Payment Automation",
    slug: "payments",
    description:
      "Payment collection, disbursement, reconciliation, wallet, subscription, and finance workflows for businesses that cannot afford unclear money movement.",
    deliverables: [
      "M-Pesa Daraja and bank APIs",
      "Payment allocation logic",
      "Finance dashboards and exports",
    ],
  },
] as const;

export type ServiceTitle = (typeof SERVICES_CATALOG)[number]["title"];

export const CONSULTATION_SERVICE_OPTIONS: readonly string[] =
  SERVICES_CATALOG.map((s) => s.title);

export type ServiceSlug = (typeof SERVICES_CATALOG)[number]["slug"];
