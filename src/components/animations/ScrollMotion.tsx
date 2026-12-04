"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const revealSelectors = [
  ".capability",
  ".workflow-preview",
  ".approach-list > li",
  ".leadership-list > li",
  ".office-panel",
  ".faq .split > div:last-child",
  ".detail-card",
  ".service-workstreams > article",
  ".service-first-release",
  ".page-index",
  ".page-intro-image",
  ".contact-form",
  ".contact-links a",
  ".footer-office",
].join(",");

export function ScrollMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(revealSelectors)
    );
    if (!elements.length) return;

    const groups = new Map<Element | null, HTMLElement[]>();

    for (const element of elements) {
      const parent = element.parentElement;
      const siblings = groups.get(parent) ?? [];
      siblings.push(element);
      groups.set(parent, siblings);
    }

    for (const siblings of groups.values()) {
      siblings.forEach((element, index) => {
        element.style.setProperty(
          "--reveal-delay",
          `${Math.min(index, 5) * 55}ms`
        );
      });
    }

    for (const element of elements) {
      element.classList.add("reveal-target");
      if (element.getBoundingClientRect().top < window.innerHeight * 0.92) {
        element.classList.add("is-revealed");
      }
    }

    document.documentElement.classList.add("motion-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }
    );

    for (const element of elements) {
      if (!element.classList.contains("is-revealed")) observer.observe(element);
    }

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("motion-ready");
      elements.forEach((element) => {
        element.classList.remove("reveal-target", "is-revealed");
        element.style.removeProperty("--reveal-delay");
      });
    };
  }, [pathname]);

  return null;
}
