"use client";

import { useEffect, useRef } from "react";

export function MouseSpotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handler = (e: MouseEvent) => {
      el.style.background = `radial-gradient(circle 350px at ${e.clientX}px ${e.clientY}px, rgba(255, 255, 255, 0.07), transparent 80%)`;
    };

    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  return <div ref={ref} className="fixed inset-0 pointer-events-none z-0" />;
}
