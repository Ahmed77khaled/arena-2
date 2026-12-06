/// <reference types="vite/client" />
import { useEffect, useState, type CSSProperties } from "react";
import "./CyberPortrait.css";

// Add the approved transparent WebP filenames here only after receiving them.
// All five slots are intentionally anonymous until the original photos arrive.
const files: Record<string, string> = {
  "01": "abdul-rahman.webp",
  "02": "ahmed.webp",
  "03": "amr-yasser.webp",
  "04": "amr-hossam.webp",
  "05": "aya.webp",
};
const portraits = import.meta.glob<string>("./portraits/*.webp", { eager: true, query: "?url", import: "default" });
const preview = new URLSearchParams(window.location.search).get("portraitDemo") === "1";
const svgUrl = (s: string) => "data:image/svg+xml," + encodeURIComponent(s);
const anonymous = svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="#1e5069"/><stop offset="1" stop-color="#102637"/></linearGradient></defs><path fill="url(#g)" stroke="#358ca4" stroke-width="1.5" d="M128 15C93 15 75 43 75 82c0 26 9 53 29 68v19c-8 14-35 17-60 31C22 212 10 234 7 256h242c-3-22-15-44-37-56-25-14-52-17-60-31v-19c20-15 29-42 29-68 0-39-18-67-53-67Z"/></svg>`);

// Reference-video sample: a fictional portrait, never presented as a real team photo.
const demo = "data:image/webp;base64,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";
const cache = new Map<string, Promise<string>>();
const decoded = new Map<string, HTMLImageElement>();
function load(src: string): Promise<string> {
  if (!cache.has(src)) {
    cache.set(src, (async () => {
      const image = new Image();
      image.src = src;
      try {
        await image.decode();
        decoded.set(src, image);
        return src;
      } catch {
        return anonymous;
      }
    })());
  }
  return cache.get(src)!;
}
function source(id: string) {
  const file = files[id];
  const asset = portraits["./portraits/" + file];
  if (asset) return asset;
  return preview ? demo : anonymous;
}
export function preloadPortraits(ids: readonly string[]) {
  return Promise.all(ids.map(id => load(source(id))));
}
function PortraitAnimation({ src, index, sample }: { src: string; index: number; sample: boolean }) {
  const [complete, setComplete] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const style = {
    "--cp-mask": `url("${src}")`,
    "--cp-delay": `${650 + index * 100}ms`,
  } as CSSProperties;
  return (
    <div className="cyber-portrait" style={style} aria-hidden="true" data-complete={complete}>
      <div className="cp-surface">
        {!complete && (
          <>
            <div className="cp-mesh cp-mask">
              <img src={src} alt="" className="cp-mesh-detail" draggable={false} />
              <div className="cp-points" />
              <div className="cp-triangles" />
            </div>
          </>
        )}
        <img src={src} alt="" className="cp-photo" draggable={false} onAnimationEnd={event => {
          if (event.animationName === "cp-reveal") setComplete(true);
        }} />
        {!complete && <div className="cp-scan cp-mask"><div className="cp-beam" /></div>}
      </div>
      {sample && <span className="cp-demo">DEMO</span>}
    </div>
  );
}
export function CyberPortrait({ id, index, active }: { id: string; index: number; active: boolean }) {
  const [ready, setReady] = useState<string | null>(null);
  useEffect(() => {
    let cancelled = false;
    // TeamSlide is mounted while the opening is on screen; decode before entry.
    void load(source(id)).then(src => { if (!cancelled) setReady(src); });
    return () => { cancelled = true; };
  }, [id]);
  if (!active) return null;
  if (!ready) return <div className="cyber-portrait" aria-hidden="true" />;
  return <PortraitAnimation key={ready} src={ready} index={index} sample={ready === demo} />;
}
