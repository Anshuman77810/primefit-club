import React, { useEffect, useState, useRef } from 'react';

interface AnimatedCounterProps {
  value: string; // e.g. "45,000+"
  target: number; // e.g. 45000
}

export default function AnimatedCounter({ value, target }: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated) return;

    let start = 0;
    const duration = 1500; // 1.5 seconds
    const frameRate = 1000 / 60; // 60 FPS
    const totalFrames = Math.round(duration / frameRate);
    let frame = 0;

    const counter = setInterval(() => {
      frame++;
      // Custom easeOutExpo animation function
      const progress = 1 - Math.pow(2, -10 * (frame / totalFrames));
      const currentCount = Math.round(start + (target - start) * progress);
      
      setCount(currentCount);

      if (frame >= totalFrames) {
        clearInterval(counter);
        setCount(target);
      }
    }, frameRate);

    return () => clearInterval(counter);
  }, [hasAnimated, target]);

  // Format the display output to match initial designs (e.g. adding commas or suffixes)
  const formatValue = (num: number) => {
    if (value.includes(',')) {
      return num.toLocaleString() + (value.endsWith('+') ? '+' : '');
    }
    if (value.endsWith('+')) {
      return num + '+';
    }
    return num.toString();
  };

  return (
    <div ref={elementRef} className="tabular-nums font-mono">
      {hasAnimated ? formatValue(count) : '0'}
    </div>
  );
}
