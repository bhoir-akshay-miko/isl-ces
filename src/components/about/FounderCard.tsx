"use client";

import type { ComponentProps, PointerEvent } from "react";

function follow({ currentTarget: card, clientX, clientY }: PointerEvent<HTMLElement>) {
  const { left, top, width, height } = card.getBoundingClientRect();
  card.style.setProperty("--x", ((clientX - left) / width - 0.5).toFixed(3));
  card.style.setProperty("--y", ((clientY - top) / height - 0.5).toFixed(3));
}

/** A card that reports the pointer's position over it as `--x` and `--y` (-0.5 to 0.5). */
export default function FounderCard(props: ComponentProps<"article">) {
  return <article onPointerMove={follow} {...props} />;
}
