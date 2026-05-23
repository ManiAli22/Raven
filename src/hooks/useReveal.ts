import { useEffect } from "react";

export function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -60px 0px",
      }
    );

    // Dynamic delay mapping for elements inside .stagger-group containers
    const staggerGroups = document.querySelectorAll(".stagger-group");
    staggerGroups.forEach((group) => {
      const items = group.querySelectorAll(".reveal");
      items.forEach((item, index) => {
        (item as HTMLElement).style.transitionDelay = `${index * 0.08}s`;
      });
    });

    // Observe all elements marked with the .reveal class
    const revealables = document.querySelectorAll(".reveal");
    revealables.forEach((el) => {
      observer.observe(el);
    });

    // Repeat observation checks occasionally as DOM might render dynamically
    const timeoutId = setTimeout(() => {
      document.querySelectorAll(".reveal:not(.visible)").forEach((el) => {
        observer.observe(el);
      });
    }, 100);

    return () => {
      clearTimeout(timeoutId);
      observer.disconnect();
    };
  }, []);
}
