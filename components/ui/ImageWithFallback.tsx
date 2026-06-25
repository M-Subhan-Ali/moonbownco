"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useState } from "react";

const FALLBACK =
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500"><rect width="100%" height="100%" fill="#efeae0"/><text x="50%" y="50%" font-family="serif" font-size="20" fill="#8b6914" text-anchor="middle" dominant-baseline="middle">Moonbow &amp; Co</text></svg>`
  );

export function ImageWithFallback(props: ImageProps) {
  const [src, setSrc] = useState(props.src);

  // Keep internal src in sync when the parent changes the image
  // (e.g. clicking a thumbnail in the product gallery).
  useEffect(() => {
    setSrc(props.src);
  }, [props.src]);

  return (
    <Image
      {...props}
      src={src || FALLBACK}
      onError={() => setSrc(FALLBACK)}
      unoptimized={typeof src === "string" && src.startsWith("data:")}
    />
  );
}
