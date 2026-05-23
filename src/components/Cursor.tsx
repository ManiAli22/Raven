import { useEffect, useState, useRef } from "react";

export default function Cursor() {
  const [hovered, setHovered] = useState(false);
  const [hidden, setHidden] = useState(true);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  const mousePos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (hidden) {
        setHidden(false);
      }
    };

    const onMouseLeave = () => {
      setHidden(true);
    };

    const updateHoverState = (e: MouseEvent) => {
      // Find matches for buttons, links, clickable tags, cards, or custom interactive classes
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const isInteractive =
        target.closest("a") ||
        target.closest("button") ||
        target.closest("input") ||
        target.closest("textarea") ||
        target.closest(".reveal") ||
        target.closest(".service-card") ||
        target.closest(".project-card") ||
        target.closest(".process-card") ||
        target.closest(".reason-card") ||
        target.closest(".founder-card") ||
        target.closest(".testimonial-card") ||
        target.closest(".close-btn") ||
        target.closest(".clickable") ||
        target.style.cursor === "pointer";

      setHovered(!!isInteractive);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mousemove", updateHoverState);
    document.addEventListener("mouseleave", onMouseLeave);

    // Animation Loop for Smooth Ring Lag (12% interpolation towards mouse position)
    let animationFrameId: number;
    const animateRing = () => {
      const dx = mousePos.current.x - ringPos.current.x;
      const dy = mousePos.current.y - ringPos.current.y;

      ringPos.current.x += dx * 0.12;
      ringPos.current.y += dy * 0.12;

      if (dotRef.current) {
        dotRef.current.style.left = `${mousePos.current.x}px`;
        dotRef.current.style.top = `${mousePos.current.y}px`;
      }

      if (ringRef.current) {
        ringRef.current.style.left = `${ringPos.current.x}px`;
        ringRef.current.style.top = `${ringPos.current.y}px`;
      }

      animationFrameId = requestAnimationFrame(animateRing);
    };

    animationFrameId = requestAnimationFrame(animateRing);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousemove", updateHoverState);
      document.removeEventListener("mouseleave", onMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [hidden]);

  if (hidden) return null;

  return (
    <div className={`cursor-system ${hovered ? "cursor-hovered" : ""}`}>
      {/* Target elements for custom styling custom styles */}
      <div id="c-dot" ref={dotRef} className="cursor-dot" />
      <div id="c-ring" ref={ringRef} className="cursor-ring" />
    </div>
  );
}
