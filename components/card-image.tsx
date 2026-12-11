"use client";

import { useState } from "react";

export default function CardImage({
  src,
  name,
  className,
}: {
  src: string;
  name: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className={`image-placeholder ${className ?? ""}`}>
        <span>{name}</span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={name}
      className={className}
      onError={() => setFailed(true)}
      loading="lazy"
    />
  );
}
