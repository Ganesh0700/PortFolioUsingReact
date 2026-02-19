import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import clsx from 'clsx';

const springConfig = { stiffness: 220, damping: 18, mass: 0.45 };

const MagneticButton = ({
  children,
  className,
  strength = 0.25,
  href,
  target,
  rel,
  onClick,
  ...props
}) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);
  const Comp = href ? motion.a : motion.button;

  const handleMove = (event) => {
    const current = ref.current;
    if (!current) {
      return;
    }

    const rect = current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distanceX = event.clientX - centerX;
    const distanceY = event.clientY - centerY;

    x.set(distanceX * strength);
    y.set(distanceY * strength);
  };

  const resetPosition = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <Comp
      ref={ref}
      href={href}
      type={href ? undefined : 'button'}
      target={target}
      rel={rel}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={resetPosition}
      style={{ x: springX, y: springY }}
      className={clsx(
        'inline-flex items-center justify-center gap-2 rounded-full border border-cyan-300/40 bg-cyan-300/10 px-7 py-3 font-semibold text-cyan-100 backdrop-blur-md transition-colors hover:bg-cyan-300/20',
        className
      )}
      {...props}
    >
      {children}
    </Comp>
  );
};

export default MagneticButton;
