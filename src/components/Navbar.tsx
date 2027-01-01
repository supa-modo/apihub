import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  TbArrowRight,
  TbChevronDown,
  TbMail,
  TbMenu2,
  TbPhone,
  TbX,
} from "react-icons/tb";
import { useConsultationModal } from "@/context/ConsultationModalContext";
import { CONTACT } from "@/data/contact";
import { INDUSTRIES, type IndustryId } from "@/data/industries";
import { SERVICE_ICONS } from "@/data/serviceIcons";
import { SERVICES_CATALOG } from "@/data/services";

type MenuId = "services" | "solutions";

/** `id` doubles as the id of the section each item points to */
const NAV_ITEMS: { id: string; label: string; menu?: MenuId }[] = [
  { id: "services", label: "Services", menu: "services" },
  { id: "consulting", label: "Consulting" },
  { id: "solutions", label: "Industries", menu: "solutions" },
  { id: "about", label: "Why APIHub" },
  { id: "process", label: "How we work" },
];

type NavbarProps = { onSelectIndustry: (id: IndustryId) => void };

const Navbar: React.FC<NavbarProps> = ({ onSelectIndustry }) => {
  const { openModal } = useConsultationModal();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [menu, setMenu] = useState<MenuId | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [marker, setMarker] = useState<{ x: number; w: number } | null>(null);

  const headerRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<Record<string, HTMLElement | null>>({});
  const closeTimer = useRef<number>();
  const openedByHover = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track which section is in the reading zone
  useEffect(() => {
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        }
        setActiveId(NAV_ITEMS.find((n) => visible.has(n.id))?.id ?? null);
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    for (const { id } of NAV_ITEMS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  // Slide the connector line to the hovered, open or current item
  const targetId = hoverId ?? menu ?? activeId;
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const el = targetId ? itemRefs.current[targetId] : null;
      setMarker(el ? { x: el.offsetLeft, w: el.offsetWidth } : null);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    return () => ro.disconnect();
  }, [targetId]);

  const closeAll = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    setMenu(null);
    setHoverId(null);
    setMobileOpen(false);
  }, []);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  useEffect(() => {
    if (!menu && !mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (menu) itemRefs.current[menu]?.focus();
      closeAll();
    };
    const onDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) closeAll();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [menu, mobileOpen, closeAll]);

  // The mobile sheet covers the page: lock scrolling, and drop it at desktop width
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const mq = window.matchMedia("(min-width: 64rem)");
    const onChange = () => mq.matches && setMobileOpen(false);
    mq.addEventListener("change", onChange);
    return () => {
      document.body.style.overflow = prev;
      mq.removeEventListener("change", onChange);
    };
  }, [mobileOpen]);

  const enterItem = (e: React.PointerEvent, id: string, itemMenu?: MenuId) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(closeTimer.current);
    setHoverId(id);
    if ((itemMenu ?? null) !== menu) {
      openedByHover.current = true;
      setMenu(itemMenu ?? null);
    }
  };

  const leaveHeader = () => {
    setHoverId(null);
    closeTimer.current = window.setTimeout(() => setMenu(null), 180);
  };

  const clickMenu = (id: MenuId) => {
    // A click straight after hover-opening should keep the menu, not shut it
    if (menu === id && openedByHover.current) {
      openedByHover.current = false;
      return;
    }
    openedByHover.current = false;
    setMenu(menu === id ? null : id);
  };

  const book = () => {
    closeAll();
    openModal();
  };

  const pickIndustry = (id: IndustryId) => {
    onSelectIndustry(id);
    closeAll();
  };

  return (
    <header
      ref={headerRef}
      onPointerLeave={leaveHeader}
      onPointerEnter={() => window.clearTimeout(closeTimer.current)}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          closeAll();
      }}
      className={`fixed inset-x-0 top-0 z-50 transition-transform duration-300 ease-out ${
        scrolled ? "lg:-translate-y-9" : ""
      }`}
    >
      {/* Contact strip: slides away on scroll */}
      <div
        className={`hidden h-9 bg-ink text-[0.8125rem] text-white/75 transition-[visibility] duration-300 lg:block ${
          scrolled ? "invisible" : ""
        }`}
      >
        <div className="shell flex h-full items-center justify-between">
          <p>Software engineering and consulting, based in Nairobi</p>
          <div className="flex items-center gap-7">
            <span>{CONTACT.hours}</span>
            <a
              href={`mailto:${CONTACT.email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <TbMail className="h-4 w-4" aria-hidden />
              {CONTACT.email}
            </a>
            <a
              href={CONTACT.phoneHref}
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <TbPhone className="h-4 w-4" aria-hidden />
              {CONTACT.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={`relative bg-white transition-shadow duration-300 ${
          scrolled || menu || mobileOpen
            ? "shadow-[0_10px_30px_-18px_rgb(10_20_48/0.45)]"
            : ""
        }`}
      >
        <nav
          aria-label="Main"
          className="relative z-10 flex h-16 items-stretch justify-between pl-[max(clamp(20px,4vw,48px),calc((100vw-1344px)/2+48px))] lg:h-[76px]"
        >
          <a
            href="#top"
            onClick={closeAll}
            className="flex shrink-0 items-center"
          >
            <img
              src="/logo2.webp"
              alt="APIHub Solutions, back to top"
              width={858}
              height={291}
              className="-ml-1.5 h-11 w-auto lg:h-[52px]"
            />
          </a>

          <ul
            ref={listRef}
            className="relative hidden items-stretch lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const lit = targetId === item.id;
              const cls = `flex h-full items-center gap-1.5 whitespace-nowrap px-2.5 text-[0.9375rem] font-medium transition-colors duration-200 xl:px-5 ${
                lit ? "text-primary-700" : "text-ink"
              }`;
              const itemMenu = item.menu;
              return (
                <li
                  key={item.id}
                  onPointerEnter={(e) => enterItem(e, item.id, itemMenu)}
                >
                  {itemMenu ? (
                    <button
                      type="button"
                      ref={(el) => {
                        itemRefs.current[item.id] = el;
                      }}
                      aria-expanded={menu === itemMenu}
                      aria-controls={`menu-${itemMenu}`}
                      onClick={() => clickMenu(itemMenu)}
                      className={cls}
                    >
                      {item.label}
                      <TbChevronDown
                        aria-hidden
                        className={`h-4 w-4 transition-transform duration-300 ${
                          menu === itemMenu ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  ) : (
                    <a
                      href={`#${item.id}`}
                      ref={(el) => {
                        itemRefs.current[item.id] = el;
                      }}
                      aria-current={activeId === item.id ? "location" : undefined}
                      onClick={closeAll}
                      className={cls}
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              );
            })}

            {/* Connector from the logo: a line that ends in a node */}
            <li
              aria-hidden
              role="presentation"
              className={`pointer-events-none absolute bottom-0 left-0 h-[3px] bg-primary-600 transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                marker ? "opacity-100" : "opacity-0"
              }`}
              style={{
                width: marker?.w ?? 0,
                transform: `translateX(${marker?.x ?? 0}px)`,
              }}
            >
              <span className="absolute -right-1 -top-1 h-[11px] w-[11px] rounded-full bg-secondary-500 ring-[3px] ring-white" />
            </li>
          </ul>

          <button
            type="button"
            onClick={book}
            className="slant-left group hidden items-center gap-3 whitespace-nowrap bg-primary-600 pl-11 pr-[max(clamp(20px,3vw,40px),calc((100vw-1344px)/2+48px))] text-[0.9375rem] font-semibold text-white transition-colors duration-200 hover:bg-ink focus-visible:bg-ink lg:flex"
          >
            Book a consultation
            <TbArrowRight
              aria-hidden
              className="hidden h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-1 xl:block"
            />
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((v) => !v)}
            className="slant-left flex w-[84px] items-center justify-center bg-ink pl-3 text-white lg:hidden"
          >
            {mobileOpen ? (
              <TbX className="h-6 w-6" aria-hidden />
            ) : (
              <TbMenu2 className="h-6 w-6" aria-hidden />
            )}
          </button>
        </nav>

        {/* Desktop menus */}
        {menu && (
          <div
            id={`menu-${menu}`}
            className="absolute inset-x-0 top-full hidden border-t border-line bg-white shadow-[0_30px_50px_-30px_rgb(10_20_48/0.5)] lg:block"
          >
            <div key={menu} className="shell menu-in py-9">
              {menu === "services" ? (
                <div className="grid grid-cols-[1fr_300px] gap-12">
                  <ul className="grid grid-cols-2 gap-x-6 gap-y-1">
                    {SERVICES_CATALOG.map((s) => {
                      const Icon = SERVICE_ICONS[s.title];
                      return (
                        <li key={s.slug}>
                          <a
                            href={`#${s.slug}`}
                            onClick={closeAll}
                            className="group flex gap-4 rounded-md p-3.5 transition-colors hover:bg-primary-50"
                          >
                            <Icon
                              aria-hidden
                              className="mt-0.5 h-6 w-6 shrink-0 text-primary-600"
                              strokeWidth={1.6}
                            />
                            <span>
                              <span className="block font-semibold text-ink group-hover:text-primary-700">
                                {s.title}
                              </span>
                              <span className="mt-0.5 block text-sm text-body">
                                {s.deliverables[0]}
                              </span>
                            </span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                  <div className="slant-corner flex flex-col bg-ink p-7 pr-12 text-white">
                    <p className="font-sora text-lg font-semibold leading-snug tracking-tight">
                      Not sure which one you need?
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-white/75">
                      Start with advice. We look at what you have and tell you
                      what is worth building.
                    </p>
                    <a
                      href="#consulting"
                      onClick={closeAll}
                      className="group mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold"
                    >
                      See consulting
                      <TbArrowRight
                        aria-hidden
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      />
                    </a>
                  </div>
                </div>
              ) : (
                <ul className="grid grid-cols-4 gap-6">
                  {INDUSTRIES.map((ind) => (
                    <li key={ind.id}>
                      <a
                        href="#solutions"
                        onClick={() => pickIndustry(ind.id)}
                        className="group block"
                      >
                        <span className="block aspect-16/10 overflow-hidden rounded-md bg-ink">
                          <img
                            src={ind.image}
                            alt=""
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </span>
                        <span className="mt-3.5 block font-semibold text-ink group-hover:text-primary-700">
                          {ind.name}
                        </span>
                        <span className="block text-sm text-body">
                          {ind.audience}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Mobile sheet */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="menu-in flex h-[calc(100dvh-4rem)] flex-col overflow-y-auto border-t border-line bg-white px-5 pb-8 lg:hidden"
        >
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.id} className="border-b border-line">
                {item.menu ? (
                  <details className="group">
                    <summary className="flex min-h-[60px] list-none items-center justify-between font-sora text-xl font-semibold tracking-tight [&::-webkit-details-marker]:hidden">
                      {item.label}
                      <TbChevronDown
                        aria-hidden
                        className="h-5 w-5 text-primary-600 transition-transform group-open:rotate-180"
                      />
                    </summary>
                    <ul className="pb-4">
                      {item.menu === "services"
                        ? SERVICES_CATALOG.map((s) => (
                            <li key={s.slug}>
                              <a
                                href={`#${s.slug}`}
                                onClick={closeAll}
                                className="flex min-h-11 items-center text-body"
                              >
                                {s.title}
                              </a>
                            </li>
                          ))
                        : INDUSTRIES.map((ind) => (
                            <li key={ind.id}>
                              <a
                                href="#solutions"
                                onClick={() => pickIndustry(ind.id)}
                                className="flex min-h-11 items-center text-body"
                              >
                                {ind.name}
                              </a>
                            </li>
                          ))}
                    </ul>
                  </details>
                ) : (
                  <a
                    href={`#${item.id}`}
                    onClick={closeAll}
                    className="flex min-h-[60px] items-center font-sora text-xl font-semibold tracking-tight"
                  >
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-8">
            <button type="button" onClick={book} className="btn btn-primary w-full">
              Book a consultation
              <TbArrowRight aria-hidden />
            </button>
            <div className="mt-4 flex flex-wrap justify-between gap-x-6 text-[0.9375rem] font-medium text-body">
              <a href={CONTACT.phoneHref} className="flex min-h-11 items-center">
                {CONTACT.phone}
              </a>
              <a
                href={`mailto:${CONTACT.email}`}
                className="flex min-h-11 items-center"
              >
                {CONTACT.email}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
