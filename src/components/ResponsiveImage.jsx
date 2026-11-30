import { imageProps } from "../lib/images";

export function ResponsiveImage({ src, sizes = "100vw", ...props }) {
  return <img {...imageProps(src)} sizes={sizes} decoding="async" {...props} />;
}
