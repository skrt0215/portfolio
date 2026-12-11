"use client";

import { createTimeline, utils } from "animejs";
import { useAnimeScope } from "@/lib/anime";
import { profile } from "@/lib/content";

type Line =
  | { kind: "cmd"; text: string }
  | { kind: "out"; text: string; tone?: "dim" | "pass" }
  | { kind: "test"; text: string; ms: string }
  | { kind: "prompt" };

// An illustrative session, not real output. It restates the hero copy in the shape of the work.
const LINES: Line[] = [
  { kind: "cmd", text: "whoami" },
  { kind: "out", text: `${profile.name} · ${profile.roles.join(" · ")}` },
  { kind: "cmd", text: "cat now.txt" },
  { kind: "out", text: `${profile.currentRole.title} @ ${profile.currentRole.company} · ${profile.location}` },
  { kind: "out", text: "Playwright + Cucumber + TypeScript", tone: "dim" },
  { kind: "cmd", text: "npx playwright test" },
  { kind: "out", text: "Running 3 tests using 1 worker", tone: "dim" },
  { kind: "test", text: "ships software that holds up in production", ms: "412ms" },
  { kind: "test", text: "builds the tooling that proves it does", ms: "388ms" },
  { kind: "test", text: "works for the people relying on it", ms: "296ms" },
  { kind: "out", text: "3 passed (1.1s)", tone: "pass" },
  { kind: "prompt" },
];

const Prompt = () => (
  <>
    <span className="term-path">~/steven</span> <span className="term-prompt">❯</span>{" "}
  </>
);

const HeroTerminal = () => {
  const ref = useAnimeScope<HTMLDivElement>(
    (root, _scope, reduced) => {
      const lines = Array.from(root.querySelectorAll<HTMLElement>(".term-line"));
      if (reduced) {
        utils.set(lines, { opacity: 1 });
        return;
      }

      const cmds = root.querySelectorAll<HTMLElement>(".term-cmd");
      utils.set(cmds, { width: "0ch" });

      const tl = createTimeline({ delay: 700, defaults: { ease: "outQuad" } });

      lines.forEach((line) => {
        const kind = line.dataset.kind;
        if (kind === "cmd") {
          const cmd = line.querySelector<HTMLElement>(".term-cmd")!;
          const length = (cmd.dataset.text ?? "").length;
          tl.call(() => line.classList.add("is-typing"))
            .set(line, { opacity: 1 })
            .add(cmd, { width: `${length}ch`, duration: length * 62, ease: "linear", modifier: Math.round }, "+=320")
            .call(() => line.classList.remove("is-typing"), "+=260");
        } else if (kind === "test") {
          tl.add(line, { opacity: [0, 1], x: [-6, 0], duration: 220 }, "+=300");
        } else if (kind === "prompt") {
          tl.set(line, { opacity: 1 }, "+=200");
        } else {
          tl.add(line, { opacity: [0, 1], duration: 180 }, "+=90");
        }
      });
    },
    { reveal: false },
  );

  return (
    <div ref={ref} className="terminal" aria-hidden="true" data-reveal="3">
      <div className="terminal-bar">
        <span className="terminal-dot" style={{ background: "#FF5F57" }} />
        <span className="terminal-dot" style={{ background: "#FEBC2E" }} />
        <span className="terminal-dot" style={{ background: "#28C840" }} />
        <span className="terminal-title">steven@portfolio: ~</span>
      </div>
      <div className="terminal-body">
        {LINES.map((line, i) => {
          if (line.kind === "cmd") {
            return (
              <div key={i} className="term-line" data-kind="cmd">
                <Prompt />
                <span className="term-cmd" data-text={line.text}>
                  {line.text}
                </span>
                <span className="term-cursor" />
              </div>
            );
          }
          if (line.kind === "test") {
            return (
              <div key={i} className="term-line" data-kind="test">
                {"  "}
                <span className="term-pass">✓</span> <span className="term-out">{line.text}</span>{" "}
                <span className="term-dim">({line.ms})</span>
              </div>
            );
          }
          if (line.kind === "prompt") {
            return (
              <div key={i} className="term-line is-last" data-kind="prompt">
                <Prompt />
                <span className="term-cursor" />
              </div>
            );
          }
          return (
            <div
              key={i}
              className={`term-line ${line.tone === "pass" ? "term-pass" : line.tone === "dim" ? "term-dim" : "term-out"}`}
              data-kind="out"
              style={line.tone === "pass" ? { marginTop: "6px", fontWeight: 600 } : undefined}
            >
              {line.text}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HeroTerminal;
