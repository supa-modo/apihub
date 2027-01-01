import React, { useEffect, useState } from "react";
import clsx from "clsx";

const OPENS = 9;
const CLOSES = 18;

type Sky = "day" | "dusk" | "night";

/** Nairobi is UTC+3 all year, so the shifted UTC fields are local time */
function readNairobi(now: number) {
  const d = new Date(now + 3 * 60 * 60 * 1000);
  const day = d.getUTCDay();
  const hour = d.getUTCHours();
  const workday = day >= 1 && day <= 5;
  const open = workday && hour >= OPENS && hour < CLOSES;

  let status = `Open now, until ${CLOSES}:00`;
  if (!open) {
    if (workday && hour < OPENS) status = `Opens today at ${OPENS}:00`;
    else if (day >= 1 && day <= 4) status = `Opens tomorrow at ${OPENS}:00`;
    else status = `Opens Monday at ${OPENS}:00`;
  }

  const sky: Sky =
    hour >= 7 && hour < 17
      ? "day"
      : hour === 6 || hour === 17 || hour === 18
        ? "dusk"
        : "night";

  const time = `${String(hour).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}`;
  return { time, open, status, sky };
}

const SKY = {
  day: {
    ground: "from-[#6db8ff] to-[#e2f1ff] text-ink",
    orb: "#fff3c4",
    far: "#a9d0f7",
    mid: "#5b93e6",
    near: "#1c4fb0",
    shade: "#163f8f",
    front: "#0f2a5e",
    glass: "#8fbcf5",
  },
  dusk: {
    ground: "from-[#2c4da8] via-[#9a7fc0] to-[#ffb98a] text-white",
    orb: "#ffe0a8",
    far: "#b98fb8",
    mid: "#6a63a8",
    near: "#323c80",
    shade: "#283069",
    front: "#161c47",
    glass: "#ffd596",
  },
  night: {
    ground: "from-[#101d4d] to-[#2c4a9c] text-white",
    orb: "#eef3ff",
    far: "#2a4690",
    mid: "#1f3678",
    near: "#16285f",
    shade: "#11204f",
    front: "#0a1638",
    glass: "#ffd97a",
  },
} as const;

/** Acacia: flat canopies on a leaning trunk */
const Acacia: React.FC<{ x: number; s: number; fill: string }> = ({
  x,
  s,
  fill,
}) => (
  <g transform={`translate(${x} 300) scale(${s})`} fill={fill}>
    <path d="M-3 0C-2-22-8-34-18-46l4-2c8 8 12 14 14 22 2-12 8-20 18-28l3 3C10-40 5-24 5 0Z" />
    <path d="M-52-46c4-12 22-18 40-17 14-9 44-8 56 3 8 1 12 6 12 12-30 5-78 6-108 2Z" />
  </g>
);

const Skyline: React.FC<{ sky: Sky }> = ({ sky }) => {
  const c = SKY[sky];
  const windows = (x: number, y: number, cols: number, rows: number, gap = 12) =>
    Array.from({ length: cols * rows }, (_, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      // A fixed pattern of dark rooms, so it looks lived in
      if ((col * 5 + row * 3) % 7 === 0) return null;
      return (
        <rect
          key={i}
          x={x + col * gap}
          y={y + row * 14}
          width={gap - 6}
          height={6}
        />
      );
    });

  return (
    <svg
      viewBox="0 0 600 300"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden
      className="absolute inset-x-0 bottom-0 h-[72%] w-full"
    >
      <circle cx="410" cy="48" r="30" fill={c.orb} />
      {sky === "night" && <circle cx="398" cy="41" r="26" fill="#1a2d70" />}

      {/* Ngong Hills */}
      <path
        d="M0 236c50-30 84-34 120-14 30-30 78-36 112-6 36-26 82-28 116-2 44-30 90-26 124 0 40-20 84-18 128 2v84H0Z"
        fill={c.far}
      />

      {/* Distant blocks */}
      <g fill={c.mid}>
        <path d="M30 190h44v110H30ZM84 166h38v134H84ZM372 176h46v124h-46ZM532 184h48v116h-48Z" />
        <path d="M428 120h32l10 14v166h-42Z" />
      </g>

      {/* Times Tower */}
      <path d="M150 92h46v208h-46Z" fill={c.near} />
      <path d="M180 92h16v208h-16Z" fill={c.shade} />
      <path d="M158 74h30v18h-30ZM171 44h4v30h-4Z" fill={c.near} />

      {/* KICC: ribbed drum, flared crown and the cone beside it */}
      <path d="M262 104h70v196h-70Z" fill={c.near} />
      <path d="M308 104h24v196h-24Z" fill={c.shade} />
      <path d="M250 92h94l-12 14h-70Z" fill={c.shade} />
      <path d="M246 78h102v14H246Z" fill={c.near} />
      <path d="M268 64h58l8 14h-74ZM294 34h5v30h-5Z" fill={c.near} />
      <path d="M352 300l10-34 22-46 22 46 10 34Z" fill={c.shade} />

      {/* Stepped office tower */}
      <path d="M474 138h26v-22h28v184h-54Z" fill={c.near} />
      <path d="M512 116h16v184h-16Z" fill={c.shade} />

      <g fill={c.glass}>
        {windows(156, 104, 2, 12)}
        {windows(270, 118, 3, 11)}
        {windows(480, 150, 3, 9, 11)}
        {windows(90, 178, 2, 7)}
      </g>

      {/* Uhuru Park in front */}
      <path d="M0 282c90-16 190-14 300-4s210 8 300-6v28H0Z" fill={c.front} />
      <Acacia x={14} s={1.1} fill={c.front} />
      <Acacia x={226} s={0.7} fill={c.front} />
      <Acacia x={438} s={0.95} fill={c.front} />
    </svg>
  );
};

/** Live office card: local time, open or closed, and a sky to match */
const NairobiCard: React.FC = () => {
  // Left empty when prerendering, so the build time is never published
  const [now, setNow] = useState(() =>
    typeof window === "undefined" ? null : Date.now(),
  );

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 15000);
    return () => window.clearInterval(id);
  }, []);

  const local = now === null ? null : readNairobi(now);
  const sky = local?.sky ?? "day";

  return (
    <div
      className={clsx(
        "relative h-full min-h-[400px] overflow-hidden rounded-[1.75rem] rounded-br-[21px] bg-linear-to-b",
        SKY[sky].ground,
      )}
    >
      <Skyline sky={sky} />
      <div className="relative p-6 sm:p-8">
        <p className="font-semibold">Nairobi, right now</p>
        <p className="mt-1 min-h-[1em] font-sora text-[clamp(3.25rem,2.4rem+3vw,4.75rem)] font-semibold leading-none tracking-[-0.045em] tabular-nums">
          {local?.time}
        </p>
        {local && (
          <p className="mt-4 inline-flex items-center gap-2.5 rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-ink">
            <span
              aria-hidden
              className={clsx(
                "h-2.5 w-2.5 rounded-full",
                local.open ? "bg-secondary-500" : "bg-amber-400",
              )}
            />
            {local.status}
          </p>
        )}
      </div>
    </div>
  );
};

export default NairobiCard;
