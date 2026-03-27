import { useEffect, useState, type RefObject } from 'react';

export const useIntersectionObserver = (
  elementRef: RefObject<Element | null>,
  options: IntersectionObserverInit = { root: null, rootMargin: '0px', threshold: 0.15 }
) => {
  const [isIntersecting, setIsIntersecting] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsIntersecting(true);
        observer.unobserve(element);
      }
    }, options);

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [elementRef, options]);

  return isIntersecting;
};
