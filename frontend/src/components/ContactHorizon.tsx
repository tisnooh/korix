"use client";

import { useEffect, useRef } from "react";

export function ContactHorizon() {
  const horizonRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const horizon = horizonRef.current;
    const trigger = triggerRef.current;
    if (!horizon || !trigger || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1];
      if (!entry) return;
      horizon.toggleAttribute("data-horizon-visible", entry.isIntersecting);
      if (entry.isIntersecting) horizon.dataset.horizon = "revealed";
    });

    horizon.dataset.horizon = "waiting";
    observer.observe(trigger);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div ref={horizonRef} className="contact-planet" aria-hidden="true">
        <div className="studio-horizon-surface" />
      </div>
      <div ref={triggerRef} className="studio-horizon-trigger" aria-hidden="true" />
    </>
  );
}
