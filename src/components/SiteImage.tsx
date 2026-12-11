import NextImage, { type ImageProps } from "next/image";
import { withBasePath } from "@/lib/site-path";

export default function SiteImage({ src, ...props }: ImageProps) {
  return (
    <NextImage
      {...props}
      src={typeof src === "string" ? withBasePath(src) : src}
    />
  );
}
