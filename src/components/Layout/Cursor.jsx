// src/components/Layout/Cursor.jsx
import { useEffect, useRef } from "react";
import useIsMobile from "../../hooks/useIsMobile";

function Cursor() {
  const dotRef = useRef();
  const ringRef = useRef();
  const ringPos = useRef({ x: 0, y: 0 });
  const mousePos = useRef({ x: 0, y: 0 });
  const isMobile = useIsMobile();

  useEffect(() => {
    // Don't run on touch devices
    if (isMobile) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    function onMouseMove(e) {
      mousePos.current = { x: e.clientX, y: e.clientY };
      dot.style.left = e.clientX + "px";
      dot.style.top = e.clientY + "px";
    }

    function onMouseOver(e) {
      const interactive = e.target.closest(
        'a, button, [data-cursor="hover"], input, textarea',
      );
      if (interactive) {
        dot.classList.add("hovering");
        ring.classList.add("hovering");
      }
    }

    function onMouseOut(e) {
      const interactive = e.target.closest(
        'a, button, [data-cursor="hover"], input, textarea',
      );
      if (interactive) {
        dot.classList.remove("hovering");
        ring.classList.remove("hovering");
      }
    }

    function onMouseDown() {
      dot.classList.add("clicking");
      ring.classList.add("clicking");
    }

    function onMouseUp() {
      dot.classList.remove("clicking");
      ring.classList.remove("clicking");
    }

    let rafId;
    function animateRing() {
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * 0.12;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * 0.12;
      ring.style.left = ringPos.current.x + "px";
      ring.style.top = ringPos.current.y + "px";
      rafId = requestAnimationFrame(animateRing);
    }

    animateRing();

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseover", onMouseOver);
    window.addEventListener("mouseout", onMouseOut);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", onMouseOver);
      window.removeEventListener("mouseout", onMouseOut);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, [isMobile]);

  // Don't render on mobile
  if (isMobile) return null;

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}

export default Cursor;
