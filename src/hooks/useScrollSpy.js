import { useEffect, useState, useRef } from 'react';

const useScrollSpy = (sectionIds) => {
  const [activeSection, setActiveSection] = useState(null);
  const observer = useRef(null);

  useEffect(() => {
    observer.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-50% 0px -50% 0px',
      }
    );

    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    sections.forEach((section) => observer.current.observe(section));

    return () => {
      sections.forEach((section) => observer.current.unobserve(section));
    };
  }, [sectionIds]);

  return activeSection;
};

export default useScrollSpy;