import React from "react";
import { TbPlus } from "react-icons/tb";
import { CONTACT } from "@/data/contact";

const faqs = [
  {
    question: "What type of software does APIHub build?",
    answer:
      "APIHub builds custom web platforms, mobile apps, API integrations, fintech payment systems, insurance workflows, property management systems, SACCO platforms, and internal business automation tools.",
  },
  {
    question: "Do you integrate M-Pesa and bank payment APIs?",
    answer:
      "Yes. We work on M-Pesa Daraja, payment collection, disbursement, reconciliation, allocation logic, finance dashboards, and bank or third-party payment integrations for Kenyan and African businesses.",
  },
  {
    question: "Can you modernize an existing system instead of rebuilding it?",
    answer:
      "Yes. We can audit existing software, stabilize the most important workflows, add APIs, improve reporting, clean up deployment pipelines, and gradually replace weak modules without disrupting daily operations.",
  },
  {
    question: "Which industries do you understand best?",
    answer:
      "Our strongest delivery experience is in fintech, insurance, property operations, SACCO and lending workflows, logistics, business process automation, and data-heavy operational systems.",
  },
];

const FAQSection: React.FC = () => (
  <section id="faq" className="band bg-white" aria-labelledby="faq-heading">
    <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-4">
        <h2 id="faq-heading" className="title">
          Questions we hear before a project starts
        </h2>
        <p className="lead mt-5">
          Something else on your mind? Write to{" "}
          <a
            href={`mailto:${CONTACT.email}`}
            className="font-semibold text-primary-700 underline underline-offset-4"
          >
            {CONTACT.email}
          </a>
          .
        </p>
      </div>

      <div className="border-b border-line lg:col-span-8">
        {faqs.map((faq, i) => (
          <details
            key={faq.question}
            open={i === 0}
            className="faq-item border-t border-line"
          >
            <summary className="flex items-center justify-between gap-6 py-6 font-sora text-lg font-semibold leading-snug tracking-tight transition-colors hover:text-primary-700 lg:text-xl">
              {faq.question}
              <TbPlus
                aria-hidden
                className="faq-sign h-6 w-6 shrink-0 text-primary-600 transition-transform duration-300"
              />
            </summary>
            <p className="max-w-[44rem] pb-7 pr-10 leading-relaxed text-body">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default FAQSection;
