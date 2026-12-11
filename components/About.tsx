"use client";

import Image from "next/image";
import { animate, onScroll } from "animejs";
import { FiCheckSquare, FiLayers, FiCpu } from "react-icons/fi";
import type { IconType } from "react-icons";
import { useAnimeScope, whenPassed } from "@/lib/anime";
import { about, profile } from "@/lib/content";
import SectionHead from "./SectionHead";

const highlightIcons: Record<string, IconType> = { test: FiCheckSquare, stack: FiLayers, ai: FiCpu };

const About = () => {
  const ref = useAnimeScope<HTMLElement>((root, _scope, reduced) => {
    if (reduced) return;
    root.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
      const target = Number(el.dataset.count);
      const counter = { value: 0 };
      el.textContent = "0";
      let cancelPassed = () => {};
      const anim = animate(counter, {
        value: target,
        duration: 1800,
        ease: "outExpo",
        onBegin: () => cancelPassed(),
        onUpdate: () => {
          el.textContent = String(Math.round(counter.value));
        },
        autoplay: onScroll({ target: el, enter: "92% top", repeat: false, sync: "play" }),
      });
      // Already scrolled past: show the final number instead of a 0 that never counts up.
      cancelPassed = whenPassed(el, () => {
        anim.revert();
        el.textContent = String(target);
      });
    });
  });

  return (
    <section ref={ref} id="about" className="section">
      <div className="site-container">
        <SectionHead index={1} label="About" title="Who I am" />

        <div className="about-grid">
          <div className="card about-card" data-reveal="1">
            <div className="about-photo">
              <Image
                src="/headshot.png"
                alt={profile.name}
                fill
                sizes="168px"
                style={{ objectFit: "cover", objectPosition: "center 20%", transform: "scale(1.8)" }}
              />
            </div>
            <p className="about-name">{profile.name}</p>
            <p className="about-role">
              {profile.currentRole.title} · {profile.currentRole.company}
            </p>
            <div className="about-stats">
              {about.stats.map((stat) => (
                <div key={stat.label} className="about-stat">
                  <p className="about-stat-value">
                    <span data-count={stat.value}>{stat.value}</span>
                    {stat.suffix}
                  </p>
                  <p className="about-stat-label">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="about-copy">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="about-text" data-reveal="1">
                {p}
              </p>
            ))}

            <blockquote className="about-quote" data-reveal="2">
              {about.pullQuote}
            </blockquote>

            <div className="about-highlights">
              {about.highlights.map((h, i) => {
                const Icon = highlightIcons[h.icon];
                return (
                  <div key={h.title} className="card card-lift about-highlight" data-reveal={3 + i}>
                    <span className="icon-tile" aria-hidden="true">
                      <Icon />
                    </span>
                    <h3>{h.title}</h3>
                    <p>{h.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
