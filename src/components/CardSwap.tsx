"use client";

/* "Card swap" from Bencho (bencho.dev), MIT licensed; the notice is at
   the foot of this file. The motion is the original's. What For Faith
   changed: the pictures and psalms, and larger cards standing upright and
   opening out evenly to both sides, soft and faint behind the front one. The other cards can be pressed, a drag in the
   row goes either way, keyboard use, and a finger on the front card pans
   it freely instead of scrolling the page. */

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { SharePsalm } from "@/components/SharePsalm";
import { PSALMS as CARDS } from "@/lib/psalms";

/* ══ Card swap ════════════════════════════════════════════
   Photo cards in a row, the front one in the middle and the others a
   step smaller and further back on each side. Press the front card, or
   drag and fling it, and it steps aside while the next comes forward.
   With Auto on it also does that by itself every few seconds,
   pausing while a pointer is on the cards.

   ── A CARD IS ITS SLOT ──────────────────────────────────
   The order is the only state: which card is in front, which is
   behind it. A slot is a fixed transform, so moving a card is
   changing its slot and letting the transition carry it. The paint
   order is the z-index, so a card crossing from one side to the other
   passes behind the rest. Slots are in shares of the card's own width,
   so the stylesheet alone decides how large the cards are, and with
   --spread how far the row opens out. */

/* clockwise from the middle: front, right, far right, far left, left */
const SLOTS = [
  { x: 0, scale: 1, z: 3 },
  { x: 78, scale: 0.84, z: 2 },
  { x: 142, scale: 0.7, z: 1 },
  { x: -142, scale: 0.7, z: 1 },
  { x: -78, scale: 0.84, z: 2 },
];

const slot = (k: number) => `translateX(calc(${SLOTS[k].x}% * var(--spread))) scale(${SLOTS[k].scale})`;

export function CardSwap({
  /* off by default: a stack that reshuffles itself on a timer is a
     thing that keeps moving while you are reading the page */
  auto = false,
  /* seconds between swaps, when it is on */
  every = 4,
}: {
  auto?: boolean;
  every?: number;
} = {}) {
  const [order, setOrder] = useState(CARDS.map((c) => c.id));
  const els = useRef<Record<string, HTMLDivElement | null>>({});
  const st = useRef({ hover: false, grabbed: false, drag: null as null | { id: string; real: boolean; pid: number; x: number; y: number; dx: number; dy: number; t: number } });

  /* every card goes back to its slot: no drag survives a swap, so a
     card can never be left holding where a hand once put it */
  const settle = () => {
    for (const el of Object.values(els.current)) if (el) { el.style.transition = ""; el.style.transform = ""; }
  };

  /* bring the card in slot k to the front; the rest keep their order */
  const swap = (k = 1) => {
    settle();
    setOrder((o) => [...o.slice(k), ...o.slice(0, k)]);
  };

  /* ── the drag ────────────────────────────────────────────
     Only the card that was grabbed moves, and the window hears the
     gesture, so it cannot be lost off the edge of the block or picked
     up by a card the pointer passes over. A real press takes over from
     a scripted one. Past a little way the card is on a rubber band, so
     a long drag cannot carry it out of the block. */
  const unhook = useRef(() => {});
  useEffect(() => () => unhook.current(), []);
  const grab = (e: React.PointerEvent<HTMLDivElement>, id: string, front: boolean) => {
    const s = st.current;
    s.grabbed = front;
    if (s.drag && e.nativeEvent.isTrusted && !s.drag.real) { unhook.current(); s.drag = null; settle(); }
    if (!front || s.drag || e.button !== 0) return;
    const el = e.currentTarget;
    s.drag = { id, real: e.nativeEvent.isTrusted, pid: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0, t: e.timeStamp };
    el.style.transition = "none";
    /* a finger gets a longer band and moves the card as far down as across */
    const touch = e.pointerType === "touch";
    const reach = touch ? 260 : 160, fall = touch ? 1 : 0.3;
    const rub = (d: number) => reach * Math.tanh(d / reach);
    const mine = (ev: PointerEvent) => !!s.drag && ev.pointerId === s.drag.pid && ev.isTrusted === s.drag.real;
    const mv = (ev: PointerEvent) => {
      if (!mine(ev) || !s.drag) return;
      const d = s.drag;
      d.dx = ev.clientX - d.x;
      d.dy = ev.clientY - d.y;
      const x = rub(d.dx), y = rub(d.dy);
      el.style.transform = `var(--lean) translate(${x.toFixed(1)}px, ${(y * fall).toFixed(1)}px) rotate(${(x * 0.03).toFixed(2)}deg)`;
    };
    const up = (ev: PointerEvent) => {
      if (!mine(ev) || !s.drag) return;
      const d = s.drag;
      s.drag = null;
      unhook.current();
      const far = Math.hypot(d.dx, d.dy);
      const quick = far / Math.max(1, ev.timeStamp - d.t) > 0.6;
      /* a press, or a drag far or quick enough: the next card, or in
         the row the one before when it was pulled to the right */
      if (ev.type !== "pointercancel" && (far < 6 || far > 70 || (quick && far > 24))) { swap(far >= 6 && d.dx > 0 ? CARDS.length - 1 : 1); return; }
      /* not far enough: it springs back into the front slot */
      settle();
    };
    window.addEventListener("pointermove", mv);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    unhook.current = () => {
      window.removeEventListener("pointermove", mv);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      unhook.current = () => {};
    };
  };

  /* the timer: one swap every few seconds, unless a hand is on it */
  useEffect(() => {
    if (!auto) return;
    const id = window.setInterval(() => {
      if (!st.current.hover && !st.current.drag && !document.hidden) swap();
    }, Math.max(1.5, every) * 1000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auto, every, order]);

  const shown = CARDS.find((c) => c.id === order[0]) ?? CARDS[0];

  return (
    <>
    <div
      className="csw"
      onPointerEnter={() => { st.current.hover = true; }}
      onPointerLeave={() => { st.current.hover = false; }}
    >
      <div className="csw-stage">
        {CARDS.map((c) => {
          const k = order.indexOf(c.id);
          const front = k === 0;
          return (
            <div
              key={c.id}
              ref={(el) => { els.current[c.id] = el; }}
              className="csw-card"
              data-front={front || undefined}
              /* the slot is a variable the stylesheet turns into the
                 transform; the drag writes the transform itself, which
                 wins until it is cleared */
              style={{
                ["--z" as string]: SLOTS[k].z,
                ["--t" as string]: slot(k),
              }}
              onPointerDown={(e) => grab(e, c.id, front)}
              /* the click that ends a press on the front card arrives once it
                 has already stepped aside; that one is not a second press */
              onClick={() => { if (!front && !st.current.grabbed) swap(k); }}
              /* the front card is a button for the keyboard, and the
                 focus steps forward with the stack */
              role={front ? "button" : undefined}
              tabIndex={front ? 0 : -1}
              aria-hidden={!front}
              aria-label={front ? `${c.psalm} ${c.title}. Show the next psalm` : undefined}
              onKeyDown={(e) => {
                if (!front || (e.key !== "Enter" && e.key !== " ")) return;
                e.preventDefault();
                swap();
                els.current[order[1]]?.focus({ preventScroll: true });
              }}
            >
              <Image className="csw-photo" src={c.src} alt="" width={708} height={900} sizes="(min-width:768px) 400px, 260px" quality={90} draggable={false} />
              <p className="csw-psalm verse">“{c.psalm.replace(" I ", " I\u00a0")}”</p>
              <div className="csw-tag">{c.title}</div>
            </div>
          );
        })}
      </div>
    </div>
    <p className="mx-auto mt-8 max-w-[34ch] text-balance px-6 text-center text-[15px] leading-relaxed text-ink-2 sm:mt-10 sm:max-w-none sm:text-base">Share a message of hope with your loved ones.</p>
    <SharePsalm key={shown.id} psalm={shown} />
    </>
  );
}

/*
MIT License

Copyright (c) 2026 Lorenzo Cabra

Permission is hereby granted, free of charge, to any person
obtaining a copy of this software and associated documentation
files (the “Software”), to deal in the Software without
restriction, including without limitation the rights to use,
copy, modify, merge, publish, distribute, sublicense, and/or
sell copies of the Software, and to permit persons to whom the
Software is furnished to do so, subject to the following
conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES
OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT
HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR
OTHER DEALINGS IN THE SOFTWARE.
*/
