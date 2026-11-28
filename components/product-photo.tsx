"use client";

import { ImageOff } from "lucide-react";
import Image, { type ImageProps } from "next/image";
import { useState } from "react";

export function ProductPhoto(props: ImageProps) {
  return <ProductPhotoContent key={typeof props.src === "string" ? props.src : props.alt} {...props} />;
}

function ProductPhotoContent({ onError, ...props }: ImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className="product-photo-fallback"
        role={props.alt ? "img" : undefined}
        aria-label={props.alt ? `Photo unavailable for ${props.alt}` : undefined}
        aria-hidden={!props.alt || undefined}
      >
        <ImageOff size={23} aria-hidden="true" />
        Photo unavailable
      </span>
    );
  }

  return <Image {...props} alt={props.alt} onError={(event) => { setFailed(true); onError?.(event); }} />;
}
