import React from "react";
import { Arrow, Diagram, Node, Region, Text } from "./parts";

// Three agentic AI patterns side by side. Each panel: a main column (x0+20, 210 wide) and a side column (x0+246, 126 wide).
const PANEL_W = 384;
const H = 56;
const main = (x0) => ({ x: x0 + 20, w: 210, cx: x0 + 125 });
const side = (x0) => ({ x: x0 + 246, w: 126, cx: x0 + 309 });

const Verdicts = ({ x0, items }) =>
  items.map(([ok, text], i) => (
    <Text key={text} x={x0 + 20} y={596 + i * 18} lines={`${ok ? "✓" : "✗"}  ${text}`} tone={ok ? "ok" : "bad"} />
  ));

// UI → API with the SSE stream back, shared by all three panels.
const Front = ({ x0, apiTitle, apiSub, uiSub }) => {
  const m = main(x0);
  return (
    <>
      <Node x={m.x} y={50} w={m.w} h={H} title="Panther UI" sub={uiSub} tone="acc" />
      <Node x={m.x} y={150} w={m.w} h={H} title={apiTitle} sub={apiSub} tone="acc" />
      <Arrow points={[[m.cx + 30, 106], [m.cx + 30, 150]]} label="HTTPS POST" labelAt={[m.cx + 38, 132]} anchor="start" accent />
      <Arrow points={[[m.cx - 40, 150], [m.cx - 40, 106]]} label="SSE" labelAt={[m.cx - 48, 132]} anchor="end" dashed accent />
    </>
  );
};

const Rag = ({ x0 }) => {
  const m = main(x0);
  const s = side(x0);
  return (
    <g>
      <Region x={x0} y={12} w={PANEL_W} h={660} label="Pattern 1 · RAG" tone="panel" />
      <Front x0={x0} apiTitle="Panther API" apiSub="Proxies to the agent" uiSub="React · Node.js" />
      <Node x={m.x} y={250} w={m.w} h={H} title="Bedrock Agent" sub="Managed agent runtime" />
      <Node x={m.x} y={350} w={m.w} h={H} title="Claude on Bedrock" sub="Generates the answer" />
      <Node x={s.x} y={250} w={s.w} h={H} title="Knowledge base" sub="Auto-retrieval" />
      <Node x={s.x} y={350} w={s.w} h={H} title="OpenSearch" sub="Vector index" />
      <Arrow points={[[m.cx, 206], [m.cx, 250]]} label="invoke" labelAt={[m.cx + 8, 232]} anchor="start" />
      <Arrow points={[[m.cx, 306], [m.cx, 350]]} label="generate" labelAt={[m.cx + 8, 332]} anchor="start" />
      <Arrow points={[[m.x + m.w, 278], [s.x, 278]]} />
      <Arrow points={[[s.cx, 306], [s.cx, 350]]} label="lookup" labelAt={[s.cx - 8, 332]} anchor="end" dashed />

      <Region x={x0 + 12} y={440} w={360} h={118} label="Offline ingestion" tone="group" />
      <Node x={x0 + 24} y={474} w={104} h={52} title="Lambda" sub="Ingest" />
      <Node x={x0 + 140} y={474} w={104} h={52} title="S3" sub="Raw and derived" />
      <Node x={x0 + 256} y={474} w={104} h={52} title="KB sync" sub="Chunk · embed" />
      <Arrow points={[[x0 + 128, 500], [x0 + 140, 500]]} />
      <Arrow points={[[x0 + 244, 500], [x0 + 256, 500]]} />
      <Arrow points={[[s.cx, 474], [s.cx, 406]]} label="index" labelAt={[s.cx + 8, 448]} anchor="start" />

      <Verdicts
        x0={x0}
        items={[
          [true, "Best for static knowledge bases"],
          [true, "No code change to add new data"],
          [false, "No real-time external API calls"],
          [false, "Managed agent, less fine control"],
        ]}
      />
    </g>
  );
};

const Container = ({ x0 }) => {
  const m = main(x0);
  const s = side(x0);
  return (
    <g>
      <Region x={x0} y={12} w={PANEL_W} h={660} label="Pattern 2 · Containerised agent" tone="panel" />
      <Front x0={x0} apiTitle="Panther API" apiSub="Streams the response" uiSub="React · Node.js" />
      <Node x={m.x} y={250} w={m.w} h={H} title="Private routing" sub="Route 53 · internal ALB" />
      <Node x={m.x} y={350} w={m.w} h={H} title="ECS agent service" sub="Agent framework · tools" tone="acc" />
      <Node x={m.x} y={450} w={m.w} h={H} title="Claude on Bedrock" sub="ConverseStream" />
      <Arrow points={[[m.cx, 206], [m.cx, 250]]} label="invoke" labelAt={[m.cx + 8, 232]} anchor="start" />
      <Arrow points={[[m.cx, 306], [m.cx, 350]]} />
      <Arrow points={[[m.cx, 406], [m.cx, 450]]} label="stream" labelAt={[m.cx + 8, 432]} anchor="start" />
      <Text x={s.x} y={370} lines={["Isolated tool", "execution,", "stateless,", "auto-scales"]} tone="muted" />

      <Verdicts
        x0={x0}
        items={[
          [true, "Fully serverless, auto-scales"],
          [true, "Tool logic isolated in a container"],
          [true, "Deploys independently of the platform"],
        ]}
      />
    </g>
  );
};

const Direct = ({ x0 }) => {
  const m = main(x0);
  const s = side(x0);
  return (
    <g>
      <Region x={x0} y={12} w={PANEL_W} h={660} label="Pattern 3 · Direct API agent" tone="panel" />
      <Front x0={x0} apiTitle="Agent loop" apiSub="In the Panther API" uiSub="Conversation history" />
      <Node x={m.x} y={250} w={m.w} h={H} title="Claude on Bedrock" sub="ConverseStream" />
      <Node x={m.x} y={350} w={m.w} h={H} title="Tool execution" sub="Runs in the API" tone="acc" />
      <Node x={m.x} y={450} w={m.w} h={H} title="External API" sub="Authenticated REST" tone="ext" />
      <Node x={s.x} y={150} w={s.w} h={H} title="Access control" sub="Token · role · list" />
      <Node x={s.x} y={350} w={s.w} h={H} title="Parameter Store" sub="Cached secrets" />
      <Arrow points={[[m.cx + 30, 206], [m.cx + 30, 250]]} label="messages" labelAt={[m.cx + 38, 232]} anchor="start" />
      <Arrow points={[[m.cx - 40, 250], [m.cx - 40, 206]]} label="end_turn" labelAt={[m.cx - 48, 232]} anchor="end" dashed />
      <Arrow points={[[m.cx, 306], [m.cx, 350]]} label="tool_use" labelAt={[m.cx + 8, 332]} anchor="start" />
      <Arrow points={[[m.cx, 406], [m.cx, 450]]} />
      <Arrow points={[[m.x, 378], [x0 + 10, 378], [x0 + 10, 190], [m.x, 190]]} dashed />
      <Text x={x0 + 16} y={333} lines="result" tone="muted" />
      <Arrow points={[[m.x + m.w, 178], [s.x, 178]]} />
      <Arrow points={[[s.x, 378], [m.x + m.w, 378]]} />

      <Verdicts
        x0={x0}
        items={[
          [true, "Full control of the loop and streaming"],
          [true, "Real-time calls to external APIs"],
          [true, "No cold starts"],
          [false, "Tool logic lives in the API codebase"],
        ]}
      />
    </g>
  );
};

const AgenticPatterns = ({ thumb }) => (
  <Diagram
    thumb={thumb}
    width={1200}
    height={684}
    minWidth={900}
    title="Three agentic AI patterns"
    desc="Pattern 1: the Panther API proxies to a managed Bedrock agent backed by a knowledge base and vector index, fed by an offline ingestion pipeline. Pattern 2: the API calls a containerised ECS agent over private routing. Pattern 3: an agent loop inside the API calls the model, executes tools itself and calls external APIs."
  >
    <Rag x0={12} />
    <Container x0={408} />
    <Direct x0={804} />
  </Diagram>
);

export default AgenticPatterns;
