import AgenticPatterns from "./AgenticPatterns";
import ConcurrentProcessing from "./ConcurrentProcessing";
import IntegrationPatterns from "./IntegrationPatterns";
import PlatformArchitecture from "./PlatformArchitecture";
import PrivateKeyJwt from "./PrivateKeyJwt";
import VolumeTesterFlow from "./VolumeTesterFlow";

// Diagram id (as used in content.js) → SVG component.
export const DIAGRAMS = {
  "agentic-patterns": AgenticPatterns,
  "integration-philosophy": IntegrationPatterns,
  "platform-architecture": PlatformArchitecture,
  "private-key-jwt": PrivateKeyJwt,
  "throughput-tactical-improvements": ConcurrentProcessing,
  "volume-tester-flow": VolumeTesterFlow,
};
