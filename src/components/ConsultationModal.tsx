import React, { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import clsx from "clsx";
import { TbArrowRight, TbCheck, TbX } from "react-icons/tb";
import FloatingLabelInput from "@/components/ui/FloatingLabelInput";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import { CONTACT } from "@/data/contact";
import { CONSULTATION_SERVICE_OPTIONS } from "@/data/services";
import { useConsultationModal } from "@/context/ConsultationModalContext";

const EXIT_ANIMATION_MS = 350;

const SERVICE_OPTIONS = CONSULTATION_SERVICE_OPTIONS.map((s) => ({
  value: s,
  label: s,
}));

type Stop = { label: string; hint: string; value: string };

/** The logo's connector as a live brief: each node lights as its field fills */
const BriefPath: React.FC<{ stops: Stop[]; sent: boolean }> = ({
  stops,
  sent,
}) => (
  <ol className="flex sm:block" aria-hidden>
    {stops.map((stop, i) => {
      const last = i === stops.length - 1;
      const lit = last ? sent : Boolean(stop.value);
      return (
        <li
          key={stop.label}
          className={clsx(
            "relative sm:flex sm:min-h-[68px] sm:gap-4",
            last ? "flex-none" : "flex-1 sm:flex-none",
          )}
        >
          {!last && (
            <span className="absolute left-5 right-0 top-[9px] h-0.5 bg-white/20 sm:bottom-0 sm:left-[9px] sm:right-auto sm:top-5 sm:h-auto sm:w-0.5">
              <span
                className={clsx(
                  "absolute inset-0 origin-left bg-secondary-400 transition-transform duration-500 ease-out sm:origin-top",
                  lit ? "scale-100" : "scale-x-0 sm:scale-x-100 sm:scale-y-0",
                )}
              />
            </span>
          )}
          <span
            className={clsx(
              "relative flex h-5 w-5 flex-none items-center justify-center rounded-full border-2 transition-colors duration-300",
              lit
                ? "border-secondary-400 bg-secondary-400 text-ink"
                : "border-white/40 bg-ink text-transparent",
            )}
          >
            <TbCheck className="h-3.5 w-3.5" strokeWidth={3.5} />
          </span>
          <span className="hidden min-w-0 flex-1 sm:block">
            <span className="block text-[0.8125rem] leading-5 text-white/65">
              {stop.label}
            </span>
            <span
              className={clsx(
                "block truncate text-[0.9375rem] transition-colors duration-300",
                lit ? "font-semibold text-white" : "text-white/80",
              )}
            >
              {stop.value || stop.hint}
            </span>
          </span>
        </li>
      );
    })}
  </ol>
);

const ConsultationModal: React.FC = () => {
  const { isOpen, initialService, closeModal } = useConsultationModal();
  const titleId = useId();
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [service, setService] = useState("");
  const [notes, setNotes] = useState("");
  const [website, setWebsite] = useState(""); // spam trap, never shown
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">(
    "idle",
  );
  const sendId = useRef(0);
  const [shouldRender, setShouldRender] = useState(isOpen);
  const [isAnimatedOpen, setIsAnimatedOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      // Wait one extra paint so the browser commits the closed styles first.
      // This avoids "instant show" and improves enter smoothness.
      let raf2 = 0;
      const raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => {
          setIsAnimatedOpen(true);
        });
      });
      return () => {
        window.cancelAnimationFrame(raf1);
        if (raf2) window.cancelAnimationFrame(raf2);
      };
    }

    if (!shouldRender) {
      setIsAnimatedOpen(false);
      return;
    }

    setIsAnimatedOpen(false);
    const exitTimer = window.setTimeout(() => {
      setShouldRender(false);
    }, EXIT_ANIMATION_MS);

    return () => window.clearTimeout(exitTimer);
  }, [isOpen, shouldRender]);

  useEffect(() => {
    if (!isOpen) return;
    previouslyFocused.current = document.activeElement as HTMLElement;
    const t = window.setTimeout(() => closeBtnRef.current?.focus(), 50);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = prevOverflow;
      previouslyFocused.current?.focus?.();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, closeModal]);

  useEffect(() => {
    if (isOpen) {
      setService(initialService);
    } else {
      sendId.current++; // ignore the result of a request still in flight
      setStatus("idle");
      setWebsite("");
      setName("");
      setContact("");
      setService("");
      setNotes("");
    }
  }, [isOpen, initialService]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!service || status === "sending") return;

    const id = ++sendId.current;
    setStatus("sending");
    let sent = false;
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, contact, service, notes, website }),
        signal: AbortSignal.timeout(15000),
      });
      // Check the body too: a misrouted request can return a page with status 200
      sent = res.ok && (await res.json()).ok === true;
    } catch {
      sent = false;
    }
    if (id === sendId.current) setStatus(sent ? "sent" : "failed");
  };

  const sending = status === "sending";
  const sent = status === "sent";

  const stops: Stop[] = [
    { label: "From", hint: "Your name", value: name.trim() },
    { label: "Reply to", hint: "Email or phone", value: contact.trim() },
    { label: "Help with", hint: "Choose a service", value: service },
    {
      label: "Details",
      hint: "Optional, but useful",
      value: notes.trim().replace(/\s+/g, " "),
    },
    {
      label: "APIHub",
      hint: sending ? "Sending…" : "Replies in one business day",
      value: sent ? "Received, thank you" : "",
    },
  ];

  const node = shouldRender ? (
    <div
      className="fixed inset-0 z-100 flex items-end justify-center p-3 sm:items-center sm:p-4"
      role="presentation"
    >
      <div
        aria-hidden
        className={`consultation-modal-backdrop absolute inset-0 bg-ink/70 backdrop-blur-[3px] ${
          isAnimatedOpen ? "is-open" : ""
        }`}
        onClick={closeModal}
      />

      <div
        role="dialog"
        aria-modal
        aria-labelledby={titleId}
        className={`consultation-modal-panel relative z-10 max-h-full w-full max-w-[880px] overflow-y-auto rounded-2xl bg-white text-ink shadow-2xl [scrollbar-width:thin] ${
          isAnimatedOpen ? "is-open" : ""
        }`}
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={closeModal}
          className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25 sm:bg-mist sm:text-ink sm:hover:bg-line"
          aria-label="Close"
        >
          <TbX className="h-5 w-5" />
        </button>

        <div className="grid p-2 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* Live brief */}
          <div className="relative flex flex-col overflow-hidden rounded-[0.6rem] bg-ink p-5 text-white sm:p-7">
            <svg
              viewBox="0 0 400 400"
              fill="none"
              aria-hidden
              className="pointer-events-none absolute -bottom-20 -right-24 hidden w-80 text-white/[0.05] sm:block"
            >
              <g stroke="currentColor" strokeWidth="30">
                <path d="M104 96 200 42l96 54" />
                <path d="M56 158v118l88 51" />
                <path d="M344 158v118l-88 51" />
              </g>
            </svg>
            <h2
              id={titleId}
              className="relative pr-10 font-sora text-[1.375rem] font-semibold leading-tight tracking-tight sm:pr-0 sm:text-[1.625rem]"
            >
              Let’s connect the dots on your project
            </h2>
            <p className="relative mt-2 text-sm leading-relaxed text-white/75 sm:mb-8">
              The first 30-minute call is free.
            </p>
            <div className="relative mt-5 sm:mt-auto">
              <BriefPath stops={stops} sent={sent} />
            </div>
          </div>

          {/* Form */}
          <div className="flex flex-col justify-center px-3 pb-4 pt-6 sm:px-7 sm:py-7">
            {sent ? (
              <div role="status" className="panel-in py-6 sm:py-10">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary-100 text-secondary-700">
                  <TbCheck className="h-7 w-7" strokeWidth={2.5} aria-hidden />
                </span>
                <p className="mt-5 font-sora text-2xl font-semibold tracking-tight">
                  Your request has been sent
                </p>
                <p className="mt-2 leading-relaxed text-body">
                  Thank you. We’ll reply within one business day. If it’s
                  urgent, call{" "}
                  <a
                    href={CONTACT.phoneHref}
                    className="font-semibold text-primary-700 underline underline-offset-4"
                  >
                    {CONTACT.phone}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={closeModal}
                  className="btn btn-primary mt-7"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <p className="mb-6 pr-10 font-sora text-lg font-semibold tracking-tight">
                  Book a consultation
                </p>
                <div className="space-y-5">
                  <FloatingLabelInput
                    label="Full name"
                    name="name"
                    required
                    maxLength={120}
                    autoComplete="name"
                    placeholder="Jane Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  <FloatingLabelInput
                    label="Email or phone"
                    name="contact"
                    required
                    maxLength={200}
                    autoComplete="email"
                    placeholder="you@company.com or +254…"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                  />
                  <Select
                    label="What do you need help with?"
                    name="service"
                    required
                    placeholder="Choose a service"
                    options={SERVICE_OPTIONS}
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                  />
                  <Textarea
                    label="Anything else we should know?"
                    labelVariant="floating"
                    name="notes"
                    maxLength={4000}
                    placeholder="Goals, timelines, current systems…"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>

                <div hidden>
                  <label htmlFor="consult-website">Leave this empty</label>
                  <input
                    id="consult-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                {status === "failed" && (
                  <p
                    role="alert"
                    className="mt-5 rounded-[0.6rem] bg-red-50 px-4 py-3 text-sm text-red-800"
                  >
                    We couldn’t send your request. Please try again, or email{" "}
                    <a
                      href={`mailto:${CONTACT.email}`}
                      className="font-semibold underline underline-offset-2"
                    >
                      {CONTACT.email}
                    </a>
                    .
                  </p>
                )}

                <div className="mt-6 flex justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="btn btn-outline btn-sm"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={sending}
                    className="btn btn-primary btn-sm disabled:opacity-70"
                  >
                    {sending ? "Sending…" : "Send request"}
                    <TbArrowRight aria-hidden />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  ) : null;

  return typeof document !== "undefined"
    ? createPortal(node, document.body)
    : null;
};

export default ConsultationModal;
