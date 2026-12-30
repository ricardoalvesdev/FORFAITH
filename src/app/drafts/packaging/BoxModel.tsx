"use client";

import { useEffect, useRef, useState } from "react";
import data from "@/lib/packaging.json";

type SizeId = keyof typeof data.boxes;
type Face = { width: number; height: number; left?: number; top?: number };

const OUT = "#1b1b1b";
/** How far a step has gone, given the whole fold from 0 (flat sheet) to 1 (closed box). */
const step = (p: number, from: number, to: number) => Math.min(1, Math.max(0, (p - from) / (to - from)));

/** One panel of board: `inside` is the side facing up on the flat sheet. */
function Panel({ box, origin = "0 0", turn, inside = "#262626", children, back, clip }: { box: Face; origin?: string; turn?: string; inside?: string; children?: React.ReactNode; back?: React.ReactNode; clip?: string }) {
  const face: React.CSSProperties = { position: "absolute", inset: 0, backfaceVisibility: "hidden", clipPath: clip, boxShadow: "inset 0 0 0 0.6px #000" };
  return (
    <div style={{ position: "absolute", ...box, transformStyle: "preserve-3d", transformOrigin: origin, transform: turn }}>
      <div style={{ ...face, background: inside }} />
      <div style={{ ...face, background: OUT, transform: "rotateX(180deg)" }}>{back}</div>
      {children}
    </div>
  );
}

const Word = () => <span className="absolute inset-0 flex items-center justify-center whitespace-nowrap font-bold text-white" style={{ backfaceVisibility: "hidden", fontSize: 13, letterSpacing: "0.3em", paddingLeft: "0.3em" }}>FOR FAITH</span>;

/** The mailer, folded from the same measurements as the printer's drawing. */
export function BoxModel() {
  const [size, setSize] = useState<SizeId>("tshirt");
  const [fold, setFold] = useState(0.85);
  const [spin, setSpin] = useState({ x: 56, z: -28 });
  const [width, setWidth] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const watch = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    watch.observe(el);
    return () => { watch.disconnect(); cancelAnimationFrame(frame.current); };
  }, []);

  const goTo = (target: number) => {
    cancelAnimationFrame(frame.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setFold(target);
    const from = fold;
    let start = 0;
    const ms = 500 + Math.abs(target - from) * 3500;
    const tick = (now: number) => {
      start ||= now;
      const t = Math.min(1, (now - start) / ms);
      setFold(from + (target - from) * (t * t * (3 - 2 * t)));
      if (t < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  };

  const b = data.boxes[size];
  const { L, W, H, gap, flap, roll, tuck, tuckInset, ear, tab, tabAt, T } = b;
  const flaps = 90 * step(fold, 0, 0.18);
  const ends = 90 * step(fold, 0.15, 0.38);
  const sides = 90 * step(fold, 0.35, 0.52);
  const over = 90 * step(fold, 0.5, 0.74);
  const tuckIn = 90 * step(fold, 0.72, 0.84);
  const lid = -14 * step(fold, 0.72, 0.85) * (1 - step(fold, 0.86, 0.9)) + 90 * step(fold, 0.88, 1);
  const packed = step(fold, 0.76, 0.84);
  const k = (Math.min(width * 0.8, 520) / Math.max(...b.sheet)) * (1 + 0.3 * step(fold, 0.2, 0.8));

  const side = (dir: -1 | 1) => {
    const left = dir < 0;
    const origin = left ? "100% 50%" : "0 50%";
    const at = (w: number) => (left ? { left: -w } : { left: "100%" });
    const turn = (a: number) => `rotateY(${left ? a : -a}deg)`;
    return (
      <Panel key={dir} box={{ width: H, height: W, top: 0, ...(at(H) as object) }} origin={origin} turn={turn(sides)}>
        <Panel box={{ width: gap, height: W - 2 * T, top: T, ...(at(gap) as object) }} origin={origin} turn={turn(over)}>
          <Panel box={{ width: roll, height: W - 2 * T, top: 0, ...(at(roll) as object) }} origin={origin} turn={turn(over)} inside="#2c2c2c">
            {tabAt.map((y) => <Panel key={y} box={{ width: T, height: tab, top: y - tab / 2 - T, ...(at(T) as object) }} />)}
          </Panel>
        </Panel>
      </Panel>
    );
  };
  /** Small flaps at both ends of a wall. */
  const wings = (w: number, h: number, clip: [string, string]) => ([-1, 1] as const).map((dir) => (
    <Panel key={dir} box={{ width: w, height: h, top: 0, ...((dir < 0 ? { left: -w } : { left: "100%" }) as object) }} origin={dir < 0 ? "100% 50%" : "0 50%"} turn={`rotateY(${dir < 0 ? flaps : -flaps}deg)`} clip={clip[dir < 0 ? 0 : 1]} />
  ));
  const cut: [string, string] = ["polygon(6px 0,100% 1px,100% calc(100% - 1px),6px 100%,0 calc(100% - 6px),0 6px)", "polygon(0 1px,calc(100% - 6px) 0,100% 6px,100% calc(100% - 6px),calc(100% - 6px) 100%,0 calc(100% - 1px))"];

  const presets: [string, number][] = [["Flat sheet", 0], ["Open box", 0.85], ["Closed", 1]];

  return (
    <div>
      <div
        ref={stage}
        onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
        onPointerMove={(e) => {
          if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
          setSpin((s) => ({ x: Math.min(88, Math.max(0, s.x - e.movementY * 0.4)), z: s.z - e.movementX * 0.4 }));
        }}
        className="relative flex h-[420px] cursor-grab touch-pan-y select-none items-center justify-center overflow-hidden rounded-[4px] bg-[#e9e6e0] active:cursor-grabbing sm:h-[600px]"
        style={{ perspective: 1800 }}
        role="img"
        aria-label={`3D model of the ${b.name}. Use the slider below to fold it.`}
      >
        {width > 0 && (
          <div style={{ position: "relative", width: L, height: W, flexShrink: 0, transformStyle: "preserve-3d", transform: `translateY(${b.W * k * 0.42 * step(fold, 0.1, 0.45) * (1 - step(fold, 0.88, 1))}px) scale3d(${k},${k},${k}) rotateX(${spin.x}deg) rotateZ(${spin.z}deg) translateY(${(1 - step(fold, 0.15, 0.5)) * (sheetShift(b))}px)` }}>
            <Panel box={{ width: L, height: W, left: 0, top: 0 }}>
              {side(-1)}
              {side(1)}
              {/* Front wall */}
              <Panel box={{ width: L, height: H, left: 0, top: W }} origin="50% 0" turn={`rotateX(${ends}deg)`} clip={`path("M0 0H${L}V${H}H${L / 2 + 11}A11 11 0 0 0 ${L / 2 - 11} ${H}H0Z")`}>
                {wings(flap, H, cut)}
              </Panel>
              {/* Back wall, lid and the front that tucks in */}
              <Panel box={{ width: L, height: H, left: 0, top: -H }} origin="50% 100%" turn={`rotateX(${-ends}deg)`}>
                {wings(flap, H, cut)}
                <Panel box={{ width: L, height: W, left: 0, top: -W }} origin="50% 100%" turn={`rotateX(${-lid}deg)`} back={<Word />}>
                  <Word />
                  <Panel box={{ width: L - 2 * tuckInset, height: tuck, left: tuckInset, top: -tuck }} origin="50% 100%" turn={`rotateX(${-tuckIn}deg)`}>
                    {wings(ear, tuck, ["polygon(0 11px,100% 6px,100% 100%,0 calc(100% - 5px))", "polygon(0 6px,100% 11px,100% calc(100% - 5px),0 100%)"])}
                  </Panel>
                </Panel>
              </Panel>
              {/* What is inside: tissue with the verse card on top */}
              {packed > 0 && (
                <div style={{ position: "absolute", left: 4 * T, top: 2 * T, width: L - 8 * T, height: W - 4 * T, opacity: packed, transform: `translateZ(${H * 0.72}px)`, background: "linear-gradient(98deg,#f1ede3 0 46%,#dcd6c9 46.4%,#efeae0 48% 100%)" }}>
                  <div className="absolute flex flex-col items-center justify-center bg-[#fbf7ee] text-center font-serif text-ink shadow-[0_2px_5px_rgb(0_0_0/0.28)]" style={{ width: 105, height: 74, left: "50%", top: "50%", transform: "translate(-50%,-50%) rotate(-5deg)", fontSize: 7, lineHeight: 1.4, padding: 10 }}>
                    <span>{data.verses[0].text}</span>
                    <span style={{ fontSize: 4.2, marginTop: 4, letterSpacing: "0.08em" }}>{data.verses[0].ref.toUpperCase()}</span>
                  </div>
                </div>
              )}
            </Panel>
          </div>
        )}
        <p className="cap absolute left-4 top-4 text-ink-2">Drag to turn</p>
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-[auto_1fr_auto] md:items-center">
        <div className="flex gap-1.5" role="group" aria-label="Box size">
          {(Object.keys(data.boxes) as SizeId[]).map((id) => (
            <button key={id} type="button" aria-pressed={size === id} onClick={() => setSize(id)} className={`cap h-11 flex-1 whitespace-nowrap rounded-[4px] border px-4 ${size === id ? "border-ink bg-ink text-white" : "border-line hover:border-ink"}`}>{data.boxes[id].name}</button>
          ))}
        </div>
        <label className="flex items-center gap-4">
          <span className="cap shrink-0">Fold</span>
          <input type="range" min={0} max={1} step={0.005} value={fold} onChange={(e) => { cancelAnimationFrame(frame.current); setFold(Number(e.target.value)); }} className="h-11 w-full accent-black" />
        </label>
        <div className="flex gap-1.5">
          {presets.map(([label, v]) => <button key={label} type="button" onClick={() => goTo(v)} className="cap h-11 flex-1 whitespace-nowrap rounded-[4px] border border-line px-3 hover:border-ink">{label}</button>)}
        </div>
      </div>
    </div>
  );
}

/** Keeps the whole flat sheet centred: the lid makes it reach further up than down. */
function sheetShift(b: { W: number; tuck: number }) {
  return (b.W + b.tuck) / 2;
}
