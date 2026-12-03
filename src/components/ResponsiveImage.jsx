import { createElement, useState } from "react";
import { responsiveSrcSet, shouldUseVercelDelivery } from "../lib/images.js";

// Native srcset selection; a failed transformation falls back to the original.
export default function ResponsiveImage({ as: Image = "img", src, widths, sizes, onError, ...props }) {
  const [failedSrc, setFailedSrc] = useState("");
  const optimized = import.meta.env.PROD && shouldUseVercelDelivery(window.location.hostname, import.meta.env.VITE_IMAGE_OPTIMIZATION) && failedSrc !== src;
  const srcSet = optimized ? responsiveSrcSet(src, widths) : "";
  return createElement(Image, {
    ...props,
    src,
    srcSet: srcSet || undefined,
    sizes: srcSet ? sizes : undefined,
    onError: event => {
      if (srcSet) setFailedSrc(src);
      onError?.(event);
    },
  });
}
