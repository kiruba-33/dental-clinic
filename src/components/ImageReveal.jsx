import { useReveal } from "../hooks/useReveal";

const DIRECTION_CLASSES = {
  "left-to-right": "img-reveal-ltr",
  "right-to-left": "img-reveal-rtl",
  "bottom-to-top": "img-reveal-btt",
  diagonal: "img-reveal-diag",
};

/**
 * Directional clip-path + subtle scale (1.06 -> 1.0) image reveal.
 * Triggers once at ~80% viewport height, or runs immediately for above-the-fold hero images.
 */
export default function ImageReveal({
  children,
  direction = "bottom-to-top",
  delayMs = 0,
  immediate = false,
  className = "",
}) {
  const { ref, isVisible } = useReveal(0.05, "0px 0px -18% 0px");
  const dirClass = DIRECTION_CLASSES[direction] || DIRECTION_CLASSES["bottom-to-top"];
  const active = immediate || isVisible;

  return (
    <div ref={immediate ? undefined : ref} className={`overflow-hidden ${className}`}>
      <div
        className={`img-reveal-mask h-full w-full ${dirClass} ${
          immediate ? "img-reveal-immediate" : active ? "is-revealed" : ""
        }`}
        style={delayMs ? { "--img-delay": `${delayMs}ms` } : undefined}
      >
        <div
          className={`img-reveal-scale h-full w-full ${
            immediate ? "img-scale-immediate" : active ? "is-revealed" : ""
          }`}
          style={delayMs ? { "--img-delay": `${delayMs}ms` } : undefined}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
