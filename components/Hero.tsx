"use client";

import { Fragment } from "react";
import { FiGithub, FiLinkedin, FiMail, FiDownload, FiArrowDown } from "react-icons/fi";
import { useAnimeScope } from "@/lib/anime";
import { profile } from "@/lib/content";
import { RESUME_PATH } from "@/lib/theme";
import HeroTerminal from "./HeroTerminal";

const socialLinks = [
  { icon: FiGithub, href: profile.github, label: "GitHub" },
  { icon: FiLinkedin, href: profile.linkedin, label: "LinkedIn" },
  { icon: FiMail, href: `mailto:${profile.email}`, label: "Email" },
];

// The terminal is the hero's one big motion; the copy only fades up so the two don't compete.
const Hero = () => {
  const ref = useAnimeScope<HTMLElement>();

  return (
    <section ref={ref} id="home" className="hero">
      <div className="site-container hero-grid">
        <div className="hero-copy">
          <p className="hero-status" data-reveal="0">
            <span className="live-dot" aria-hidden="true" />
            <strong>
              {profile.currentRole.title} @ {profile.currentRole.company}
            </strong>
            <span className="hero-sep">·</span>
            {profile.location}
          </p>

          {/* Not animated: the name is the page's largest element, so it paints immediately instead of waiting for JS. */}
          <h1 className="hero-name">{profile.name}</h1>

          <p className="hero-roles" data-reveal="2">
            {profile.roles.map((role, i) => (
              <Fragment key={role}>
                {i > 0 && <span className="hero-sep">/</span>}
                <span>{role}</span>
              </Fragment>
            ))}
          </p>

          <p className="hero-tagline" data-reveal="3">
            {profile.tagline}
          </p>

          <div className="hero-ctas" data-reveal="4">
            <a href="#projects" className="btn btn-primary">
              View my work <FiArrowDown aria-hidden="true" />
            </a>
            <a href={RESUME_PATH} download className="btn btn-ghost">
              <FiDownload aria-hidden="true" /> Download resume
            </a>
          </div>

          <div className="hero-socials" data-reveal="5">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                className="icon-btn"
                aria-label={label}
                {...(label !== "Email" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <HeroTerminal />
      </div>
    </section>
  );
};

export default Hero;
