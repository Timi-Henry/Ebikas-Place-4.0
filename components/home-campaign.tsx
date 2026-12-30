"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const campaigns = [
  { name: "The Chelsea", src: "/chelsea.png", family: "footwear", label: "Explore footwear" },
  { name: "The Gold Edit", src: "/gold-edit.png", family: "accessories", label: "Shop accessories" },
  { name: "Fresh Kicks", src: "/fresh-kicks.png", family: "footwear", label: "Shop footwear" }
];

export function Campaign() {
  const [index, setIndex] = useState(0);
  const campaign = campaigns[index];
  return (
    <div className="ep-hero">
      <h1 id="home" aria-live="polite" aria-atomic="true">
        <Link className="ep-campaign" href={"/shop?family=" + campaign.family}>
          <span className="ep-campaign-art">
            <Image src={campaign.src} fill priority={index === 0} sizes="(max-width:680px) 100vw, 65vw" alt="" />
          </span>
          <span className="ep-message">
            <em>{campaign.name}</em>
            <span>{campaign.label} <ArrowUpRight size={22} /></span>
          </span>
        </Link>
      </h1>
      <button type="button" className="ep-next" aria-label="Next collection"
        onClick={() => setIndex(current => (current + 1) % campaigns.length)}>
        0{index + 1} / 0{campaigns.length} <ArrowRight size={23} strokeWidth={1.3} />
      </button>
    </div>
  );
}
