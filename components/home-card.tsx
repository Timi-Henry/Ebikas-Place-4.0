"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { formatPrice } from "@/lib/pricing";
import type { ProductCardModel } from "@/lib/product-card-model";
import { ProductCardActions } from "./product-card-actions";
import { ProductPhoto } from "./product-photo";

export function HomeCard({ product, sizes }: { product: ProductCardModel; sizes: string }) {
  const { actionProduct: item, badge, currentPrice, compareAt } = product;
  return <article className="ep-item">
    <Link href={"/products/" + item.id}>
      <div className="ep-photo">
        <ProductPhoto fill sizes={sizes} src={item.imageUrl} alt="" />
        {badge && <span className="ep-tag" data-tone={badge.tone}>{badge.label}</span>}
      </div>
      <h3>{item.name}</h3>
      <strong>{formatPrice(currentPrice)}</strong>
      {compareAt ? <del>{formatPrice(compareAt)}</del> : null}
    </Link>
    <ProductCardActions product={item} className="ep-save" />
  </article>;
}

export function DealRail({ children }: { children: ReactNode }) {
  const rail = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  function move(direction: number) {
    const row = rail.current;
    if (!row) return;
    const end = row.scrollWidth - row.clientWidth;
    const step = row.children[1].getBoundingClientRect().left - row.children[0].getBoundingClientRect().left;
    row.scrollLeft = direction > 0 && row.scrollLeft >= end - 1 ? 0 :
      direction < 0 && row.scrollLeft <= 1 ? end : row.scrollLeft + direction * step;
  }
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      const row = rail.current;
      if (!row || document.hidden || row.matches(":hover, :focus-within") ||
        matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const rect = row.getBoundingClientRect();
      if (rect.top < innerHeight && rect.bottom > 0) move(1);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused]);
  return <div className="ep-deals">
    <div className="ep-track" ref={rail}>{children}</div>
    <button aria-label="Previous deals" onClick={() => move(-1)}><ChevronLeft /></button>
    <button onClick={() => setPaused(!paused)}>{paused ? "Play deals" : "Pause deals"}</button>
    <button aria-label="Next deals" onClick={() => move(1)}><ChevronRight /></button>
  </div>;
}
