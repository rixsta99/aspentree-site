import React from "react";
import { Sequence } from "./parts";

// Legacy stabilisation: warm cache, scheduler dispatch with backpressure, concurrent workers with ThreadLocal context.
const ConcurrentProcessing = ({ thumb }) => (
  <Sequence
    thumb={thumb}
    width={1200}
    title="Concurrent processing under SLA pressure"
    desc="At startup the scheduler warms an in-memory lookup cache. It then polls and dispatches work to a bounded worker pool. Each worker reads a message, routes it using the cache, sets up a ThreadLocal session context, stores the document and either commits, raises an exception case or backs out for retry."
    participants={[
      { id: "mq", title: "Message queue", sub: "Enterprise message bus", tone: "ext" },
      { id: "sch", title: "Scheduler", sub: "Task scheduler", tone: "acc" },
      { id: "cache", title: "In-memory cache", sub: "Lookup / transform", tone: "acc" },
      { id: "pool", title: "Worker pool", sub: "Bounded executor", tone: "acc" },
      { id: "proc", title: "Message processor", sub: "Parser and router", tone: "acc" },
      { id: "case", title: "Case management", sub: "Workflow engine" },
      { id: "doc", title: "Document store", sub: "Archive repository" },
      { id: "pipe", title: "Processing pipeline", sub: "Downstream job" },
    ]}
    groups={[
      { label: "Application core", from: "sch", to: "proc" },
      { label: "Enterprise services", from: "case", to: "pipe" },
    ]}
    rows={[
      { section: "Startup and warm-up" },
      { from: "sch", to: "cache", label: "Preload static mappings and lookups" },
      { from: "cache", to: "sch", label: "Cache ready · no per-message DB lookups", reply: true },
      { section: "Scheduler polling and dispatch" },
      {
        frame: "loop",
        label: "Every polling interval",
        from: "sch",
        to: "proc",
        rows: [
          { from: "sch", to: "pool", label: "Check idle threads, dispatch free slots" },
          { note: ["Submits up to pool capacity;", "backpressure prevents thread exhaustion"], at: "pool", w: 270 },
        ],
      },
      { section: "Concurrent execution" },
      {
        frame: "par",
        label: "Each worker thread",
        from: "mq",
        to: "pipe",
        rows: [
          { from: "pool", to: "mq", label: "Fetch message (blocking read, timeout)" },
          { from: "mq", to: "pool", label: "Payload (XML / JSON)", reply: true },
          { from: "pool", to: "proc", label: "Parse envelope, route by type" },
          { from: "proc", to: "cache", label: "Look up target metadata" },
          { from: "cache", to: "proc", label: "Metadata mapping", reply: true },
          {
            frame: "ctx",
            label: "Session context",
            from: "proc",
            to: "case",
            rows: [
              { from: "proc", to: "case", label: "Request session context" },
              { from: "case", to: "proc", label: "Context ID → ThreadLocal", reply: true },
            ],
          },
          { from: "proc", to: "doc", label: "Decompress and archive document" },
          { from: "doc", to: "proc", label: "Document reference", reply: true },
          {
            frame: "alt",
            label: "Valid",
            from: "mq",
            to: "pipe",
            rows: [
              { from: "proc", to: "pipe", label: "Write transaction, trigger job" },
              { from: "proc", to: "case", label: "Create processing case" },
              { from: "proc", to: "mq", label: "Acknowledge (commit read)" },
            ],
            branches: [
              {
                label: "Validation error",
                rows: [
                  { from: "proc", to: "case", label: "Create exception case" },
                  { from: "proc", to: "mq", label: "Publish to error queue and acknowledge" },
                ],
              },
              { label: "Unhandled exception", rows: [{ from: "proc", to: "mq", label: "Log and back out (DLQ / retry)" }] },
            ],
          },
          { note: "ThreadLocal context cleared in a finally block", at: "proc", w: 290 },
        ],
      },
    ]}
  />
);

export default ConcurrentProcessing;
