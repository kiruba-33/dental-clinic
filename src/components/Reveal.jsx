import { useReveal } from "../hooks/useReveal";

export default function Reveal({
  children,
  className = "",
  delayMs = 0,
  as: Tag = "div",
}) {
  const { ref, isVisible } = useReveal();

  return (
    <Tag
      ref={ref}
      className={`reveal-item ${isVisible ? "is-visible" : ""} ${className}`}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
