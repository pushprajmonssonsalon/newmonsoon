import { getImageProps } from "next/image";

// Generate Next.js responsive image URLs on the server. Static treatment photos
// need no client-side image state or per-image hydration.
export default function AestheticImage(options) {
  const { props } = getImageProps(options);
  return <img {...props} data-aesthetic-image />;
}
