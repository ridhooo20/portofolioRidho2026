import { useEffect, useRef } from "react";
import "./CustomCursor.css";

function CustomCursor() {
  const cursorRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const ring = ringRef.current;

    if (!cursor || !ring) return;

    const handleMouseMove = (event) => {
      const { clientX, clientY } = event;

      cursor.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`;
      ring.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`;
    };

    const handleMouseOver = (event) => {
      const target = event.target;

      if (
        target.closest(
          "a, button, input, textarea, select, [role='button'], .project-card, .certificate-card",
        )
      ) {
        ring.classList.add("cursor-hover");
      } else {
        ring.classList.remove("cursor-hover");
      }
    };

    const handleMouseLeave = () => {
      cursor.classList.add("cursor-hidden");
      ring.classList.add("cursor-hidden");
    };

    const handleMouseEnter = () => {
      cursor.classList.remove("cursor-hidden");
      ring.classList.remove("cursor-hidden");
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, []);

  return (
    <>
      <div className="custom-cursor-ring" ref={ringRef}>
        <div className="cursor-ring-inner"></div>
      </div>

      <div className="custom-cursor-dot" ref={cursorRef}></div>
    </>
  );
}

export default CustomCursor;
