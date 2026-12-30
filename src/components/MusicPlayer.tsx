"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const TRACK = { title: "Little Girl Blue", artist: "Nina Simone", id: "2ayfTxIwkeqWoxEzmgJjKS" };

type Playback = { data: { isPaused: boolean; position: number; duration: number } };
type Controller = { play: () => void; destroy: () => void; addListener: (event: string, fn: (e: Playback) => void) => void };
type SpotifyApi = { createController: (el: HTMLElement, options: object, ready: (c: Controller) => void) => void };
type SpotifyWindow = Window & { onSpotifyIframeApiReady?: (api: SpotifyApi) => void };

let api: Promise<SpotifyApi> | undefined;
/** Loads Spotify's official player code once, and only after someone asks for music. */
function loadApi() {
  api ??= new Promise((resolve, reject) => {
    (window as SpotifyWindow).onSpotifyIframeApiReady = resolve;
    const script = document.createElement("script");
    script.src = "https://open.spotify.com/embed/iframe-api/v1";
    script.onerror = () => { api = undefined; script.remove(); reject(new Error("Spotify did not load")); };
    document.body.append(script);
  });
  return api;
}

/**
 * A small button that opens Spotify's own player, in one colour throughout.
 * Spotify only offers its strip in black or the album's colour, and its terms
 * ask for it to stay unaltered, so the button and frame take the strip's black.
 * Visitors Spotify does not recognise get a 30 second preview, and an advert
 * for Spotify once it stops. So a preview folds back into the button when it is
 * paused or ends; a full song stays open and pauses as usual.
 * Nothing is requested from Spotify until the button is pressed.
 */
export function MusicPlayer() {
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  const slot = useRef<HTMLDivElement>(null);
  // On a phone the home page opens with its link beside this button, so the button starts as just the play sign.
  const home = usePathname() === "/";
  const [top, setTop] = useState(true);
  const small = home && top;

  useEffect(() => {
    const look = () => setTop(window.scrollY < window.innerHeight * 0.3);
    look();
    window.addEventListener("scroll", look, { passive: true });
    return () => window.removeEventListener("scroll", look);
  }, []);

  useEffect(() => {
    if (!open) return;
    let controller: Controller | undefined;
    let closed = false;
    let ending: number | undefined;
    loadApi().then((spotify) => {
      if (closed || !slot.current) return;
      // Spotify swaps this element for its frame, so give it one React does not manage.
      const mount = document.createElement("div");
      slot.current.replaceChildren(mount);
      spotify.createController(mount, { uri: `spotify:track:${TRACK.id}`, width: "100%", height: 80, theme: "dark" }, (c) => {
        if (closed) return c.destroy();
        controller = c;
        c.addListener("ready", () => c.play());
        c.addListener("playback_update", ({ data: { isPaused, position, duration } }) => {
          if (closed || !position || !duration || duration > 35_000) return;
          window.clearTimeout(ending);
          const left = duration - position;
          if (isPaused) setOpen(false);
          // Updates come about once a second, so time the last stretch ourselves.
          else if (left < 2500) ending = window.setTimeout(() => setOpen(false), Math.max(0, left - 400));
        });
      });
    }).catch(() => { if (!closed) setFailed(true); });
    return () => { closed = true; window.clearTimeout(ending); controller?.destroy(); };
  }, [open]);

  if (!open) {
    return (
      <button type="button" onClick={() => { setFailed(false); setOpen(true); }} aria-label={`Play ${TRACK.title} by ${TRACK.artist}`} className={`fixed bottom-4 right-4 z-30 flex items-center gap-3 rounded-full bg-[#1f1f1f] py-2 pl-2 pr-5 text-left text-white shadow-sm transition-[opacity,padding,gap] duration-300 hover:opacity-90 ${small ? "max-md:gap-0 max-md:pr-2" : ""}`}>
        <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-ink" aria-hidden>
          <svg width="10" height="12" viewBox="0 0 10 12" fill="currentColor" className="translate-x-px"><path d="M0 0l10 6-10 6z" /></svg>
        </span>
        <span className={`overflow-hidden whitespace-nowrap text-xs leading-tight transition-[max-width,opacity] duration-300 max-md:max-w-32 ${small ? "max-md:!max-w-0 max-md:opacity-0" : ""}`}><span className="block font-medium">{TRACK.title}</span><span className="block text-white/70">{TRACK.artist}</span></span>
      </button>
    );
  }
  return (
    <section aria-label="Music player" className="fixed bottom-4 right-4 z-30 flex w-[min(380px,calc(100vw-2rem))] items-center gap-1 rounded-[20px] bg-[#1f1f1f] p-1 text-white shadow-sm">
      {failed
        ? <p role="status" className="flex-1 px-2 text-sm">The song could not load. <a href={`https://open.spotify.com/track/${TRACK.id}`} target="_blank" rel="noreferrer" className="link-u">Open in Spotify</a></p>
        : <div ref={slot} className="h-20 min-w-0 flex-1 overflow-hidden rounded-xl" />}
      <button type="button" onClick={() => setOpen(false)} aria-label="Close music player" className="grid h-10 w-8 shrink-0 place-items-center text-xl leading-none text-white/70 hover:text-white">×</button>
    </section>
  );
}
