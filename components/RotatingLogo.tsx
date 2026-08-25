"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const LOGOS = [
  { src: "/logos/qualitin.png", alt: "Qualitin" },
  { src: "/logos/quattrus.png", alt: "Quattrus" },
  { src: "/logos/qplus.png",    alt: "Q+" },
];

export function RotatingLogo({ size = 32 }: { size?: number }) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setIdx(i => (i + 1) % LOGOS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <span
      style={{
        position: "relative",
        width: size,
        height: size,
        flexShrink: 0,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Image
        key={idx}
        src={LOGOS[idx].src}
        alt={LOGOS[idx].alt}
        width={size}
        height={size}
        style={{
          objectFit: "contain",
          animation: "logoFadeIn 700ms ease-out both",
        }}
      />
    </span>
  );
}
