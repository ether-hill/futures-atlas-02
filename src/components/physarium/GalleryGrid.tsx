"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { galleryFacts, galleryMedia, galleryMeta, type GalleryItem } from "@/data/physarium/gallery";
import { LoopVideo } from "./LoopVideo";

/**
 * The gallery: a grid of looping previews; a card opens the full clip in a
 * <dialog> (Esc closes, ← → step through). The dialog's video has controls
 * and its sound, and is the only one that loads the full file.
 */
export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  const show = useCallback((i: number) => {
    setOpen(i);
    if (!dlg.current?.open) dlg.current?.showModal();
  }, []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

  // a link to /physarium/gallery#<id> (the overview's rail) opens that clip
  useEffect(() => {
    const i = items.findIndex((it) => `#${it.id}` === window.location.hash);
    if (i >= 0) show(i);
  }, [items, show]);

  useEffect(() => {
    const el = dlg.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    const onClose = () => {
      setOpen(null);
      if (window.location.hash) history.replaceState(null, "", window.location.pathname);
    };
    el.addEventListener("keydown", onKey);
    el.addEventListener("close", onClose);
    return () => { el.removeEventListener("keydown", onKey); el.removeEventListener("close", onClose); };
  }, [step]);

  const g = open === null ? null : items[open];
  const m = g ? galleryMedia(g.id) : null;

  return (
    <>
      <ul className="phy-gallery">
        {items.map((it, i) => {
          const media = galleryMedia(it.id);
          return (
            <li key={it.id} id={it.id}>
              <button type="button" className="phy-tile" onClick={() => show(i)} aria-label={`Play ${it.title}`}>
                <span className="phy-tile__media">
                  <LoopVideo src={media.loop} poster={media.poster} />
                </span>
                <span className="phy-tile__body">
                  <span className="phy-tile__title">{it.title}</span>
                  <span className="phy-tile__meta">{galleryMeta(it)}</span>
                  <span className="phy-tile__meta">{galleryFacts(it)}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dlg}
        className="phy-lightbox"
        aria-label={g ? g.title : "Gallery"}
        onClick={(e) => { if (e.target === dlg.current) dlg.current?.close(); }}
      >
        {g && m && (
          <div className="phy-lightbox__inner">
            <video key={g.id} className="phy-lightbox__video" src={m.video} poster={m.poster} controls autoPlay loop playsInline />
            <div className="phy-lightbox__bar">
              <div>
                <p className="phy-lightbox__title">{g.title}</p>
                <p className="phy-lightbox__meta">
                  {galleryMeta(g)}
                  {galleryMeta(g) ? " · " : ""}
                  {galleryFacts(g)}
                </p>
              </div>
              <div className="phy-lightbox__nav">
                <button type="button" onClick={() => step(-1)} aria-label="Previous clip">←</button>
                <span>{(open ?? 0) + 1} / {items.length}</span>
                <button type="button" onClick={() => step(1)} aria-label="Next clip">→</button>
                <button type="button" onClick={() => dlg.current?.close()} aria-label="Close">✕</button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
