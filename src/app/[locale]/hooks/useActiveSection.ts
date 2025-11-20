import { useState, useEffect, useRef } from 'react';

export default function useActiveSection(
  sectionIds: string[],
  isClickScrolling = false
): string {
  const [activeSection, setActiveSection] = useState('home');
  const observer = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    if (isClickScrolling) return;

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      const entry = entries.find(e => e.isIntersecting);
      setActiveSection(entry?.target.id || 'home');
    };

    observer.current?.disconnect();
    observer.current = new IntersectionObserver(handleIntersect, {
      rootMargin: '-30% 0px -30% 0px',
    });

    sectionIds.forEach(id => {
      const element = document.getElementById(id);
      if (element) {
        observer.current?.observe(element);
      }
    });

    return () => observer.current?.disconnect();
  }, [sectionIds, isClickScrolling]);

  return activeSection;
}