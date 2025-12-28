"use client";

import { useEffect, useState } from "react";

interface AnimatedHeartProps {
  percentage: number;
}

export function AnimatedHeart({ percentage }: AnimatedHeartProps) {
  const [fillPercentage, setFillPercentage] = useState(0);

  useEffect(() => {
    // Start animation with a short delay after the component is rendered
    const timer = setTimeout(() => {
      setFillPercentage(percentage);
    }, 100);
    return () => clearTimeout(timer);
  }, [percentage]);

  useEffect(() => {
    // Reset fill percentage to 0 when the component is shown for a new calculation
    setFillPercentage(0);
  }, []);

  const gradientId = "heart-fill-gradient";

  return (
    <div className="relative w-48 h-48 md:w-56 md:h-56">
      <svg
        viewBox="0 0 24 24"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="1" x2="0" y2="0">
            <stop
              offset={`${100 - fillPercentage}%`}
              stopColor="white"
              className="transition-all duration-[2000ms] ease-out"
            />
            <stop
              offset={`${100 - fillPercentage}%`}
              stopColor="hsl(var(--primary))"
              className="transition-all duration-[2000ms] ease-out"
            />
          </linearGradient>
        </defs>
        <path
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          fill={`url(#${gradientId})`}
          stroke="hsl(var(--primary))"
          strokeWidth="0.5"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-4xl md:text-5xl font-bold text-white" style={{textShadow: '0 2px 4px hsla(var(--primary), 0.5)'}}>
          {Math.round(fillPercentage)}%
        </span>
      </div>
    </div>
  );
}
