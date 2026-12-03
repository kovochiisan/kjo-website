// Keep original Vite asset URLs as the default and fallback.
export const widths = [160, 320, 640, 960, 1280];
export function optimizedUrl(source, width) {
  if (!/^\/assets\/[^?]+\.(jpe?g|png|webp)$/i.test(source) || !widths.includes(width)) return source;
  return "/_vercel/image?url=" + encodeURIComponent(source) + "&w=" + width + "&q=75";
}
export function responsiveSrcSet(source, candidates) {
  return candidates.filter(width => widths.includes(width)).map(width => {
    const url = optimizedUrl(source, width);
    return url === source ? "" : url + " " + width + "w";
  }).filter(Boolean).join(", ");
}
export function shouldUseVercelDelivery(hostname, setting) {
  // Off on local and non-Vercel hosts unless explicitly enabled.
  if (setting === "false") return false;
  return setting === "true" || /(?:^|\.)vercel\.app$/i.test(hostname);
}
