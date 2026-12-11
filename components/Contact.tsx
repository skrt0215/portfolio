"use client";

import { FiGithub, FiLinkedin, FiMail, FiDownload, FiArrowUpRight } from "react-icons/fi";
import { useAnimeScope } from "@/lib/anime";
import { profile } from "@/lib/content";
import { RESUME_PATH } from "@/lib/theme";
import SectionHead from "./SectionHead";

// One clear action (email), with everything else as quiet secondary links.
const Contact = () => {
  const ref = useAnimeScope<HTMLElement>();

  return (
    <section ref={ref} id="contact" className="section">
      <div className="site-container" style={{ maxWidth: "960px" }}>
        <SectionHead index={5} label="Contact" title="Let's build something that holds up">
          Open to conversations about software engineering, test automation, and full-stack roles. Email is the fastest
          way to reach me.
        </SectionHead>

        <div className="card contact-panel" data-reveal>
          <a href={`mailto:${profile.email}`} className="contact-email">
            {profile.email}
          </a>

          <div className="contact-actions">
            <a href={`mailto:${profile.email}`} className="btn btn-primary">
              <FiMail aria-hidden="true" /> Start a conversation
            </a>
            <ul className="contact-links">
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  <FiLinkedin aria-hidden="true" /> LinkedIn <FiArrowUpRight aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={profile.github} target="_blank" rel="noopener noreferrer">
                  <FiGithub aria-hidden="true" /> GitHub <FiArrowUpRight aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={RESUME_PATH} download>
                  <FiDownload aria-hidden="true" /> Resume (PDF)
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
