import manifest from "@media-manifest";

export function imageProps(source) {
  const key = source?.startsWith("/") ? source : `/${source}`;
  const image = manifest[key];
  if (!image) return { src: source };
  return {
    src: image.src,
    srcSet: image.variants.map(({ src, width }) => `${src} ${width}w`).join(", "),
    width: image.width,
    height: image.height,
  };
}

export const optimizedImageUrl = (source) => imageProps(source).src;
