import React, { createContext, useContext, useId } from "react";

// SVG building blocks shared by every diagram. Colours come from the --at-* tokens via the
// .dg-* classes in panther.css, so a diagram follows the page accent (green, or navy under .is-panther).

// Marker ids must be unique per SVG: the same diagram can be on the page twice (thumbnail + viewer).
const MarkerContext = createContext("dg");

export const Diagram = ({ width, height, title, desc, minWidth = 760, thumb = false, children }) => {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      className="dg"
      viewBox={`0 0 ${width} ${height}`}
      style={{ minWidth: thumb ? 0 : minWidth }}
      {...(thumb ? { "aria-hidden": true, focusable: "false" } : { role: "img", "aria-labelledby": `${id}-t ${id}-d` })}
    >
      {!thumb && <title id={`${id}-t`}>{title}</title>}
      {!thumb && <desc id={`${id}-d`}>{desc}</desc>}
      <defs>
        <marker id={`${id}-a`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 10 5 0 10z" className="dg-head" />
        </marker>
        <marker id={`${id}-aa`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 10 5 0 10z" className="dg-head is-acc" />
        </marker>
      </defs>
      <MarkerContext.Provider value={id}>{children}</MarkerContext.Provider>
    </svg>
  );
};

// A box with a title and optional sub-line. tone: "plain" | "acc" | "ext" | "soft"
export const Node = ({ x, y, w = 200, h = 64, title, sub, tone = "plain" }) => (
  <g className={`dg-node is-${tone}`}>
    <rect x={x} y={y} width={w} height={h} rx="8" className="dg-box" />
    <text x={x + w / 2} y={sub ? y + h / 2 - 4 : y + h / 2 + 5} textAnchor="middle" className="dg-t">
      {title}
    </text>
    {sub && (
      <text x={x + w / 2} y={y + h / 2 + 14} textAnchor="middle" className="dg-s">
        {sub}
      </text>
    )}
  </g>
);

// A labelled region behind a group of nodes. tone: "band" | "group" | "panel"
export const Region = ({ x, y, w, h, label, tone = "band", labelBottom = false }) => (
  <g className={`dg-region is-${tone}`}>
    <rect x={x} y={y} width={w} height={h} rx="12" />
    {label && (
      <text x={x + 16} y={labelBottom ? y + h - 12 : y + 22} className="dg-rl">
        {label}
      </text>
    )}
  </g>
);

// Polyline arrow through the given points. label sits at labelAt (defaults to the midpoint of the first leg).
export const Arrow = ({ points, label, labelAt, anchor = "middle", dashed = false, accent = false, head = true }) => {
  const id = useContext(MarkerContext);
  const d = points.map(([px, py], i) => `${i ? "L" : "M"}${px} ${py}`).join(" ");
  const [lx, ly] = labelAt || [(points[0][0] + points[1][0]) / 2, (points[0][1] + points[1][1]) / 2 - 8];
  return (
    <g className={`dg-edge${dashed ? " is-dashed" : ""}${accent ? " is-acc" : ""}`}>
      <path d={d} markerEnd={head ? `url(#${id}-${accent ? "aa" : "a"})` : undefined} />
      {label && (
        <text x={lx} y={ly} textAnchor={anchor} className="dg-l">
          {label}
        </text>
      )}
    </g>
  );
};

// Plain multi-line text. tone: "" | "muted" | "ok" | "bad" | "head"
export const Text = ({ x, y, lines, tone = "", anchor = "start", step = 16 }) => (
  <text x={x} y={y} textAnchor={anchor} className={`dg-txt${tone ? ` is-${tone}` : ""}`}>
    {[].concat(lines).map((line, i) => (
      <tspan key={i} x={x} dy={i ? step : 0}>
        {line}
      </tspan>
    ))}
  </text>
);

export const Figure = ({ caption, children }) => (
  <figure className="at-fig">
    <div className="at-fig-scroll">{children}</div>
    {caption && <figcaption>{caption}</figcaption>}
  </figure>
);

// ---- Sequence diagrams ----
// participants: [{ id, title, sub?, tone? }]; groups: [{ label, from, to }] (participant ids)
// rows: { section } | { from, to, label, reply? } | { note, at, w? } | { frame, label, from, to, rows, branches? }

const ROW = 30;

export const Sequence = ({ width, title, desc, participants, groups = [], rows, thumb, minWidth = 900 }) => {
  const pad = 16;
  const colW = (width - pad * 2) / participants.length;
  const index = Object.fromEntries(participants.map((p, i) => [p.id, i]));
  const cx = (pid) => pad + colW * (index[pid] + 0.5);
  const headY = groups.length ? 40 : 16;
  const headH = 46;

  const back = [];
  const front = [];
  let y = headY + headH + 14;
  let k = 0;

  const layout = (list, depth) => {
    list.forEach((r) => {
      k += 1;
      if (r.section) {
        y += 34;
        const w = r.section.length * 6.8 + 28;
        front.push(
          <g key={k} className="dg-sec">
            <line x1={pad} x2={width - pad} y1={y} y2={y} />
            <rect x={width / 2 - w / 2} y={y - 11} width={w} height={22} rx="11" />
            <text x={width / 2} y={y + 4} textAnchor="middle">
              {r.section}
            </text>
          </g>
        );
        y += 10;
      } else if (r.note) {
        y += 14;
        const lines = [].concat(r.note);
        const h = 12 + lines.length * 15;
        const x = cx(r.at) + 10;
        front.push(
          <g key={k} className="dg-note">
            <rect x={x} y={y} width={r.w || 300} height={h} rx="6" />
            <Text x={x + 10} y={y + 17} lines={lines} step={15} />
          </g>
        );
        y += h;
      } else if (r.frame) {
        y += 14;
        const top = y;
        const inset = depth * 8;
        const x1 = cx(r.from) - colW * 0.44 + inset;
        const x2 = cx(r.to) + colW * 0.44 - inset;
        const dividers = [];
        y += 22;
        layout(r.rows, depth + 1);
        (r.branches || []).forEach((b) => {
          y += 14;
          dividers.push({ y, label: b.label });
          y += 8;
          layout(b.rows, depth + 1);
        });
        y += 14;
        const tabW = r.frame.length * 7.5 + 18;
        back.push(
          <g key={k} className="dg-frame">
            <rect x={x1} y={top} width={x2 - x1} height={y - top} rx="6" />
            <path d={`M${x1} ${top + 18} H${x1 + tabW - 6} L${x1 + tabW} ${top + 12} V${top}`} className="dg-frame-tab" />
            <text x={x1 + 8} y={top + 13} className="dg-frame-k">
              {r.frame}
            </text>
            <text x={x1 + tabW + 8} y={top + 13} className="dg-frame-l">
              [{r.label}]
            </text>
            {dividers.map((dv) => (
              <g key={dv.y}>
                <line x1={x1} x2={x2} y1={dv.y} y2={dv.y} className="dg-frame-div" />
                <text x={x1 + 8} y={dv.y + 14} className="dg-frame-l">
                  [{dv.label}]
                </text>
              </g>
            ))}
          </g>
        );
      } else if (r.from === r.to) {
        y += 26;
        const x = cx(r.from);
        front.push(
          <g key={k}>
            <Arrow points={[[x, y], [x + 30, y], [x + 30, y + 14], [x + 3, y + 14]]} />
            <text x={x + 38} y={y + 11} className="dg-l">
              {r.label}
            </text>
          </g>
        );
        y += 14;
      } else {
        const lines = [].concat(r.label);
        y += ROW + (lines.length - 1) * 13;
        const x1 = cx(r.from);
        const x2 = cx(r.to);
        const mid = (x1 + x2) / 2;
        front.push(
          <g key={k}>
            <Arrow points={[[x1, y], [x2 + (x2 > x1 ? -2 : 2), y]]} dashed={r.reply} accent={!r.reply} />
            <text x={mid} y={y - 8 - (lines.length - 1) * 13} textAnchor="middle" className="dg-l">
              {lines.map((line, i) => (
                <tspan key={i} x={mid} dy={i ? 13 : 0}>
                  {line}
                </tspan>
              ))}
            </text>
          </g>
        );
      }
    });
  };

  layout(rows, 0);
  const height = y + 28;

  return (
    <Diagram width={width} height={height} title={title} desc={desc} thumb={thumb} minWidth={minWidth}>
      {groups.map((g) => {
        const x1 = cx(g.from) - colW / 2 + 4;
        const x2 = cx(g.to) + colW / 2 - 4;
        return <Region key={g.label} x={x1} y={8} w={x2 - x1} h={height - 16} label={g.label} tone="band" />;
      })}
      {participants.map((p) => (
        <line key={p.id} x1={cx(p.id)} x2={cx(p.id)} y1={headY + headH} y2={height - 14} className="dg-life" />
      ))}
      {participants.map((p) => (
        <g key={p.id} className="dg-seq-head">
          <Node x={cx(p.id) - colW / 2 + 10} y={headY} w={colW - 20} h={headH} title={p.title} sub={p.sub} tone={p.tone || "plain"} />
        </g>
      ))}
      {back}
      {front}
    </Diagram>
  );
};
