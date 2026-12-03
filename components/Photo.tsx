import Image, { type ImageProps } from "next/image";

/** next/image wrapper. SVG placeholders skip the optimiser; real JPG/PNG/WebP photos get AVIF/WebP. */
export default function Photo(props: ImageProps) {
  const src = typeof props.src === "string" ? props.src : "";
  const unoptimized = src.endsWith(".svg");
  return <Image {...props} alt={props.alt} unoptimized={unoptimized || props.unoptimized} className={`photo ${props.className ?? ""}`} />;
}
