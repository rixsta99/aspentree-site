import React from "react";
import { CircleCheck, Download, Eye, FileText, FolderPlus, Play, Trash2, UploadCloud } from "lucide-react";

// Static, illustrative mock-ups of the Volume Tester screens. Example data only.
const Ok = ({ children }) => (
  <li className="is-ok">
    <CircleCheck size={13} aria-hidden="true" /> {children}
  </li>
);

const Head = ({ n, title }) => (
  <div className="at-mock-head">
    <span className="at-mock-num">{n}</span>
    <b>{title}</b>
  </div>
);

const Switch = ({ on, children }) => (
  <span className={`at-mock-sw${on ? " is-on" : ""}`}>
    <i aria-hidden="true" />
    {children}
  </span>
);

const Progress = ({ label, value, max }) => (
  <div>
    <div className="at-mock-pmeta">
      <span>{label}</span>
      <span>
        {value} / {max}
      </span>
    </div>
    <div className="at-mock-prog">
      <i style={{ width: `${(value / max) * 100}%` }} />
    </div>
  </div>
);

const MOCKS = {
  create: () => (
    <>
      <Head n="1" title="Create test case" />
      <div className="at-mock-row">
        <Switch on>Volume dataset</Switch>
        <Switch on>Generate IDs</Switch>
        <Switch on>PII redaction</Switch>
      </div>
      <div className="at-mock-row">
        <span className="at-mock-field">user_regression_500_20260901_233116</span>
        <span className="at-mock-btn">
          <FolderPlus size={13} /> Create folder
        </span>
      </div>
      <ul className="at-mock-log">
        <Ok>folder created · raw/ · redacted/</Ok>
      </ul>
    </>
  ),
  validate: () => (
    <>
      <Head n="2" title="Validate test files" />
      <table className="at-mock-tbl">
        <thead>
          <tr>
            <th>File</th>
            <th>Conversation ID</th>
            <th aria-label="Actions" />
          </tr>
        </thead>
        <tbody>
          {["001", "002", "003"].map((n, i) => (
            <tr key={n}>
              <td>Transaction_{n}.xml</td>
              <td className="is-mono">{["7f3a", "c21e", "0b9d"][i]}…</td>
              <td className="at-mock-acts">
                <Eye size={13} /> <FileText size={13} /> <Trash2 size={13} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="at-mock-row is-end">
        <span className="at-mock-pill">500 / 500 valid</span>
      </div>
    </>
  ),
  upload: () => (
    <>
      <Head n="3" title="Pre-upload to S3" />
      <Progress label="Raw files uploaded" value={500} max={500} />
      <ul className="at-mock-log">
        <Ok>500 files uploaded to raw/</Ok>
        <Ok>upload manifest written</Ok>
      </ul>
    </>
  ),
  redact: () => (
    <>
      <Head n="4" title="Validate and redact" />
      <Progress label="Files processed" value={500} max={500} />
      <ul className="at-mock-log">
        <Ok>500 / 500 redacted · 8 workers</Ok>
        <li>identifiers masked: 500 · dates masked: 498</li>
        <li>conversation IDs regenerated: 500</li>
      </ul>
    </>
  ),
  execute: () => (
    <>
      <Head n="5" title="Execute test" />
      <div className="at-mock-row">
        <span className="at-mock-btn">
          <Play size={13} /> Execute test
        </span>
        <span className="at-mock-btn is-sec">
          <UploadCloud size={13} /> Override mix
        </span>
      </div>
      <div className="at-mock-tiles">
        <div>
          <span>Executed</span>
          <b>500</b>
        </div>
        <div>
          <span>Succeeded</span>
          <b>500</b>
        </div>
        <div>
          <span>Failed</span>
          <b>0</b>
        </div>
      </div>
      <div className="at-mock-row">
        {["Report (PDF)", "Bank statement", "Payments CSV"].map((f) => (
          <span key={f} className="at-mock-chip">
            <Download size={12} /> {f}
          </span>
        ))}
      </div>
    </>
  ),
};

const StepMock = ({ kind }) => {
  const Mock = MOCKS[kind];
  return (
    <div className="at-mock" aria-hidden="true">
      <Mock />
    </div>
  );
};

export default StepMock;
