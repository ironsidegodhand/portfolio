'use client';

import { CSSProperties, ReactNode, useEffect, useRef, useState } from 'react';

type ScrollRevealProps = Readonly<{
  children: ReactNode;
  delay?: number;
}>;

export default function ScrollReveal({ children, delay = 0 }: ScrollRevealProps) {
  const [visible, setVisible] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element || !('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -40px' });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const style = { '--reveal-delay': `${delay}ms` } as CSSProperties;

  return (
    <div ref={elementRef} className={`scroll-reveal ${visible ? 'is-visible' : ''}`} style={style}>
      {children}
    </div>
  );
}
