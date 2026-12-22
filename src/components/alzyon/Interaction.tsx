"use client";

import { useEffect, useRef, useState } from "react";
import { reducedMotion } from "@/lib/gsap";
import type { StoryImage } from "@/data/collegeErpStory";

// Plays one real task on the actual screens, the way a screen recording would: the pointer clicks
// the input, the question is typed in, the send button turns on, the agent's steps light up one by
// one, and the answer fills in. Every change happens in the interface itself (focus, typed text,
// enabled button, active step, hover row). Nothing glows or gets outlined. A caption says what the
// trader is doing and what the screen does in reply. Coordinates are in the screens' 1440-wide pixels.

export type Box = [number, number, number, number]; // x0, y0, x1, y1
type Cam = { cam?: Box | null };
export type Act = Cam &
  (
    | { k: "show"; image: StoryImage; wipe?: Box; note?: string; hold?: number }
    | { k: "move"; at: [number, number]; note?: string; hold?: number }
    | {
        k: "click";
        at: [number, number];
        note?: string;
        hold?: number;
        focus?: Box;
      }
    | {
        k: "type";
        box: Box;
        text: string;
        note?: string;
        hold?: number;
        enable?: Box;
      }
    | {
        k: "steps";
        items: { box: Box; text: string }[];
        note?: string;
        each?: number;
      }
    | {
        k: "hover";
        box: Box;
        at: [number, number];
        note?: string;
        hold?: number;
      }
  );

const VW = 1440;
const VH = 900;
const GLIDE =
  "left 850ms cubic-bezier(0.65,0,0.35,1), top 850ms cubic-bezier(0.65,0,0.35,1)";
const pct = (b: Box) => ({
  left: `${(b[0] / VW) * 100}%`,
  top: `${(b[1] / VH) * 100}%`,
  width: `${((b[2] - b[0]) / VW) * 100}%`,
  height: `${((b[3] - b[1]) / VH) * 100}%`,
});

type State = {
  image: StoryImage;
  prev: StoryImage | null;
  wipe: Box | null;
  wipeOpen: boolean;
  cur: [number, number];
  press: boolean;
  focus: Box | null;
  typeBox: Box | null;
  typed: string;
  enable: Box | null;
  steps: { box: Box; text: string }[];
  active: number;
  hover: Box | null;
  note: string;
  noteKey: number;
  cam: Box | null;
};

export default function Interaction({
  script,
  label,
}: {
  script: Act[];
  label: string;
}) {
  const first = script.find((a) => a.k === "show") as Extract<
    Act,
    { k: "show" }
  >;
  const init: State = {
    image: first.image,
    prev: null,
    wipe: null,
    wipeOpen: false,
    cur: [1180, 620],
    press: false,
    focus: null,
    typeBox: null,
    typed: "",
    enable: null,
    steps: [],
    active: -1,
    hover: null,
    note: "",
    noteKey: 0,
    cam: null,
  };
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);
  const [on, setOn] = useState(false);
  const [still, setStill] = useState(false);
  const [s, setS] = useState<State>(init);

  useEffect(() => {
    const node = box.current;
    if (!node) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / VW));
    ro.observe(node);
    if (reducedMotion()) {
      setStill(true);
      return () => ro.disconnect();
    }
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), {
      threshold: 0.35,
    });
    io.observe(node);
    return () => {
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!on || still) return;
    let dead = false;
    let k = 0;
    const wait = (ms: number) =>
      new Promise<void>((res, rej) =>
        setTimeout(() => (dead ? rej(new Error("stop")) : res()), ms),
      );
    const up = (p: Partial<State>) => setS((o) => ({ ...o, ...p }));
    const say = (note?: string) =>
      note && setS((o) => ({ ...o, note, noteKey: ++k }));
    const run = async () => {
      for (;;) {
        setS({ ...init, noteKey: ++k });
        await wait(500);
        for (const a of script) {
          say(a.note);
          if (a.cam !== undefined) {
            up({ cam: a.cam });
            await wait(700);
          }
          if (a.k === "show") {
            setS((o) => ({
              ...o,
              prev: o.image,
              image: a.image,
              wipe: a.wipe ?? null,
              wipeOpen: false,
              focus: null,
              typeBox: null,
              typed: "",
              enable: null,
              steps: [],
              active: -1,
              hover: null,
            }));
            await wait(60);
            up({ wipeOpen: true });
            await wait(a.wipe ? 1300 : 600);
            up({ prev: null });
            await wait(a.hold ?? 1400);
          } else if (a.k === "move") {
            up({ cur: a.at, hover: null });
            await wait(900 + (a.hold ?? 900));
          } else if (a.k === "click") {
            up({ cur: a.at, hover: null });
            await wait(900);
            up({ press: true });
            await wait(180);
            up({ press: false, ...(a.focus ? { focus: a.focus } : {}) });
            await wait(a.hold ?? 900);
          } else if (a.k === "type") {
            up({ typeBox: a.box, typed: "" });
            for (let i = 1; i <= a.text.length; i++) {
              up({ typed: a.text.slice(0, i) });
              await wait(a.text[i - 1] === " " ? 70 : 38);
            }
            if (a.enable) up({ enable: a.enable });
            await wait(a.hold ?? 1100);
          } else if (a.k === "steps") {
            up({ steps: a.items, active: -1 });
            for (let i = 0; i < a.items.length; i++) {
              up({ active: i });
              await wait(a.each ?? 1100);
            }
            up({ active: a.items.length });
            await wait(500);
          } else if (a.k === "hover") {
            up({ cur: a.at, hover: null });
            await wait(850);
            up({ hover: a.box });
            await wait(a.hold ?? 2200);
            up({ hover: null });
          }
        }
        await wait(1200);
      }
    };
    run().catch(() => {});
    return () => {
      dead = true;
    };
  }, [on, still, script]); // eslint-disable-line react-hooks/exhaustive-deps

  const frame =
    "relative aspect-[1440/900] w-full overflow-hidden rounded-[clamp(8px,1vw,14px)] bg-[#020617] shadow-[0_24px_70px_rgba(4,10,30,0.35)]";
  const imgCls = "absolute top-0 left-0 block h-auto w-full";

  if (still) {
    const last = [...script].reverse().find((a) => a.k === "show") as Extract<
      Act,
      { k: "show" }
    >;
    return (
      <div ref={box} className={frame}>
        <img
          className={imgCls}
          src={last.image.src}
          alt={last.image.alt}
          width={last.image.width}
          height={last.image.height}
          loading="lazy"
          decoding="async"
        />
      </div>
    );
  }

  // The new screen comes in either as a short crossfade, or (with a wipe box) filling in from the top
  // of that area down, the way content renders in.
  const w = s.wipe;
  const clip = w
    ? s.wipeOpen
      ? `inset(${(w[1] / VH) * 100}% ${100 - (w[2] / VW) * 100}% ${100 - (w[3] / VH) * 100}% ${(w[0] / VW) * 100}%)`
      : `inset(${(w[1] / VH) * 100}% ${100 - (w[2] / VW) * 100}% ${100 - (w[1] / VH) * 100}% ${(w[0] / VW) * 100}%)`
    : undefined;
  // Camera: eases in on the part of the screen being used, so typed text and small labels can be read.
  let camStyle = "translate(0%,0%) scale(1)";
  if (s.cam) {
    const [x0, y0, x1, y1] = s.cam;
    const z = Math.min(VW / (x1 - x0), VH / (y1 - y0), 1.9);
    const cx = (x0 + x1) / 2;
    const cy = (y0 + y1) / 2;
    const tx = Math.min(
      0,
      Math.max(-(z - 1) * 100, -((cx * z - VW / 2) / VW) * 100),
    );
    const ty = Math.min(
      0,
      Math.max(-(z - 1) * 100, -((cy * z - VH / 2) / VH) * 100),
    );
    camStyle = `translate(${tx}%,${ty}%) scale(${z})`;
  }
  const font = (px: number) => `${Math.max(6, px * scale)}px`;
  const preload = script
    .filter((a) => a.k === "show")
    .map((a) => (a as Extract<Act, { k: "show" }>).image);

  return (
    <div>
      <div ref={box} className={frame} role="img" aria-label={label}>
        <div
          className="absolute inset-0 origin-top-left"
          style={{
            transform: camStyle,
            transition: "transform 900ms cubic-bezier(0.65,0,0.35,1)",
          }}
        >
          {/* Keep every screen loaded so swaps are instant. */}
          {preload.map((im) => (
            <link key={im.src} rel="preload" as="image" href={im.src} />
          ))}
          {s.prev && (
            <img
              className={imgCls}
              src={s.prev.src}
              alt=""
              width={s.prev.width}
              height={s.prev.height}
            />
          )}
          <img
            key={s.image.src}
            className={imgCls}
            src={s.image.src}
            alt=""
            width={s.image.width}
            height={s.image.height}
            style={
              w
                ? {
                    clipPath: s.prev ? clip : undefined,
                    transition: "clip-path 1200ms cubic-bezier(0.33,1,0.68,1)",
                  }
                : {
                    opacity: s.prev && !s.wipeOpen ? 0 : 1,
                    transition: "opacity 500ms ease",
                  }
            }
          />
          {/* With a wipe, the rest of the new screen (outside the wipe area) shows at once. */}
          {w && s.prev && (
            <img
              className={imgCls}
              src={s.image.src}
              alt=""
              width={s.image.width}
              height={s.image.height}
              style={{
                clipPath: `polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, ${(w[0] / VW) * 100}% ${(w[1] / VH) * 100}%, ${(w[2] / VW) * 100}% ${(w[1] / VH) * 100}%, ${(w[2] / VW) * 100}% ${(w[3] / VH) * 100}%, ${(w[0] / VW) * 100}% ${(w[3] / VH) * 100}%, ${(w[0] / VW) * 100}% ${(w[1] / VH) * 100}%)`,
              }}
            />
          )}

          {/* Input in focus: the field's own border turns blue, as it does in the product. */}
          {s.focus && (
            <span
              aria-hidden="true"
              className="absolute border border-[#4F7BFF]"
              style={{ ...pct(s.focus), borderRadius: `${10 * scale}px` }}
            />
          )}

          {/* Typed text replaces the placeholder, with a blinking caret. */}
          {s.typeBox && (
            <span
              aria-hidden="true"
              className="absolute flex items-center overflow-hidden bg-[rgb(4,8,52)] whitespace-nowrap text-white"
              style={{
                ...pct(s.typeBox),
                fontSize: font(13.5),
                paddingLeft: `${14 * scale}px`,
              }}
            >
              {s.typed}
              <span
                className="ml-[1px] inline-block w-[1.5px] self-stretch bg-white/90"
                style={{
                  margin: `${12 * scale}px 0 ${12 * scale}px 1px`,
                  animation: "alz-caret 1s steps(1) infinite",
                }}
              />
            </span>
          )}

          {/* Send button turns on once there is text. */}
          {s.enable && (
            <span
              aria-hidden="true"
              className="absolute flex items-center justify-center bg-[#2453D4]"
              style={{ ...pct(s.enable), borderRadius: `${7 * scale}px` }}
            >
              <svg
                viewBox="0 0 24 24"
                className="h-[55%] w-[55%]"
                fill="none"
                stroke="#fff"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" />
              </svg>
            </span>
          )}

          {/* Agent steps: the current step turns blue, finished steps turn white. */}
          {s.steps.map((st, i) =>
            i <= s.active ? (
              <span
                key={st.text}
                aria-hidden="true"
                className="absolute flex items-center bg-[rgb(1,5,49)] font-medium whitespace-nowrap"
                style={{
                  ...pct(st.box),
                  fontSize: font(14),
                  color: i === s.active ? "#6E9BFF" : "#E8EDFF",
                  transition: "color 300ms",
                }}
              >
                {st.text}
              </span>
            ) : null,
          )}

          {/* Hover: the row under the pointer gets the product's light hover fill. */}
          {s.hover && (
            <span
              aria-hidden="true"
              className="absolute bg-white/[0.07]"
              style={{
                ...pct(s.hover),
                borderRadius: `${10 * scale}px`,
                animation: "alz-fade 200ms ease both",
              }}
            />
          )}

          {/* Pointer */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute z-10 block w-[1.7%] min-w-[10px]"
            style={{
              left: `${(s.cur[0] / VW) * 100}%`,
              top: `${(s.cur[1] / VH) * 100}%`,
              transition: GLIDE,
            }}
          >
            <svg
              viewBox="0 0 24 24"
              className="relative block w-full origin-top-left drop-shadow-[0_2px_5px_rgba(0,0,0,0.55)]"
              style={{
                transform: `scale(${s.press ? 0.82 : 1})`,
                transition: "transform 120ms ease",
              }}
            >
              <path
                d="M4 2.5v17.2l4.6-4.3 3 6.6 2.9-1.3-3-6.5 6.3-.3z"
                fill="#fff"
                stroke="#0B1020"
                strokeWidth="1.3"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>
      </div>

      {/* Caption below the screen: what the trader does, and what the screen does in reply. */}
      <p
        key={s.noteKey}
        aria-live="off"
        className="m-0 mt-4 min-h-[3em] text-[clamp(14px,1.05vw,16px)] leading-[1.5] font-medium text-white"
        style={{ animation: "alz-fade 450ms ease both" }}
      >
        {s.note}
      </p>
      <style>{`@keyframes alz-caret{50%{opacity:0}}@keyframes alz-fade{from{opacity:0}to{opacity:1}}`}</style>
    </div>
  );
}
