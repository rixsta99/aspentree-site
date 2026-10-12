import React from "react";
import { Arrow, Diagram, Node, Region } from "./parts";

// Panther platform services, what they talk to, and an illustrative deployment.
// Deliberately generic: no account, region, network range, port or role names.
const AI_SERVICES = [
  "Bedrock Agents",
  "Knowledge Bases",
  "Claude models",
  "OpenSearch",
  "Guardrails",
  "Lambda",
  "S3",
  "ECS agents",
  "Route 53",
  "SSE streaming",
];

const OBSERVED = [
  "Identity directory",
  "Kubernetes",
  "AWS SDK",
  "Amazon SQS",
  "Integration middleware",
  "Kafka",
  "Monitoring platform",
  "DynamoDB",
  "Amazon ECS",
  "Partner APIs",
  "Playwright MCP",
  "Batch ETL",
];

const Chips = ({ items, x, y, cols, w, h, gapX, gapY }) =>
  items.map((label, i) => (
    <Node key={label} x={x + (i % cols) * (w + gapX)} y={y + Math.floor(i / cols) * (h + gapY)} w={w} h={h} title={label} />
  ));

const PlatformArchitecture = ({ thumb }) => (
  <Diagram
    thumb={thumb}
    width={1220}
    height={720}
    minWidth={900}
    title="Panther API platform architecture"
    desc="Users sign in to the Panther UI, which calls the Panther API. Push agents send data to the API and a probe service pulls state from the systems Panther observes. The API uses AWS AI services. In the illustrative deployment, users reach a load balancer over the corporate network; instances run in an Auto Scaling group across three Availability Zones and read other AWS accounts with temporary credentials."
  >
    <Region x={16} y={16} w={384} h={368} label="Panther platform" />
    <Node x={40} y={56} w={160} h={56} title="Users" sub="Ops · engineers · testers" tone="ext" />
    <Node x={236} y={56} w={140} h={56} title="Panther UI" sub="React · Node.js" tone="acc" />
    <Node x={40} y={156} w={160} h={52} title="Integration runtime" sub="Push agent" tone="soft" />
    <Node x={40} y={224} w={160} h={52} title="Kafka ACL agent" sub="Push agent" tone="soft" />
    <Node x={236} y={156} w={140} h={64} title="Panther API" sub="Node.js" tone="acc" />
    <Node x={236} y={300} w={140} h={64} title="Panther Probe" sub="Node.js" tone="acc" />
    <Node x={40} y={300} w={160} h={64} title="MongoDB" sub="Platform data" />
    <Arrow points={[[200, 84], [236, 84]]} label="sign in" labelAt={[218, 76]} />
    <Arrow points={[[306, 112], [306, 156]]} accent />
    <Arrow points={[[200, 182], [236, 182]]} label="push" labelAt={[218, 174]} />
    <Arrow points={[[200, 250], [218, 250], [218, 206], [236, 206]]} />
    <Arrow points={[[256, 220], [256, 284], [120, 284], [120, 300]]} label="read / write" labelAt={[264, 258]} anchor="start" />
    <Arrow points={[[236, 332], [200, 332]]} label="save" labelAt={[218, 324]} />

    <Region x={436} y={16} w={768} h={124} label="AWS AI services" />
    <Chips items={AI_SERVICES} x={456} y={46} cols={5} w={136} h={36} gapX={12} gapY={10} />
    <Arrow points={[[376, 172], [416, 172], [416, 90], [436, 90]]} label="agents" labelAt={[408, 132]} anchor="end" accent />

    <Region x={436} y={156} w={768} h={228} label="Systems Panther observes" />
    <Chips items={OBSERVED} x={456} y={188} cols={4} w={176} h={44} gapX={10} gapY={12} />
    <Arrow points={[[376, 332], [436, 332]]} label="probe (pull)" labelAt={[406, 352]} accent />

    <Region x={16} y={416} w={1188} h={288} label="Illustrative deployment" tone="group" />
    <Node x={40} y={560} w={150} h={56} title="Corporate network" sub="VPN users" tone="ext" />
    <Node x={220} y={460} w={150} h={56} title="Route 53" sub="Private DNS" />
    <Node x={220} y={560} w={150} h={56} title="Load balancer" sub="HTTPS" />
    <Arrow points={[[190, 588], [220, 588]]} />
    <Arrow points={[[295, 516], [295, 560]]} label="resolves" labelAt={[303, 542]} anchor="start" dashed />
    <Arrow points={[[370, 588], [400, 588]]} />

    <Region x={400} y={448} w={520} h={236} label="Auto Scaling group · three Availability Zones" />
    <Node x={420} y={484} w={150} h={56} title="Panther instance" sub="Zone A · standby" />
    <Node x={590} y={484} w={150} h={56} title="Panther instance" sub="Zone B · standby" />
    <Node x={760} y={484} w={150} h={56} title="Panther instance" sub="Zone C · active" tone="acc" />
    <Node x={420} y={612} w={150} h={52} title="S3" sub="Database backups" />
    <Node x={590} y={612} w={150} h={52} title="EBS snapshots" sub="Volume backups" />
    <Node x={760} y={612} w={150} h={52} title="IAM instance role" sub="Least privilege" />
    <Arrow points={[[835, 540], [835, 612]]} />
    <Arrow points={[[835, 576], [665, 576], [665, 612]]} />
    <Arrow points={[[665, 576], [495, 576], [495, 612]]} />

    <Region x={944} y={448} w={240} h={236} label="Other AWS accounts" />
    <Node x={964} y={484} w={200} h={56} title="AWS STS" sub="AssumeRole · temp credentials" />
    <Node x={964} y={612} w={200} h={52} title="EC2 fleet" sub="Read-only inventory" />
    <Arrow points={[[910, 512], [964, 512]]} />
    <Arrow points={[[1064, 540], [1064, 612]]} label="temp creds" labelAt={[1072, 580]} anchor="start" />
  </Diagram>
);

export default PlatformArchitecture;
