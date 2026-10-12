import React from "react";
import { Arrow, Diagram, Node, Region } from "./parts";

// Volume Tester end to end: dataset preparation, the guided run, the real queue and the payment path.
const VolumeTesterFlow = ({ thumb }) => (
  <Diagram
    thumb={thumb}
    width={1040}
    height={560}
    title="Volume Tester solution flow"
    desc="Curated datasets feed a guided five-step run. The API hands the run to a streaming service that publishes to the message queue and builds a bank statement file, delivered through S3, SQS, Lambda and managed file transfer to the ledger. The observability platform tracks every stage."
  >
    <Region x={16} y={16} w={1008} h={112} label="Test data preparation" />
    <Node x={40} y={48} title="Test data prep utility" sub="External tool" tone="ext" />
    <Node x={300} y={48} title="Test volume upload" sub="Validate · name · share" />
    <Node x={560} y={48} title="Dataset library" sub="S3 · up to 5,000 files" />
    <Arrow points={[[240, 80], [300, 80]]} />
    <Arrow points={[[500, 80], [560, 80]]} />

    <Node x={40} y={170} title="Tester" sub="Browser · corporate sign-in" />
    <Node x={300} y={170} title="Panther UI" sub="Five-step guided screen" tone="acc" />
    <Node x={560} y={170} title="Panther API" sub="Sign-in, RBAC, run control" tone="acc" />
    <Node x={820} y={170} title="Streaming service" sub="ECS · retrieve, publish, stream" tone="acc" />
    <Arrow points={[[240, 202], [300, 202]]} />
    <Arrow points={[[500, 192], [560, 192]]} label="start run" accent />
    <Arrow points={[[560, 214], [500, 214]]} label="live progress (SSE)" labelAt={[530, 250]} dashed accent />
    <Arrow points={[[760, 202], [820, 202]]} accent />
    <Arrow points={[[660, 112], [660, 170]]} label="choose dataset" labelAt={[668, 146]} anchor="start" />

    <Node x={820} y={300} w={160} title="Message queue" sub="One message per case" />
    <Node x={560} y={300} title="Transaction processing" sub="Services under test" />
    <Node x={300} y={300} title="Ledger and reconciliation" sub="Matches payments to credits" />
    <Node x={40} y={300} title="Observability platform" sub="Dashboards · logs · stage trace" tone="soft" />
    <Arrow points={[[900, 234], [900, 300]]} label="publish" labelAt={[908, 272]} anchor="start" />
    <Arrow points={[[820, 332], [760, 332]]} />
    <Arrow points={[[560, 332], [500, 332]]} />
    <Arrow points={[[300, 332], [240, 332]]} label="events" dashed />
    <Arrow points={[[140, 300], [140, 234]]} label="live evidence" labelAt={[148, 272]} anchor="start" dashed />

    <Region x={290} y={400} w={734} h={146} label="Payment path · co-built with the payments team" tone="group" labelBottom />
    <Node x={860} y={432} w={150} h={56} title="Bank statement file" sub="Written to S3" />
    <Node x={690} y={432} w={150} h={56} title="SQS event" sub="S3 location only" />
    <Node x={520} y={432} w={150} h={56} title="Lambda" sub="Fetches the file" />
    <Node x={330} y={432} w={150} h={56} title="Managed file transfer" sub="SFTP" />
    <Arrow points={[[1004, 234], [1004, 380], [935, 380], [935, 432]]} label="build file" labelAt={[996, 372]} anchor="end" />
    <Arrow points={[[860, 460], [840, 460]]} />
    <Arrow points={[[690, 460], [670, 460]]} />
    <Arrow points={[[520, 460], [480, 460]]} />
    <Arrow points={[[405, 432], [405, 364]]} label="bank credits" labelAt={[413, 388]} anchor="start" />
  </Diagram>
);

export default VolumeTesterFlow;
