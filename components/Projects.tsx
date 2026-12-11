"use client";

import { FiGithub, FiExternalLink, FiLock } from "react-icons/fi";
import { cascadeIn, useAnimeScope } from "@/lib/anime";
import { earlierProjects, featuredProjects, profile } from "@/lib/content";
import FlowDiagram from "./FlowDiagram";
import SectionHead from "./SectionHead";

const Projects = () => {
  const ref = useAnimeScope<HTMLElement>((root) => {
    root.querySelectorAll<HTMLElement>("[data-tags]").forEach((el) => cascadeIn(el, "[data-cascade]"));
  });

  return (
    <section ref={ref} id="projects" className="section">
      <div className="site-container">
        <SectionHead index={2} label="Work" title="Systems in production">
          Both are private, so here&apos;s how they work instead of a repo link.
        </SectionHead>

        <div className="projects-featured">
          {featuredProjects.map((project) => (
            <article key={project.title} className="card project-card" data-reveal>
              <header className="project-head">
                <div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-summary">{project.summary}</p>
                </div>
                <span className="pill">
                  <FiLock aria-hidden="true" /> {project.status}
                </span>
              </header>

              {project.flow && (
                <div className="project-flow">
                  <FlowDiagram flow={project.flow} />
                  <p className="flow-hint" aria-hidden="true">
                    ← swipe to see the full diagram →
                  </p>
                </div>
              )}

              {project.story && (
                <dl className="project-story">
                  <div>
                    <dt>Problem</dt>
                    <dd>{project.story.problem}</dd>
                  </div>
                  <div>
                    <dt>What I built</dt>
                    <dd>{project.story.built}</dd>
                  </div>
                  <div className="is-result">
                    <dt>Result</dt>
                    <dd>{project.story.result}</dd>
                  </div>
                </dl>
              )}

              <dl className="project-metrics">
                {project.metrics.map((m) => (
                  <div key={m.label} className="project-metric">
                    <dt>{m.label}</dt>
                    <dd>{m.value}</dd>
                  </div>
                ))}
              </dl>

              <ul className="project-tags" data-tags aria-label={`${project.title} tech stack`}>
                {project.tags.map((tag) => (
                  <li key={tag} className="chip chip-muted" data-cascade>
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <h3 className="projects-subhead" data-reveal>
          Earlier work
        </h3>
        <div className="projects-earlier">
          {earlierProjects.map((project, i) => (
            <article key={project.title} className="card card-lift project-mini" data-reveal={i}>
              <div className="project-mini-top">
                <h4>{project.title}</h4>
                {project.metrics[0] && <span className="project-mini-metric">{project.metrics[0].value}</span>}
              </div>
              <p className="project-desc">{project.description}</p>
              <ul className="project-tags" aria-label={`${project.title} tech stack`}>
                {project.tags.map((tag) => (
                  <li key={tag} className="chip chip-muted">
                    {tag}
                  </li>
                ))}
              </ul>
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
                  <FiGithub aria-hidden="true" /> View on GitHub
                </a>
              )}
            </article>
          ))}
        </div>

        <div style={{ marginTop: "48px" }} data-reveal>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <FiGithub aria-hidden="true" /> More on GitHub <FiExternalLink aria-hidden="true" style={{ opacity: 0.7 }} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
