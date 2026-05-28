import { useState, useEffect, useRef, RefObject } from 'react';

/**
 * Custom hook that detects when an element enters the viewport.
 * Triggers only once and then stops observing.
 */
export function useInView<T extends HTMLElement>(options: IntersectionObserverInit = { threshold: 0.3 }): [RefObject<T | null>, boolean] {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<T>(null);
  const hasTriggeredRef = useRef(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || hasTriggeredRef.current) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !hasTriggeredRef.current) {
        setIsVisible(true);
        hasTriggeredRef.current = true;
        // Optimization: Unobserve as soon as it's triggered
        observer.unobserve(element);
      }
    }, options);

    observer.observe(element);

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, [options]);

  return [ref, isVisible];
}
