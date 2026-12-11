"use client";

import { useEffect, useRef, useState } from "react";
import { animate, createScope, onScroll, stagger, utils } from "animejs";
import { HiMenu, HiX } from "react-icons/hi";
import { prefersReducedMotion } from "@/lib/anime";
import { navItems } from "@/lib/content";

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");
  const navRef = useRef<HTMLElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const menuMounted = useRef(false);

  // Scroll progress bar, nav background, and the section currently in view.
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const scope = createScope({ root: nav }).add(() => {
      animate(".scroll-progress", {
        scaleX: [0, 1],
        ease: "linear",
        autoplay: onScroll({ target: document.body, enter: "top top", leave: "bottom bottom", sync: true }),
      });
    });

    // The observer band below sits 45-50% down the viewport. On tall screens the last section can't scroll
    // its top that far, so at the very bottom of the page mark the last nav item active directly.
    const lastHref = navItems[navItems.length - 1].href;
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) setActive(lastHref);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    const sections = ["home", ...navItems.map((n) => n.href.slice(1))]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id === "home" ? "" : `#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));

    return () => {
      scope.revert();
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  // Slide the underline to the active link.
  useEffect(() => {
    const indicator = indicatorRef.current;
    const links = linksRef.current;
    if (!indicator || !links) return;

    const place = (animated: boolean) => {
      const link = active ? links.querySelector<HTMLElement>(`[data-href="${active}"]`) : null;
      const props: Record<string, number> = link
        ? { x: link.offsetLeft + 14, width: link.offsetWidth - 28, opacity: 1 }
        : { opacity: 0 };
      if (animated && !prefersReducedMotion()) {
        animate(indicator, { ...props, duration: 550, ease: "outExpo" });
      } else {
        utils.set(indicator, props);
      }
    };

    place(true);
    const onResize = () => place(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [active]);

  // Mobile menu open/close.
  useEffect(() => {
    const panel = panelRef.current;
    const backdrop = backdropRef.current;
    if (!panel || !backdrop) return;
    if (!menuMounted.current) {
      menuMounted.current = true;
      return;
    }
    const items = panel.querySelectorAll<HTMLElement>("[data-menu-item]");
    if (prefersReducedMotion()) {
      utils.set([panel, backdrop], { opacity: menuOpen ? 1 : 0 });
      utils.set(items, { opacity: 1 });
      return;
    }
    if (menuOpen) {
      animate(backdrop, { opacity: [0, 1], duration: 250, ease: "outQuad" });
      animate(panel, { opacity: [0, 1], y: [-14, 0], scale: [0.97, 1], duration: 380, ease: "outExpo" });
      animate(items, { opacity: [0, 1], x: [10, 0], duration: 360, delay: stagger(40, { start: 60 }), ease: "outQuart" });
    } else {
      animate(backdrop, { opacity: 0, duration: 200, ease: "outQuad" });
      animate(panel, { opacity: 0, y: -10, duration: 200, ease: "inQuad" });
    }
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <nav ref={navRef} className={`site-nav${scrolled ? " is-scrolled" : ""}`} aria-label="Main">
        <div className="site-container">
          <div className="nav-inner">
            <a href="#home" className="nav-logo" aria-label="Back to top">
              SK<span>.</span>
            </a>

            <div ref={linksRef} className="hidden md:flex nav-links">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  data-href={item.href}
                  className="nav-link"
                  aria-current={active === item.href ? "true" : undefined}
                >
                  {item.name}
                </a>
              ))}
              <span ref={indicatorRef} className="nav-indicator" aria-hidden="true" />
              <a href="#contact" className="btn btn-primary btn-sm" style={{ marginLeft: "12px" }}>
                Let&apos;s talk
              </a>
            </div>

            <button
              type="button"
              className="md:hidden nav-toggle"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              {menuOpen ? <HiX /> : <HiMenu />}
            </button>
          </div>
        </div>
        <span className="scroll-progress" aria-hidden="true" />
      </nav>

      <div className={`md:hidden mobile-menu${menuOpen ? " is-open" : ""}`}>
        <div ref={backdropRef} className="mobile-backdrop" onClick={() => setMenuOpen(false)} />
        <div ref={panelRef} id="mobile-menu" className="mobile-panel" inert={!menuOpen}>
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="mobile-link"
              data-menu-item
              aria-current={active === item.href ? "true" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.name}
            </a>
          ))}
          <a href="#contact" className="btn btn-primary" data-menu-item onClick={() => setMenuOpen(false)} style={{ marginTop: "8px" }}>
            Let&apos;s talk
          </a>
        </div>
      </div>
    </>
  );
};

export default Navigation;
