// Publishing gate: nothing client-, partner- or environment-specific may reach the public site.
// Checks the rendered page and every source and public text file.
//
// Generic patterns live here. Names (organisations, products, people, places) live in
// sanitise.local.json at the project root, which is git-ignored so the list itself is never
// published: { "terms": ["regex", ...] }, matched case-insensitively.
import fs from "fs";
import path from "path";
import { render } from "@testing-library/react";
import App from "./App";

const ROOT = path.resolve(__dirname, "..");
const LOCAL_TERMS = path.join(ROOT, "sanitise.local.json");

const GENERIC = [
  /\b[a-z]{2}-(north|south|east|west|central|southeast|northeast)-\d\b/i, // AWS regions
  /\b\d{12}\b/, // AWS account ids
  /\barn:aws:/i,
  /\b(10|172|192)\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/, // private IPs
  /\b04\d{2}\s?\d{3}\s?\d{3}\b/, // AU mobile numbers
];

const hasLocalTerms = fs.existsSync(LOCAL_TERMS);
const NAMED = hasLocalTerms ? JSON.parse(fs.readFileSync(LOCAL_TERMS, "utf8")).terms.map((t) => new RegExp(t, "i")) : [];

const SCAN_DIRS = ["src", "public"];
const TEXT_EXT = /\.(js|jsx|css|html|json|txt|svg|md)$/i;

const listFiles = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? listFiles(full) : [full];
  });

const sourceFiles = () =>
  SCAN_DIRS.flatMap((d) => listFiles(path.join(ROOT, d)))
    .filter((f) => TEXT_EXT.test(f))
    // Embedded binary (data: URLs for audio, images, fonts) is not text and would only give false matches,
    // and the HTML entity for "&" is markup, not a name.
    .map((f) => [
      path.relative(ROOT, f),
      fs
        .readFileSync(f, "utf8")
        .replace(/data:[a-z]+\/[a-z0-9.+-]+;base64,[A-Za-z0-9+/=]+/gi, "data:")
        .replace(/&amp;/g, "&"),
    ]);

// Report which file and which pattern number matched, never the matched text itself.
const findHits = (patterns, label, text) =>
  patterns.map((re, i) => (re.test(text) ? `${label}: pattern #${i + 1}` : null)).filter(Boolean);

const renderedText = () => {
  render(<App />);
  return document.body.textContent;
};

test("rendered page and source files have no generic identifiers", () => {
  const hits = [
    ...findHits(GENERIC, "rendered page", renderedText()),
    ...sourceFiles().flatMap(([f, text]) => findHits(GENERIC, f, text)),
  ];
  expect(hits).toEqual([]);
});

(hasLocalTerms ? test : test.skip)("rendered page and source files have no named terms (sanitise.local.json)", () => {
  const hits = [
    ...findHits(NAMED, "rendered page", renderedText()),
    ...sourceFiles().flatMap(([f, text]) => findHits(NAMED, f, text)),
  ];
  expect(hits).toEqual([]);
});

test("diagrams are inline SVG, not raster images in public/", () => {
  const dir = path.join(ROOT, "public", "diagrams");
  expect(fs.existsSync(dir) ? fs.readdirSync(dir) : []).toEqual([]);
});

test("public folder ships no diagram source files", () => {
  const sources = listFiles(path.join(ROOT, "public")).filter((f) => /\.(drawio|puml|plantuml|vsdx)$/i.test(f));
  expect(sources).toEqual([]);
});

test("public folder ships no video files (videos live on YouTube)", () => {
  const videos = listFiles(path.join(ROOT, "public")).filter((f) => /\.(mp4|webm|mov|m4v|mkv|avi)$/i.test(f));
  expect(videos).toEqual([]);
});
