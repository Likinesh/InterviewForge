import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const MOVING_MAP = {
  TOP: "radial-gradient(28% 60% at 50% 0%, #ff2d78 0%, rgba(255,45,120,0) 100%)",
  LEFT: "radial-gradient(22% 52% at 0% 50%, #ff6b9d 0%, rgba(255,107,157,0) 100%)",
  BOTTOM: "radial-gradient(28% 60% at 50% 100%, #ff2d78 0%, rgba(255,45,120,0) 100%)",
  RIGHT: "radial-gradient(22% 52% at 100% 50%, #a855f7 0%, rgba(168,85,247,0) 100%)",
};

export function HoverBorderGradient({ children, onClick, className = "", duration = 1.6 }) {
  const [hovered, setHovered] = useState(false);
  const [dirIdx, setDirIdx] = useState(0);
  const dirs = ["TOP", "LEFT", "BOTTOM", "RIGHT"];

  useEffect(() => {
    if (hovered) return;
    const t = window.setInterval(() => setDirIdx((i) => (i + 1) % dirs.length), duration * 1000);
    return () => window.clearInterval(t);
  }, [hovered, duration]);

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`acet-hover-border ${className}`}
    >
      <motion.span
        className="acet-hover-border__ring"
        animate={{ background: MOVING_MAP[dirs[dirIdx]] }}
        transition={{ ease: "linear", duration }}
        aria-hidden="true"
      />
      <span className="acet-hover-border__inner">{children}</span>
    </button>
  );
}
