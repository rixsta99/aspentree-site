import React from "react";
import { Arrow, Diagram, Node, Region, Text } from "./parts";

// Point-to-point vs composable hub vs monolithic ESB, scored on the same dimensions.
const PANEL_W = 384;

const Lines = ({ x0, y, items }) =>
  items.map(([mark, text], i) => (
    <Text
      key={text}
      x={x0 + 20}
      y={y + i * 18}
      lines={mark ? `${mark}  ${text}` : text}
      tone={mark === "✓" ? "ok" : mark === "✗" ? "bad" : "muted"}
    />
  ));

const Scorecard = ({ x0, items, bestFit }) => (
  <>
    <line x1={x0 + 20} x2={x0 + PANEL_W - 20} y1={540} y2={540} className="dg-rule" />
    <Text x={x0 + 20} y={562} lines="HOW IT SCORES" tone="head" />
    <Lines x0={x0} y={586} items={items} />
    <Text x={x0 + 20} y={586 + items.length * 18 + 4} lines={`Best fit: ${bestFit}`} tone="muted" />
  </>
);

const SYSTEMS = [
  ["System A", "CRM"],
  ["System B", "Email"],
  ["System C", "Finance ERP"],
  ["System D", "Case management"],
  ["System E", "Data warehouse"],
  ["System F", "Partner API"],
];

const PointToPoint = ({ x0 }) => {
  const pos = SYSTEMS.map((_, i) => ({ x: x0 + (i % 2 ? 224 : 30), y: 70 + Math.floor(i / 2) * 120 }));
  const centre = (p) => [p.x + 65, p.y + 26];
  const mesh = [];
  pos.forEach((a, i) =>
    pos.slice(i + 1).forEach((b, j) => {
      const [x1, y1] = centre(a);
      const [x2, y2] = centre(b);
      mesh.push(<line key={`${i}-${j}`} x1={x1} y1={y1} x2={x2} y2={y2} className="dg-mesh" />);
    })
  );
  return (
    <g>
      <Region x={x0} y={12} w={PANEL_W} h={668} label="1 · Point-to-point" tone="panel" />
      {mesh}
      {SYSTEMS.map(([t, s], i) => (
        <Node key={t} x={pos[i].x} y={pos[i].y} w={130} h={52} title={t} sub={s} />
      ))}
      <Lines
        x0={x0}
        y={418}
        items={[
          ["", "6 systems → 15 bespoke links"],
          ["", "Auth, retry and mapping duplicated"],
          ["", "Logs scattered across every system"],
          ["", "No shared throttling, replay or DLQ"],
        ]}
      />
      <Scorecard
        x0={x0}
        items={[
          ["✗", "Separation of concerns: duplicated"],
          ["✗", "Observability: scattered"],
          ["✗", "Vendor portability: rewrite per swap"],
          ["✗", "Agility: N² blast radius"],
        ]}
        bestFit="2–3 trusted systems that never grow"
      />
    </g>
  );
};

const Hub = ({ x0 }) => {
  const cx = x0 + 248;
  return (
    <g>
      <Region x={x0} y={12} w={PANEL_W} h={668} label="2 · Composable integration hub" tone="panel" />
      {["Consumer A", "Consumer B", "Consumer C"].map((t, i) => (
        <g key={t}>
          <Node x={x0 + 16} y={88 + i * 62} w={96} h={44} title={t} />
          <Arrow points={[[x0 + 112, 110 + i * 62], [x0 + 128, 110 + i * 62], [x0 + 128, 110], [x0 + 136, 110]]} head={i === 0} accent />
        </g>
      ))}
      <Region x={x0 + 124} y={44} w={248} h={344} label="Integration hub" tone="group" />
      <Node x={x0 + 136} y={84} w={224} h={52} title="API Gateway" sub="Auth · throttling · contract" tone="acc" />
      <Node x={x0 + 136} y={156} w={224} h={52} title="SQS" sub="Decouple · retry · DLQ" />
      <Node x={x0 + 136} y={228} w={224} h={52} title="Lambda services" sub="Transform · enrich · route" tone="acc" />
      <Node x={x0 + 136} y={300} w={224} h={52} title="Provider adapters" sub="One per provider, swappable" />
      <Arrow points={[[cx, 136], [cx, 156]]} />
      <Arrow points={[[cx, 208], [cx, 228]]} label="event" labelAt={[cx + 8, 222]} anchor="start" />
      <Arrow points={[[cx, 280], [cx, 300]]} />
      <Node x={x0 + 136} y={404} w={108} h={36} title="Provider 1" />
      <Node x={x0 + 252} y={404} w={108} h={36} title="Provider 2" tone="ext" />
      <Arrow points={[[x0 + 190, 352], [x0 + 190, 404]]} label="active" labelAt={[x0 + 182, 382]} anchor="end" />
      <Arrow points={[[x0 + 306, 352], [x0 + 306, 404]]} label="swap-in" labelAt={[x0 + 314, 382]} anchor="start" dashed />
      <Lines
        x0={x0}
        y={470}
        items={[
          ["", "Cross-cutting once: IAM, KMS, secrets, schemas"],
          ["", "One observability pane for logs, metrics, traces"],
        ]}
      />
      <Scorecard
        x0={x0}
        items={[
          ["✓", "Separation of concerns: per function"],
          ["✓", "Observability: single pane"],
          ["✓", "Vendor portability: swap one adapter"],
          ["✓", "Agility: add spokes independently"],
        ]}
        bestFit="enterprise integration today"
      />
    </g>
  );
};

const LAYERS = [
  "Consumers · SOAP · JMS · FTP · HTTP",
  "Transport listeners",
  "Protocol bridging",
  "Mediation and transformation",
  "Content-based routing",
  "Orchestration · long-running flows",
  "Business rules and validation",
  "Security plug-ins",
  "Proprietary adapter framework",
  "Logging in the vendor console",
  "Vendor runtime · licensed cores",
  "Backend systems",
];

const Esb = ({ x0 }) => (
  <g>
    <Region x={x0} y={12} w={PANEL_W} h={668} label="3 · Monolithic ESB" tone="panel" />
    {LAYERS.map((label, i) => {
      const edge = i === 0 || i === LAYERS.length - 1;
      const y = 50 + i * 30;
      return (
        <g key={label} className={`dg-layer${edge ? " is-edge" : ""}`}>
          <rect x={x0 + 24} y={y} width={336} height={24} rx="5" />
          <text x={x0 + 192} y={y + 16} textAnchor="middle">
            {label}
          </text>
        </g>
      );
    })}
    <Lines
      x0={x0}
      y={418}
      items={[
        ["", "Single deployable: one bad flow can stop the bus"],
        ["", "Every message crosses every layer"],
        ["", "Release the whole bus to ship one route"],
        ["", "Specialist skills market is shrinking"],
      ]}
    />
    <Scorecard
      x0={x0}
      items={[
        ["✗", "Separation of concerns: all in one bus"],
        ["~", "Observability: vendor console only"],
        ["✗", "Vendor portability: deep lock-in"],
        ["✗", "Agility: whole-bus release per change"],
      ]}
      bestFit="legacy estate, strangled out over time"
    />
  </g>
);

const IntegrationPatterns = ({ thumb }) => (
  <Diagram
    thumb={thumb}
    width={1200}
    height={692}
    minWidth={900}
    title="Why a composable platform wins"
    desc="Point-to-point integration needs a bespoke link between every pair of systems. A composable hub puts an API gateway, queue, small functions and swappable provider adapters between consumers and providers. A monolithic ESB stacks every concern into one licensed runtime. The hub scores best on separation of concerns, observability, portability and agility."
  >
    <PointToPoint x0={12} />
    <Hub x0={408} />
    <Esb x0={804} />
  </Diagram>
);

export default IntegrationPatterns;
