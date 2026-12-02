// AnimatedNumber.jsx - Component
import React, { useEffect, useRef } from 'react';

export const AnimatedNumber = ({ value, suffix = '', duration = 2000, className = '' }) => {
  // Render the final fact on the server; only its appearance is animated.
  const numericValue = parseInt(value.toString().replace(/[^0-9]/g, ''));
  const countRef = useRef(null);
  useEffect(() => {
    const element = countRef.current;
    if (!element || !Number.isFinite(numericValue) || !('IntersectionObserver' in window) ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let animation;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      if (element.animate) animation = element.animate(
        [{ transform: 'translateY(4px)', opacity: 0.65 }, { transform: 'translateY(0)', opacity: 1 }],
        { duration: Math.min(duration, 600), easing: 'ease-out' }
      );
      observer.disconnect();
    });
    observer.observe(element);
    return () => { observer.disconnect(); animation?.cancel(); };
  }, [numericValue, duration]);

  // Format number with commas
  const formatNumber = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  return (
    <span ref={countRef} className={className}>
      {Number.isFinite(numericValue) ? formatNumber(numericValue) : value}{suffix}
    </span>
  );
};
