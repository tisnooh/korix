"use client";

import { useEffect, useRef } from "react";
import { mountEarth } from "./earth";

export function ContactHorizon() {
  const horizonRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const horizon = horizonRef.current;
    const trigger = triggerRef.current;
    if (!horizon || !trigger || !("IntersectionObserver" in window)) return;

    const canvas = horizon.querySelector("canvas");
    if (!canvas) return;
    const pause = document.querySelector<HTMLInputElement>(".studio-motion-control input");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const image = new Image();
    let globe: ReturnType<typeof mountEarth>;
    let visible = false;
    function sync() {
      const active = visible && !document.hidden && !reduced.matches;
      if (active && !image.src) image.src = "/assets/earth-map.webp";
      globe?.play(active && !pause?.checked);
    }
    image.onload = () => {
      globe = mountEarth(canvas, image);
      sync();
    };
    function lost() {
      globe?.dispose();
      globe = undefined;
    }
    canvas.addEventListener("webglcontextlost", lost);
    document.addEventListener("visibilitychange", sync);
    pause?.addEventListener("change", sync);
    reduced.addEventListener("change", sync);
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1];
      if (!entry) return;
      visible = entry.isIntersecting;
      sync();
      horizon.toggleAttribute("data-horizon-visible", entry.isIntersecting);
      if (entry.isIntersecting) horizon.dataset.horizon = "revealed";
    });

    horizon.dataset.horizon = "waiting";
    observer.observe(trigger);
    return () => {
      observer.disconnect();
      image.onload = null;
      canvas.removeEventListener("webglcontextlost", lost);
      document.removeEventListener("visibilitychange", sync);
      pause?.removeEventListener("change", sync);
      reduced.removeEventListener("change", sync);
      globe?.dispose();
    };
  }, []);

  return (
    <>
      <div ref={horizonRef} className="contact-planet" aria-hidden="true">
        <canvas className="studio-horizon-surface" />
      </div>
      <div ref={triggerRef} className="studio-horizon-trigger" aria-hidden="true" />
    </>
  );
}
