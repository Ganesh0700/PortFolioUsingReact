import React from 'react';

const AnimatedBackground = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2rem]"
    >
      <div className="absolute inset-0 hero-gradient" />
      <span className="floating-orb left-[6%] top-[10%] h-40 w-40 bg-cyan-300/20" />
      <span className="floating-orb animation-delay-2 left-[60%] top-[6%] h-56 w-56 bg-cyan-400/15" />
      <span className="floating-orb animation-delay-4 right-[8%] bottom-[14%] h-48 w-48 bg-sky-300/15" />
      <span className="floating-grid absolute inset-0 opacity-40" />
    </div>
  );
};

export default AnimatedBackground;
