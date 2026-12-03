import { useSyncExternalStore } from "react";

// Subscribe to media-query changes, including preferences changed mid-session.
const reducedQuery = "(prefers-reduced-motion: reduce)";
const desktopQuery = "(min-width: 861px) and (pointer: fine)";
const subscribe = query => callback => {
  const media = window.matchMedia(query);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
};
const snapshot = query => () => window.matchMedia(query).matches;
const subscribeReduced = subscribe(reducedQuery);
const subscribeDesktop = subscribe(desktopQuery);
const readReduced = snapshot(reducedQuery);
const readDesktop = snapshot(desktopQuery);
const no = () => false;
export function useMotionPreferences() {
  const reduced = useSyncExternalStore(subscribeReduced, readReduced, no);
  const desktop = useSyncExternalStore(subscribeDesktop, readDesktop, no);
  return { reduced, parallax: desktop && !reduced };
}
export const ease = [0.22, 1, 0.36, 1];

export function entrance(reduced, delay = 0, distance = 18) {
  return reduced ? { initial: false, animate: { opacity: 1, y: 0 }, transition: { duration: 0 } } : {
    initial: { opacity: 0, y: distance },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease },
  };
}
export function reveal(reduced, delay = 0, distance = 20) {
  if (reduced) return { initial: false, animate: { opacity: 1, y: 0 }, transition: { duration: 0 } };
  return {
    initial: { opacity: 0, y: distance },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.12 },
    transition: { duration: 0.65, delay, ease },
  };
}
export const press = reduced => reduced ? {} : { whileTap: { scale: 0.985 }, transition: { duration: 0.2, ease } };
