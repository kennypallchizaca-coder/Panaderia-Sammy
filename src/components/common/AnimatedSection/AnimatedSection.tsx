import React, { useRef } from 'react';
import { useIntersectionObserver } from '../../../hooks/useIntersectionObserver';
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion';

interface AnimatedSectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
}

const AnimatedSection: React.FC<AnimatedSectionProps> = ({ children, id, className = '' }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useIntersectionObserver(sectionRef);
  const prefersReducedMotion = usePrefersReducedMotion();

  // If the user prefers reduced motion, we don't apply the 'in-view' class
  // or any other animation-triggering classes at the React level.
  const activeClass = inView && !prefersReducedMotion ? 'in-view' : '';

  return (
    <section 
      id={id} 
      ref={sectionRef} 
      className={`${className} ${activeClass}`}
    >
      {children}
    </section>
  );
};

export default AnimatedSection;
