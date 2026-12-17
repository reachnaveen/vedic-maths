import React, { useState } from 'react';
import { motion } from 'framer-motion';

// Smooth mouse-tracking 3D tilt wrapper with subtle glossy highlight
export default function Card3D({ children, className = '', intensity = 8 }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * intensity * 2;
    const rx = (0.5 - py) * intensity * 2;
    setTilt({ rx, ry, gx: px * 100, gy: py * 100, hovered: true });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });
  };

  return (
    <div className="perspective-1200">
      <motion.div
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        animate={{
          rotateX: tilt.rx,
          rotateY: tilt.ry,
          scale: tilt.hovered ? 1.015 : 1
        }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        style={{ transformStyle: 'preserve-3d' }}
        className={`relative ${className}`}
      >
        {children}
        {tilt.hovered && (
          <div
            className="pointer-events-none absolute inset-0 rounded-3xl transition-opacity duration-200"
            style={{
              background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.28), transparent 58%)`
            }}
          />
        )}
      </motion.div>
    </div>
  );
}
