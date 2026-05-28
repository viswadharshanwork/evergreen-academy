import { useState, useEffect, useRef } from 'react';

/**
 * Custom hook that counts up from 0 to a target number.
 * @param end - The final value to count to.
 * @param duration - Animation duration in milliseconds.
 * @param trigger - Boolean to start the animation.
 */
export function useCountUp(end: number, duration: number = 2000, trigger: boolean = false) {
  const [count, setCount] = useState(0);
  const hasStartedRef = useRef(false);

  useEffect(() => {
    if (!trigger || hasStartedRef.current) return;
    
    hasStartedRef.current = true;
    let startTime: number | null = null;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // easeOutQuart: 1 - (1 - x)^4
      const easedProgress = 1 - Math.pow(1 - progress, 4);
      
      const currentCount = Math.floor(easedProgress * end);
      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(animate);
  }, [end, duration, trigger]);

  return count;
}
