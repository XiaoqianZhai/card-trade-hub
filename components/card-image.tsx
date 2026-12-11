"use client";

import { useEffect, useRef, useState } from "react";

export default function CardImage({
  src,
  name,
  className,
  tilt = false,
}: {
  src: string;
  name: string;
  className?: string;
  tilt?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const reducedMotion = useRef(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      reducedMotion.current = query.matches;
    };
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const handleMove = (event: React.MouseEvent<HTMLSpanElement>) => {
    const node = ref.current;
    if (!tilt || reducedMotion.current || !node) return;
    const rect = node.getBoundingClientRect();
    const px = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1);
    const py = Math.min(Math.max((event.clientY - rect.top) / rect.height, 0), 1);
    node.style.setProperty("--tilt-y", `${(px - 0.5) * 14}deg`);
    node.style.setProperty("--tilt-x", `${(0.5 - py) * 12}deg`);
    node.style.setProperty("--shine-x", `${Math.round(px * 100)}%`);
    node.style.setProperty("--shine-y", `${Math.round(py * 100)}%`);
  };

  const handleLeave = () => {
    const node = ref.current;
    if (!node) return;
    node.style.setProperty("--tilt-x", "0deg");
    node.style.setProperty("--tilt-y", "0deg");
    node.style.setProperty("--shine-x", "50%");
    node.style.setProperty("--shine-y", "50%");
  };

  if (failed || !src) {
    return (
      <div className={`image-placeholder ${className ?? ""}`}>
        <span>{name}</span>
      </div>
    );
  }

  return (
    <span
      ref={ref}
      className={`holo ${tilt ? "tilt" : ""} ${className ?? ""}`}
      onMouseMove={tilt ? handleMove : undefined}
      onMouseLeave={tilt ? handleLeave : undefined}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={name}
        onError={() => setFailed(true)}
        loading="lazy"
      />
    </span>
  );
}
