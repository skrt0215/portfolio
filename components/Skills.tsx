"use client";

import { cascadeIn, useAnimeScope } from "@/lib/anime";
import { certifications, currentlyLearning, skillGroups } from "@/lib/content";
import SectionHead from "./SectionHead";

const Skills = () => {
  const ref = useAnimeScope<HTMLElement>((root) => {
    root.querySelectorAll<HTMLElement>("[data-chips]").forEach((el) => cascadeIn(el, "[data-cascade]"));
  });

  return (
    <section ref={ref} id="skills" className="section">
      <div className="site-container">
        <SectionHead index={4} label="Skills" title="What I build and test with" />

        <div className="skills-grid">
          {skillGroups.map((group, i) => {
            const featured = "featured" in group && group.featured;
            return (
              <div key={group.title} className={`card skill-card${featured ? " skill-card-featured" : ""}`} data-reveal={i % 3}>
                <div className="skill-card-head">
                  <h3>{group.title}</h3>
                  {featured && <span className="pill pill-accent">Day to day</span>}
                </div>
                <ul className="project-tags" data-chips>
                  {group.skills.map((skill) => (
                    <li key={skill} className="chip" data-cascade>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="skills-footer">
          <div className="card skill-card" data-reveal>
            <div className="skill-card-head">
              <h3>Currently learning</h3>
            </div>
            <ul className="project-tags">
              {currentlyLearning.map((item) => (
                <li key={item} className="chip chip-learning">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="card skill-card" data-reveal="1">
            <div className="skill-card-head">
              <h3>Certifications &amp; training</h3>
            </div>
            <ul className="project-tags">
              {certifications.map((cert) => (
                <li key={cert.name} className="chip">
                  {cert.name} <span style={{ color: "var(--text-2)" }}>· {cert.subtitle}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
