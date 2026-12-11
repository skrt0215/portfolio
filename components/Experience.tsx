"use client";

import { useState } from "react";
import { animate, onScroll } from "animejs";
import { HiChevronDown } from "react-icons/hi";
import { FiBriefcase, FiMapPin } from "react-icons/fi";
import { prefersReducedMotion, useAnimeScope } from "@/lib/anime";
import { education, experience } from "@/lib/content";
import SectionHead from "./SectionHead";

const Experience = () => {
  // Only the current role starts expanded; the rest open on demand.
  const [open, setOpen] = useState<Record<number, boolean>>({ 0: true });

  const ref = useAnimeScope<HTMLElement>((root, _scope, reduced) => {
    if (reduced) return;
    const timeline = root.querySelector<HTMLElement>(".timeline")!;

    // The rail fills as the 65% line of the viewport travels down the timeline.
    animate(root.querySelector(".timeline-progress")!, {
      scaleY: [0, 1],
      ease: "linear",
      autoplay: onScroll({ target: timeline, enter: "65% top", leave: "65% bottom", sync: 0.25 }),
    });

    // Each dot lights up as the rail reaches it, and dims again when scrolling back past it.
    root.querySelectorAll<HTMLElement>(".timeline-dot").forEach((dot) => {
      animate(dot.querySelector(".timeline-dot-core")!, {
        scale: [0, 1],
        ease: "outBack(2)",
        autoplay: onScroll({ target: dot, enter: "65% center", leave: "58% center", sync: true }),
      });
      animate(dot, {
        // Literal values because anime.js tweens between them; they match --border-strong and --pass.
        borderColor: ["rgba(255, 255, 255, 0.14)", "#3DDC84"],
        boxShadow: ["0 0 0 0 rgba(61, 220, 132, 0)", "0 0 0 5px rgba(61, 220, 132, 0.15)"],
        ease: "linear",
        autoplay: onScroll({ target: dot, enter: "65% center", leave: "58% center", sync: true }),
      });
    });
  });

  const toggle = (index: number) => {
    const panel = document.getElementById(`role-panel-${index}`);
    const next = !open[index];
    setOpen((prev) => ({ ...prev, [index]: next }));
    if (!panel) return;
    if (prefersReducedMotion()) {
      panel.style.height = next ? "auto" : "0px";
      panel.style.opacity = next ? "1" : "0";
      return;
    }
    const from = panel.offsetHeight;
    const to = next ? panel.scrollHeight : 0;
    animate(panel, {
      height: [from, to],
      opacity: next ? [0, 1] : [1, 0],
      duration: 420,
      ease: "outQuart",
      onComplete: () => {
        if (next) panel.style.height = "auto";
      },
    });
  };

  return (
    <section ref={ref} id="experience" className="section">
      <div className="site-container" style={{ maxWidth: "920px" }}>
        <SectionHead index={3} label="Experience" title="From operations to engineering">
          I spent four years inside the operation I later wrote software for. That&apos;s why it got used.
        </SectionHead>

        <div className="timeline">
          <span className="timeline-rail" aria-hidden="true" />
          <span className="timeline-progress" aria-hidden="true" />

          <ol className="timeline-list">
          {experience.map((role, i) => {
            const isOpen = !!open[i];
            return (
              <li key={`${role.title}-${role.company}`} className="timeline-item" data-reveal>
                <span className="timeline-dot" aria-hidden="true">
                  <span className="timeline-dot-core" />
                </span>
                <div className="card role-card">
                  <div className="role-top">
                    <div>
                      <h3 className="role-title">{role.title}</h3>
                      <p className="role-company">
                        <FiBriefcase aria-hidden="true" /> {role.company}
                        <span className="role-type">· {role.type}</span>
                      </p>
                    </div>
                    {role.badge === "Current" ? (
                      <span className="pill pill-live">
                        <span className="live-dot" aria-hidden="true" /> {role.badge}
                      </span>
                    ) : (
                      role.badge && <span className="pill">{role.badge}</span>
                    )}
                  </div>
                  <p className="role-meta">
                    <span>{role.period}</span>
                    <span>
                      <FiMapPin aria-hidden="true" /> {role.location}
                    </span>
                  </p>
                  <p className="role-summary">{role.summary}</p>

                  <div
                    id={`role-panel-${i}`}
                    className="role-panel"
                    style={{ height: i === 0 ? "auto" : 0, opacity: i === 0 ? 1 : 0 }}
                    inert={!isOpen}
                  >
                    <ul className="role-bullets">
                      {role.bullets.map((b) => (
                        <li key={b.slice(0, 32)}>{b}</li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    className="disclosure"
                    aria-expanded={isOpen}
                    aria-controls={`role-panel-${i}`}
                    onClick={() => toggle(i)}
                  >
                    {isOpen ? "Hide details" : "Show details"} <HiChevronDown aria-hidden="true" />
                  </button>
                </div>
              </li>
            );
          })}
          </ol>
        </div>

        <div className="card education-card" data-reveal>
          <div className="role-top">
            <div>
              <span className="eyebrow">Education</span>
              <h3 className="role-title">{education.degree}</h3>
              <p className="role-company">{education.school}</p>
            </div>
            <span className="pill">{education.period}</span>
          </div>
          <ul className="project-tags" style={{ marginTop: "18px" }} aria-label="Key coursework">
            {education.coursework.map((c) => (
              <li key={c} className="chip chip-muted">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Experience;
