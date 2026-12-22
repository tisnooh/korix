"use client";

import { useEffect, useRef } from "react";

export function ContactHorizon() {
  const horizonRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const horizon = horizonRef.current;
    const trigger = triggerRef.current;
    if (!horizon || !trigger || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      horizon.dataset.horizon = "revealed";
      observer.disconnect();
    });

    horizon.dataset.horizon = "waiting";
    observer.observe(trigger);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div ref={horizonRef} className="contact-planet" aria-hidden="true" />
      <div ref={triggerRef} className="studio-horizon-trigger" aria-hidden="true" />
    </>
  );
}
