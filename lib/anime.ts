"use client";

import { useEffect, useRef } from "react";
import { animate, createScope, onScroll, stagger, utils, type Scope } from "animejs";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Elements the visitor has already scrolled past ----------
   anime's onScroll only fires when an element moves *into* view. One that already sits above the
   viewport (a deep link like /#contact, or a scroll position restored on reload) never enters, so it
   would stay at opacity 0. Anything registered here is shown as soon as it is found above the viewport. */
const pending = new Map<Element, () => void>();
let listening = false;

function checkPassed() {
  pending.forEach((show, el) => {
    if (!el.isConnected) {
      pending.delete(el);
    } else if (el.getBoundingClientRect().bottom <= 0) {
      pending.delete(el);
      show();
    }
  });
  if (!pending.size && listening) {
    window.removeEventListener("scroll", checkPassed);
    listening = false;
  }
}

/**
 * Calls `show` once if `el` is, or later turns out to be, above the viewport before its scroll
 * animation has started. Returns a function that cancels the check (call it when the animation begins).
 */
export function whenPassed(el: Element, show: () => void) {
  pending.set(el, show);
  if (!listening) {
    window.addEventListener("scroll", checkPassed, { passive: true });
    listening = true;
  }
  checkPassed();
  return () => {
    pending.delete(el);
  };
}

/** Removes anime's inline styles from an element so the stylesheet decides how it looks. */
const clearInline = (el: HTMLElement) => {
  el.style.removeProperty("opacity");
  el.style.removeProperty("transform");
  el.style.removeProperty("translate");
  el.style.removeProperty("scale");
};

/**
 * Fades and lifts every `[data-reveal]` element under `root` as it scrolls into view.
 * `data-reveal="2"` staggers that element by 2 steps relative to its neighbours.
 * Must run inside a Scope so the animations and scroll observers are reverted on unmount.
 */
export function revealIn(root: HTMLElement) {
  const items = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
  if (!items.length) return;

  if (prefersReducedMotion()) {
    utils.set(items, { opacity: 1 });
    return;
  }

  items.forEach((el) => {
    const step = Number(el.dataset.reveal) || 0;
    let cancelPassed = () => {};
    const anim = animate(el, {
      opacity: [0, 1],
      y: [22, 0],
      duration: 750,
      delay: step * 90,
      ease: "outQuart",
      autoplay: onScroll({ target: el, enter: "92% top", repeat: false, sync: "play" }),
      onBegin: () => cancelPassed(),
      // Hand the element back to CSS once revealed, so hover transforms in stylesheets work again.
      onComplete: (a) => {
        el.classList.add("is-revealed");
        utils.cleanInlineStyles(a);
      },
    });
    cancelPassed = whenPassed(el, () => {
      anim.revert();
      clearInline(el);
      el.classList.add("is-revealed");
    });
  });
}

/** Staggers a set of small items (chips, tags) in once their container enters the viewport. */
export function cascadeIn(container: HTMLElement, selector: string) {
  const items = Array.from(container.querySelectorAll<HTMLElement>(selector));
  if (!items.length) return;
  if (prefersReducedMotion()) {
    utils.set(items, { opacity: 1 });
    return;
  }
  let cancelPassed = () => {};
  const anim = animate(items, {
    opacity: [0, 1],
    scale: [0.85, 1],
    y: [8, 0],
    duration: 500,
    delay: stagger(35),
    ease: "outBack(1.4)",
    autoplay: onScroll({ target: container, enter: "88% top", repeat: false, sync: "play" }),
    onBegin: () => cancelPassed(),
  });
  cancelPassed = whenPassed(container, () => {
    anim.revert();
    items.forEach((item) => {
      clearInline(item);
      item.style.opacity = "1";
    });
  });
}

/**
 * Creates an anime.js Scope rooted at the returned ref and runs `setup` inside it once on mount.
 * Everything created inside (animations, timelines, scroll observers, text splits) is reverted on unmount.
 * By default it also runs `revealIn` on the root.
 */
export function useAnimeScope<T extends HTMLElement>(
  setup?: (root: T, scope: Scope, reduced: boolean) => void | (() => void),
  options: { reveal?: boolean } = {},
) {
  const ref = useRef<T>(null);
  const reveal = options.reveal ?? true;
  // The setup callback is read once at mount; sections pass module-level data only.
  const setupRef = useRef(setup);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    // Tells the inline fallback script in app/layout.tsx that animations are running, so it must not unhide content.
    document.documentElement.classList.add("anime-ready");
    const reduced = prefersReducedMotion();
    const scope = createScope({ root }).add((self) => {
      if (reveal) revealIn(root);
      return setupRef.current?.(root, self as Scope, reduced);
    });
    return () => scope.revert();
  }, [reveal]);

  return ref;
}
