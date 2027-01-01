/** Shared by the Industries section, the navbar menu and the footer */
export const INDUSTRIES = [
  {
    id: "insurance",
    name: "Insurance",
    audience: "Agencies and brokerages",
    image: "/insurance.webp",
    imageAlt: "An adviser holding a paper umbrella over a family, home and car",
    headline: "Policies, premiums and claims in one place",
    problem:
      "Renewals slip and claims stall when policy records, insurer emails and premium payments live in different places. We bring them into one system your team and your clients can both follow.",
    builds: [
      "Policy administration and renewals",
      "Claims intake and tracking",
      "Premium collection and statements",
      "Underwriting and risk data workflows",
    ],
    connects: ["Insurer systems", "M-Pesa", "SMS and email"],
  },
  {
    id: "property",
    name: "Property",
    audience: "Landlords, agents and managers",
    image: "/property.webp",
    imageAlt: "A property management dashboard beside a model apartment block",
    headline: "Rent collected, matched and reported without the chasing",
    problem:
      "Matching rent payments to units by hand does not scale past a few buildings. We automate collection and give tenants, caretakers and owners their own view of the same records.",
    builds: [
      "Tenant and landlord portals",
      "Automated rent collection",
      "Maintenance requests and follow-up",
      "Owner statements and arrears reports",
    ],
    connects: ["M-Pesa", "Bank APIs", "Accounting"],
  },
  {
    id: "payments",
    name: "Payments and fintech",
    audience: "SACCOs, lenders and merchants",
    image: "/payment.webp",
    imageAlt: "A phone tapping a card terminal, linked to several payment methods",
    headline: "Money in, money out, and a record of every shilling",
    problem:
      "A payment that lands without a clear reference becomes someone's afternoon. We build collection, disbursement and reconciliation that allocates automatically and flags what does not match.",
    builds: [
      "Collections and disbursements",
      "Automatic allocation and reconciliation",
      "Loan, wallet and subscription logic",
      "Finance dashboards and exports",
    ],
    connects: ["M-Pesa Daraja", "Paystack", "Stripe", "Bank APIs"],
  },
  {
    id: "enterprise",
    name: "Enterprise systems",
    audience: "Multi-branch and B2B operations",
    image: "/enterprise.webp",
    imageAlt: "A professional working on an operations dashboard",
    headline: "One platform for teams, branches and customers",
    problem:
      "Growth usually leaves a business with more tools and less visibility. We build multi-tenant platforms with clear roles, approvals and reporting, on infrastructure that can expand with you.",
    builds: [
      "Multi-tenant B2B platforms",
      "Role-based access and approvals",
      "Usage-based billing",
      "Analytics and executive reporting",
    ],
    connects: ["ERP", "CRM", "Cloud infrastructure"],
  },
] as const;

export type IndustryId = (typeof INDUSTRIES)[number]["id"];
