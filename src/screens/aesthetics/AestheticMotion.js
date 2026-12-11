"use client";

import { useEffect, useRef } from "react";
import styles from "./aesthetics.module.css";

export default function AestheticMotion({ children, contentKey }) {
  const root = useRef(null);
  useEffect(() => {
    const elements = [...root.current.querySelectorAll("[data-aesthetic-reveal]")];
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const activeTab = root.current.querySelector('[aria-label="Aesthetic treatments"] [aria-current="page"]');
    if (activeTab && window.matchMedia("(max-width: 767px)").matches) {
      const menu = activeTab.parentElement;
      menu.scrollLeft = Math.max(0, activeTab.offsetLeft - menu.offsetLeft - (menu.clientWidth - activeTab.offsetWidth) / 2);
    }
    if (!("IntersectionObserver" in window)) return;
    const animations = new Map();
    const accordions = new Map();
    const show = element => {
      element.removeAttribute("data-reveal-pending");
      animations.get(element)?.cancel();
      animations.delete(element);
    };
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const element = entry.target;
          show(element);
          if (!preference.matches && element.animate) {
            const direction = element.dataset.revealDirection;
            const from = direction === "left" ? "translateX(-32px)" : direction === "right" ? "translateX(32px)" : "translateY(28px)";
            const animation = element.animate([
              { opacity: element.hasAttribute("data-reveal-priority") ? 1 : 0, transform: from },
              { opacity: 1, transform: "translate(0, 0)" },
            ], { duration: 900, delay: Number(element.dataset.revealDelay || 0), easing: "cubic-bezier(.25,.46,.45,.94)", fill: "backwards" });
            animations.set(element, animation);
            animation.onfinish = () => animations.delete(element);
          }
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px 24px 0px" });
    // Measure together before changing styles: alternating layout reads and
    // writes forces a separate synchronous style/layout pass for each card.
    const offscreen = elements.map(element => element.getBoundingClientRect().top > window.innerHeight);
    elements.forEach((element, index) => {
      // Initial HTML is always visible; only offscreen content is enhanced.
      if (!preference.matches && offscreen[index]) element.dataset.revealPending = "true";
      observer.observe(element);
    });
    const revealOnFocus = event => {
      const element = event.target.closest("[data-aesthetic-reveal]");
      if (element) show(element);
    };
    const finishAccordion = details => {
      const active = accordions.get(details);
      if (!active) return;
      active.animation.cancel();
      details.open = active.opening;
      details.style.overflow = "";
      delete details.dataset.closing;
      accordions.delete(details);
    };
    const toggleAccordion = event => {
      const summary = event.target.closest("summary");
      const details = summary?.parentElement;
      if (!details?.hasAttribute("data-aesthetic-accordion") || preference.matches || !details.animate) return;
      event.preventDefault();
      const opening = accordions.has(details) ? !accordions.get(details).opening : !details.open;
      const height = details.getBoundingClientRect().height;
      finishAccordion(details);
      details.open = true;
      const expandedHeight = details.getBoundingClientRect().height;
      const collapsedHeight = summary.getBoundingClientRect().height;
      details.style.overflow = "hidden";
      details.dataset.closing = String(!opening);
      const animation = details.animate([{ height: `${height}px` }, { height: `${opening ? expandedHeight : collapsedHeight}px` }], { duration: 320, easing: "cubic-bezier(.25,.46,.45,.94)" });
      accordions.set(details, { animation, opening });
      animation.onfinish = () => finishAccordion(details);
    };
    const onPreferenceChange = () => {
      if (preference.matches) {
        elements.forEach(show);
        [...accordions.keys()].forEach(finishAccordion);
      }
    };
    const current = root.current;
    current.addEventListener("focusin", revealOnFocus);
    current.addEventListener("click", toggleAccordion);
    preference.addEventListener?.("change", onPreferenceChange);
    return () => {
      observer.disconnect();
      elements.forEach(show);
      [...accordions.keys()].forEach(finishAccordion);
      current.removeEventListener("focusin", revealOnFocus);
      current.removeEventListener("click", toggleAccordion);
      preference.removeEventListener?.("change", onPreferenceChange);
    };
  }, [contentKey]);

  return <div ref={root} className={styles.page}>{children}</div>;
}
