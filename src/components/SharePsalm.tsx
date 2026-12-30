"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Psalm } from "@/lib/psalms";

/** Copies text. The clipboard only exists on https, so there is an older way for plain http. */
async function copy(text: string) {
  if (navigator.clipboard) return navigator.clipboard.writeText(text);
  const box = document.createElement("textarea");
  box.value = text;
  box.style.cssText = "position:fixed;opacity:0";
  document.body.append(box);
  box.select();
  const ok = document.execCommand("copy");
  box.remove();
  if (!ok) throw new Error("Copy was refused");
}

/* Outline icons from Tabler (tabler.io/icons), MIT licensed, copyright Paweł Kuna. */
const ICONS = {
  share: ["M12 15V3", "M8 6.5L12 3l4 3.5", "M8 10H5v11h14V10h-3"],
  save: ["M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2", "M7 11l5 5 5-5", "M12 4v12"],
  instagram: ["M4 8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z", "M9 12a3 3 0 1 0 6 0 3 3 0 0 0-6 0", "M16.5 7.5v.01"],
  whatsapp: ["M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21", "M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"],
  x: ["M4 4l11.733 16H20L8.267 4z", "M4 20l6.768-6.768", "M13.228 10.772L20 4"],
  facebook: ["M7 10v4h3v7h4v-7h3l1-4h-4V8a1 1 0 0 1 1-1h3V3h-3a5 5 0 0 0-5 5v2z"],
  pinterest: ["M8 20l4-9", "M10.7 14c.437 1.263 1.43 2 2.55 2 2.071 0 3.75-1.554 3.75-4a5 5 0 1 0-9.7 1.7", "M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0"],
  link: ["M9 15l6-6", "M11 6l.463-.536a5 5 0 0 1 7.071 7.072L18 13", "M13 18l-.397.534a5.068 5.068 0 0 1-7.127 0 4.972 4.972 0 0 1 0-7.071L6 11"],
  done: ["M5 12l5 5L20 7"],
};

function Icon({ name, size = 22 }: { name: keyof typeof ICONS; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {ICONS[name].map((d) => <path key={d} d={d} />)}
    </svg>
  );
}

/**
 * Share or save one psalm. On a phone, one button opens the phone's own share
 * menu with the finished picture. On a wider screen, Share opens a box with the
 * places to post it, and Save keeps the picture. A phone browser without a share
 * menu gets the box too. Instagram takes no posts from a website, so there the
 * picture is saved and the words are copied, ready to post.
 */
export function SharePsalm({ psalm }: { psalm: Psalm }) {
  const box = useRef<HTMLDialogElement>(null);
  const [picture, setPicture] = useState<Promise<File | undefined>>();
  const [copied, setCopied] = useState(false);
  const [insta, setInsta] = useState(false);
  const [problem, setProblem] = useState("");

  const link = () => `${window.location.origin}/psalm/${psalm.id}`;
  const words = `“${psalm.psalm}” ${psalm.title}`;
  const fileName = `for-faith-${psalm.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.jpg`;

  // Fetched as the press begins, because a phone only opens its share menu straight after one.
  const load = () => {
    if (picture) return picture;
    const file = fetch(psalm.share).then(async (r) => (r.ok ? new File([await r.blob()], fileName, { type: "image/jpeg" }) : undefined)).catch(() => undefined);
    setPicture(file);
    return file;
  };

  const phoneShare = async () => {
    if (!navigator.share) return open();
    const file = await load();
    try {
      await navigator.share(file && navigator.canShare?.({ files: [file] }) ? { title: psalm.title, text: `${words}\n${link()}`, files: [file] } : { title: psalm.title, text: words, url: link() });
    } catch (e) {
      // Closing the menu is not a failure.
      if (!(e instanceof DOMException && e.name === "AbortError")) open();
    }
  };

  const open = () => {
    load();
    setCopied(false); setInsta(false); setProblem("");
    box.current?.showModal();
  };

  const post = (address: string, values: Record<string, string>) => {
    window.open(`${address}?${new URLSearchParams(values)}`, "_blank", "noopener");
  };

  const instagram = async () => {
    setProblem("");
    const file = await load();
    if (file && matchMedia("(pointer: coarse)").matches && navigator.canShare?.({ files: [file] })) {
      try { return await navigator.share({ files: [file] }); } catch (e) {
        // Closing the menu is not a failure.
        if (e instanceof DOMException && e.name === "AbortError") return;
      }
    }
    const a = document.createElement("a");
    a.href = psalm.share;
    a.download = fileName;
    a.click();
    await copy(`${words}\n${link()}`).catch(() => {});
    setInsta(true);
  };

  const copyLink = async () => {
    setProblem("");
    try { await copy(link()); setCopied(true); window.setTimeout(() => setCopied(false), 2000); } catch { setProblem(`Copying was blocked. The link is ${link()}`); }
  };

  const places: { name: string; icon: keyof typeof ICONS; go: () => void }[] = [
    { name: "Instagram", icon: "instagram", go: instagram },
    { name: "WhatsApp", icon: "whatsapp", go: () => post("https://wa.me/", { text: `${words}\n${link()}` }) },
    { name: "X", icon: "x", go: () => post("https://x.com/intent/post", { text: words, url: link() }) },
    { name: "Facebook", icon: "facebook", go: () => post("https://www.facebook.com/sharer/sharer.php", { u: link() }) },
    { name: "Pinterest", icon: "pinterest", go: () => post("https://www.pinterest.com/pin/create/button/", { url: link(), media: `${window.location.origin}${psalm.share}`, description: words }) },
    { name: copied ? "Copied" : "Copy link", icon: copied ? "done" : "link", go: copyLink },
  ];

  const button = "flex h-12 min-w-[8.25rem] items-center justify-center gap-2.5 rounded-full border border-ink text-sm font-medium transition-colors";
  return (
    <div className="mt-7 flex justify-center gap-3 px-4">
      <button type="button" onPointerDown={load} onClick={phoneShare} aria-label={`Share ${psalm.title}`} className="cap flex min-h-11 items-center gap-2.5 rounded-full border border-line px-6 md:hidden"><Icon name="share" size={17} />Share</button>
      <button type="button" onClick={open} aria-haspopup="dialog" className={`${button} max-md:hidden bg-ink text-white hover:bg-[#333]`}><Icon name="share" size={17} />Share</button>
      <a href={psalm.share} download={fileName} className={`${button} max-md:hidden hover:bg-ink hover:text-white`}><Icon name="save" size={17} />Save</a>

      <dialog
        ref={box}
        aria-label={`Share ${psalm.title}`}
        /* a press outside the box lands on the dialog itself */
        onClick={(e) => { if (e.target === e.currentTarget) box.current?.close(); }}
        className="share-box m-auto w-[min(400px,calc(100vw-2rem))] rounded-[24px] bg-paper p-0 text-ink backdrop:bg-black/50 backdrop:backdrop-blur-sm max-md:mb-4"
      >
        <div className="relative px-6 pb-7 pt-6">
          <button type="button" onClick={() => box.current?.close()} aria-label="Close" className="absolute right-3 top-3 grid h-11 w-11 place-items-center text-2xl font-light leading-none text-ink-2 hover:text-ink">×</button>
          <h3 className="text-center text-lg font-medium">Share {psalm.title}</h3>
          <p className="mt-1 text-center text-[13px] text-ink-2">Someone may need to read this today.</p>
          <Image src={psalm.share} alt={words} width={1080} height={1350} sizes="190px" quality={90} className="mx-auto mt-5 h-auto w-[184px] rounded-[14px] shadow-[0_14px_34px_-14px_rgb(0_0_0/.45)]" />
          <ul className="mt-7 grid grid-cols-3 gap-y-5">
            {places.map(({ name, icon, go }, n) => (
              <li key={n} className="flex justify-center">
                <button type="button" onClick={go} className="group flex w-20 flex-col items-center gap-2 text-xs text-ink-2">
                  <span className="grid h-13 w-13 place-items-center rounded-full bg-paper-2 text-ink transition-colors group-hover:bg-ink group-hover:text-white"><Icon name={icon} /></span>
                  {name}
                </button>
              </li>
            ))}
          </ul>
          <p role="status" className={`text-center text-xs text-ink-2 ${insta || problem ? "mt-5" : ""}`}>
            {insta && <>The picture is saved and the words are copied. <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="link-u whitespace-nowrap text-ink">Open Instagram</a> to post it.</>}
            {problem}
          </p>
        </div>
      </dialog>
    </div>
  );
}
