import type { ComponentProps } from "react";
import { getImageProps } from "next/image";

export type Shot = { wide: string; tall?: string };

/** Imagen que llena su marco a todo lo ancho, con otro encuadre (`tall`) en celular. */
export function ArtImage({
  wide,
  tall,
  alt,
  hidden = false,
  style,
  ...img
}: Shot & { alt: string; hidden?: boolean } & Pick<ComponentProps<"img">, "className" | "style" | "draggable" | "onLoad" | "onTransitionEnd">) {
  const common = { alt, fill: true, quality: 75, sizes: "100vw" } as const;
  const base = getImageProps({ ...common, src: wide }).props;
  const small = tall ? getImageProps({ ...common, src: tall }).props : null;
  return (
    <picture aria-hidden={hidden || undefined}>
      {small && <source media="(max-width: 639px)" srcSet={small.srcSet} sizes="100vw" />}
      <img {...base} {...img} alt={alt} style={{ ...base.style, ...style }} />
    </picture>
  );
}
