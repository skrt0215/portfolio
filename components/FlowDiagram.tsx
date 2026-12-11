"use client";

import { animate, createDrawable, createMotionPath, createTimeline, onScroll, stagger, utils } from "animejs";
import { useAnimeScope, whenPassed } from "@/lib/anime";
import type { FlowNode, FlowSpec, FlowTone } from "@/lib/content";

const TONES: Record<FlowTone, { stroke: string; fill: string; label: string; dashed?: boolean }> = {
  source: { stroke: "rgba(255, 193, 90, 0.45)", fill: "rgba(245, 165, 36, 0.08)", label: "#E6EAE5" },
  muted: { stroke: "rgba(255, 255, 255, 0.18)", fill: "rgba(255, 255, 255, 0.02)", label: "#A0A8A2", dashed: true },
  core: { stroke: "#FFC15A", fill: "rgba(245, 165, 36, 0.18)", label: "#E6EAE5" },
  store: { stroke: "#4FB3A9", fill: "rgba(79, 179, 169, 0.12)", label: "#E6EAE5" },
  out: { stroke: "#3DDC84", fill: "rgba(61, 220, 132, 0.12)", label: "#E6EAE5" },
  ai: { stroke: "#A78BFA", fill: "rgba(167, 139, 250, 0.14)", label: "#E6EAE5" },
  warn: { stroke: "#F07A5A", fill: "rgba(240, 122, 90, 0.12)", label: "#E6EAE5" },
};

const PACKET_COLORS = { default: "#FFD08A", warn: "#F07A5A", muted: "#7F8882" } as const;
const NODE_BASE = "#121814";

/** Cubic connector between two nodes: horizontal when `b` sits to the right of `a`, vertical otherwise. */
function connect(a: FlowNode, b: FlowNode) {
  if (b.x >= a.x + a.w - 1) {
    const x1 = a.x + a.w;
    const y1 = a.y + a.h / 2;
    const x2 = b.x;
    const y2 = b.y + b.h / 2;
    const dx = (x2 - x1) / 2;
    return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
  }
  const down = b.y > a.y;
  const x1 = a.x + a.w / 2;
  const y1 = down ? a.y + a.h : a.y;
  const x2 = b.x + b.w / 2;
  const y2 = down ? b.y : b.y + b.h;
  const dy = (y2 - y1) / 2;
  return `M ${x1} ${y1} C ${x1} ${y1 + dy}, ${x2} ${y2 - dy}, ${x2} ${y2}`;
}

const center = (n: FlowNode) => `${n.x + n.w / 2} ${n.y + n.h / 2}`;

/** A packet route starts and ends inside nodes, so packets emerge from and sink into them. */
function routePath(ids: string[], byId: Map<string, FlowNode>) {
  const nodes = ids.map((id) => byId.get(id)!);
  let d = `M ${center(nodes[0])}`;
  for (let i = 0; i < nodes.length - 1; i++) {
    d += ` ${connect(nodes[i], nodes[i + 1]).replace(/^M/, "L")}`;
  }
  return `${d} L ${center(nodes[nodes.length - 1])}`;
}

const FlowDiagram = ({ flow }: { flow: FlowSpec }) => {
  const byId = new Map(flow.nodes.map((n) => [n.id, n]));

  const ref = useAnimeScope<HTMLDivElement>(
    (root, _scope, reduced) => {
      if (reduced) return;
      const svg = root.querySelector("svg")!;
      const nodes = Array.from(root.querySelectorAll<SVGGElement>(".flow-node")).sort(
        (a, b) => Number(a.dataset.x) - Number(b.dataset.x),
      );
      const solidEdges = root.querySelectorAll<SVGPathElement>(".flow-edge:not([data-dashed])");
      const dashedEdges = root.querySelectorAll<SVGPathElement>(".flow-edge[data-dashed]");
      const groups = root.querySelectorAll<SVGGElement>(".flow-group");
      const drawables = createDrawable(solidEdges, 0, 0);
      utils.set(solidEdges, { opacity: 1 });

      let cancelPassed = () => {};
      const intro = createTimeline({
        defaults: { ease: "outCubic" },
        onBegin: () => cancelPassed(),
        autoplay: onScroll({ target: svg, enter: "88% top", repeat: false, sync: "play" }),
      });
      if (groups.length) intro.add(groups, { opacity: [0, 1], duration: 500 }, 0);
      intro
        .add(nodes, { opacity: [0, 1], scale: [0.85, 1], duration: 520, delay: stagger(55) }, 0)
        .add(drawables, { draw: ["0 0", "0 1"], duration: 700, delay: stagger(45), ease: "inOutQuad" }, 260);
      if (dashedEdges.length) intro.add(dashedEdges, { opacity: [0, 0.8], duration: 400 }, "-=300");

      // Already scrolled past (deep link / restored scroll): skip the intro and show the finished diagram.
      cancelPassed = whenPassed(svg, () => {
        intro.revert();
        utils.set([...groups, ...nodes, ...solidEdges], { opacity: 1 });
        utils.set(dashedEdges, { opacity: 0.8 });
        utils.set(drawables, { draw: "0 1" });
      });

      // Packets start once the diagram has drawn, then loop while it is on screen (onScroll plays/pauses them).
      const introMs = intro.duration;
      root.querySelectorAll<SVGCircleElement>(".flow-packet").forEach((packet, i) => {
        const route = root.querySelector<SVGPathElement>(`.flow-route[data-route="${packet.dataset.route}"]`)!;
        animate(packet, {
          ...createMotionPath(route),
          duration: Math.max(1400, route.getTotalLength() * 6.5),
          ease: "inOutSine",
          loop: true,
          delay: introMs + i * 420,
          loopDelay: 500 + (i % 3) * 450,
          onBegin: () => utils.set(packet, { opacity: 1 }),
          autoplay: onScroll({ target: svg }),
        });
      });
    },
    { reveal: false },
  );

  return (
    <div ref={ref} className="flow-scroll">
      <svg
        className="flow-svg"
        viewBox={`0 0 ${flow.width} ${flow.height}`}
        role="img"
        aria-label={flow.title}
      >
        {flow.groups?.map((g) => (
          <g key={g.label} className="flow-group">
            <rect
              x={g.x}
              y={g.y}
              width={g.w}
              height={g.h}
              rx={14}
              fill="rgba(245, 165, 36, 0.04)"
              stroke="rgba(255, 193, 90, 0.35)"
              strokeDasharray="5 5"
            />
            <text x={g.x + 12} y={g.y + 18} fontSize={11} fontWeight={600} fill="#FFC15A" letterSpacing={1}>
              {g.label.toUpperCase()}
            </text>
          </g>
        ))}

        {flow.edges.map((e) => {
          const d = connect(byId.get(e.from)!, byId.get(e.to)!);
          return (
            <path
              key={`${e.from}-${e.to}`}
              className="flow-edge"
              d={d}
              fill="none"
              stroke={e.tone === "warn" ? "rgba(240, 122, 90, 0.55)" : "rgba(160, 168, 162, 0.35)"}
              strokeWidth={1.5}
              {...(e.dashed ? { strokeDasharray: "4 4", "data-dashed": true } : {})}
            />
          );
        })}

        {flow.routes.map((r, i) => (
          <path key={i} className="flow-route" data-route={i} d={routePath(r.path, byId)} fill="none" stroke="none" />
        ))}

        {flow.routes.map((r, i) => {
          const color = PACKET_COLORS[r.tone ?? "default"];
          return (
            <circle
              key={i}
              className="flow-packet"
              data-route={i}
              r={3.5}
              cx={0}
              cy={0}
              fill={color}
              opacity={0}
              style={{ filter: `drop-shadow(0 0 4px ${color})` }}
            />
          );
        })}

        {flow.nodes.map((n) => {
          const t = TONES[n.tone];
          const cx = n.x + n.w / 2;
          const cy = n.y + n.h / 2;
          return (
            <g key={n.id} className="flow-node" data-x={n.x}>
              <rect x={n.x} y={n.y} width={n.w} height={n.h} rx={10} fill={NODE_BASE} />
              <rect
                x={n.x}
                y={n.y}
                width={n.w}
                height={n.h}
                rx={10}
                fill={t.fill}
                stroke={t.stroke}
                strokeWidth={1.25}
                strokeDasharray={t.dashed ? "4 3" : undefined}
              />
              <text
                x={cx}
                y={n.sub ? cy - 3 : cy + 4.5}
                textAnchor="middle"
                fontSize={13}
                fontWeight={600}
                fill={t.label}
              >
                {n.label}
              </text>
              {n.sub && (
                <text x={cx} y={cy + 14} textAnchor="middle" fontSize={10.5} fill="#A0A8A2">
                  {n.sub}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export default FlowDiagram;
