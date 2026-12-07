"use client";
import Image, { type ImageProps } from "next/image";
import { useState } from "react";

/** Image produit avec repli si le visuel n'est pas encore livré. */
export function SafeImage({ src, alt, ...rest }: ImageProps) {
  const [s, setS] = useState(src);
  return <Image {...rest} src={s} alt={alt} onError={() => setS("/assets/products/pizza-top.webp")} />;
}
