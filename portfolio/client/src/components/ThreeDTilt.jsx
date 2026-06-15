import React, { useRef } from "react";

const ThreeDTilt = ({ children, className = "", scale = 1.03, max = 12, speed = 400, style = {}, ...props }) => {
  const containerRef = useRef(null);
  const glareRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = containerRef.current;
    const glare = glareRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; // x position inside element
    const y = e.clientY - rect.top;  // y position inside element

    const width = rect.width;
    const height = rect.height;

    // Calculate normalized cursor position from -0.5 to 0.5
    const xc = (x - width / 2) / (width / 2);
    const yc = (y - height / 2) / (height / 2);

    // Calculate rotations based on maximum tilt
    const rotateX = -yc * max;
    const rotateY = xc * max;

    // Direct DOM manipulation for maximum performance (no React state lag)
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${scale}, ${scale}, ${scale})`;
    card.style.transition = `transform 0.1s ease-out`;

    // Update glare overlay positioning
    if (glare) {
      const glareX = (x / width) * 100;
      const glareY = (y / height) * 100;
      glare.style.opacity = "0.15";
      glare.style.background = `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.4) 0%, transparent 75%)`;
      glare.style.transition = `opacity 0.1s ease-out`;
    }

    if (props.onMouseMove) {
      props.onMouseMove(e);
    }
  };

  const handleMouseLeave = (e) => {
    const card = containerRef.current;
    const glare = glareRef.current;
    if (!card) return;

    // Reset card transformations smoothly
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    card.style.transition = `transform ${speed}ms cubic-bezier(0.25, 1, 0.5, 1)`;

    // Hide glare
    if (glare) {
      glare.style.opacity = "0";
      glare.style.transition = `opacity ${speed}ms cubic-bezier(0.25, 1, 0.5, 1)`;
    }

    if (props.onMouseLeave) {
      props.onMouseLeave(e);
    }
  };

  return (
    <div
      ref={containerRef}
      className={`threed-tilt-container ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        position: "relative",
        transformStyle: "preserve-3d",
        transition: "transform 0.2s ease",
        ...style,
      }}
      {...props}
    >
      {/* Glare overlay */}
      <div
        ref={glareRef}
        className="threed-tilt-glare"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          borderRadius: "inherit",
          zIndex: 99,
          opacity: 0,
        }}
      />
      {children}
    </div>
  );
};

export default ThreeDTilt;
