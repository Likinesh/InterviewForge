import { useState } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";

export function CardSpotlight({
  children,
  radius = 220,
  color = "rgba(255, 45, 120, 0.16)",
  className = "",
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [hovering, setHovering] = useState(false);
  const background = useMotionTemplate`radial-gradient(${radius}px circle at ${mouseX}px ${mouseY}px, ${color}, transparent 80%)`;

  return (
    <div
      className={`acet-card-spotlight ${className}`}
      onMouseMove={(e) => {
        const { left, top } = e.currentTarget.getBoundingClientRect();
        mouseX.set(e.clientX - left);
        mouseY.set(e.clientY - top);
      }}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <motion.div
        className="acet-card-spotlight__glow"
        style={{ background, opacity: hovering ? 1 : 0 }}
        aria-hidden="true"
      />
      <div className="acet-card-spotlight__content">{children}</div>
    </div>
  );
}
