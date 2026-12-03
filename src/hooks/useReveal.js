import { useEffect, useRef, useState } from "react";

/**
 * Observes element entry into the viewport once for smooth scroll reveals.
 * Immediately reveals when reduced motion is active or Observer is unavailable.
 */
export function useReveal(threshold = 0.14, rootMargin = "0px 0px -36px 0px") {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === "undefined") return true;
    if (typeof IntersectionObserver === "undefined") return true;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleMotionChange = (e) => {
      if (e.matches) setIsVisible(true);
    };
    mediaQuery.addEventListener("change", handleMotionChange);

    const node = ref.current;
    if (!node || isVisible) {
      return () => mediaQuery.removeEventListener("change", handleMotionChange);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => {
      mediaQuery.removeEventListener("change", handleMotionChange);
      observer.disconnect();
    };
  }, [isVisible, rootMargin, threshold]);

  return { ref, isVisible };
}
