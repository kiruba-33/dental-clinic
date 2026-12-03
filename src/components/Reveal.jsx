import { useReveal } from "../hooks/useReveal";

const VARIANT_CLASSES = {
  heading: "",
  copy: "reveal-copy",
  clip: "reveal-clip",
};

export default function Reveal({
  children,
  className = "",
  delayMs = 0,
  variant = "heading",
  as: Tag = "div",
}) {
  const { ref, isVisible } = useReveal();
  const variantClass = VARIANT_CLASSES[variant] || "";

  return (
    <Tag
      ref={ref}
      className={`reveal-item ${variantClass} ${
        isVisible ? "is-visible" : ""
      } ${className}`}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
