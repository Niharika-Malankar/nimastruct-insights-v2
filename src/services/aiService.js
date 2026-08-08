/**
 * AI analysis service.
 *
 * All AI access is funnelled through this module so a real structural vision
 * API can be wired in later without touching any UI component.
 * Secrets must never live in frontend code - a real integration should call a
 * server function that reads the key from an environment variable.
 */

export const AI_PROVIDER = import.meta.env.VITE_AI_PROVIDER ?? "mock";

const MOCK_OBSERVATIONS = [
  {
    observation: "Possible visible surface crack detected.",
    category: "Crack",
    severity: "Moderate",
    confidence: 82,
    notes:
      "Linear discontinuity observed on the component face; width could not be measured from the image.",
  },
  {
    observation: "Possible cover spalling with exposed aggregate detected.",
    category: "Spalling",
    severity: "High",
    confidence: 77,
    notes:
      "Loss of surface material visible; verify cover depth and reinforcement condition on site.",
  },
  {
    observation: "Possible dampness and efflorescence pattern detected.",
    category: "Dampness / Seepage",
    severity: "Moderate",
    confidence: 74,
    notes: "Staining pattern consistent with moisture ingress; source of water must be verified.",
  },
  {
    observation: "Possible corrosion staining near the reinforcement zone detected.",
    category: "Corrosion",
    severity: "High",
    confidence: 80,
    notes:
      "Rust-coloured staining visible; a half-cell potential survey is suggested for confirmation.",
  },
];

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function pickMock(seed = "") {
  const index =
    Math.abs(Array.from(String(seed)).reduce((acc, ch) => acc + ch.charCodeAt(0), 0)) %
    MOCK_OBSERVATIONS.length;
  return MOCK_OBSERVATIONS[index];
}

/**
 * Analyse a structural image and return a PRELIMINARY observation.
 * The result is never a final safety decision - an engineer must verify it.
 */
export async function analyzeStructuralImage({ fileName = "", component = "Component" } = {}) {
  await wait(1600);
  if (AI_PROVIDER !== "mock") {
    throw new Error("AI analysis could not be completed. Please try again.");
  }
  const mock = pickMock(fileName + component);
  return {
    status: "Preliminary — Engineer verification required.",
    component,
    observation: mock.observation,
    category: mock.category,
    severity: mock.severity,
    confidence: mock.confidence,
    notes: mock.notes,
    generatedAt: new Date().toISOString(),
  };
}

/**
 * Tidies up engineer-entered building details. It may only reformat or clarify
 * text the user already entered - it must never invent engineering information.
 */
export async function improveInspectionDetails(details) {
  await wait(900);
  const clean = (value) =>
    String(value ?? "")
      .replace(/\s+/g, " ")
      .trim()
      .replace(/^./, (c) => c.toUpperCase());
  return {
    ...details,
    buildingName: clean(details.buildingName),
    location: clean(details.location),
    ownerName: clean(details.ownerName),
    inspectorName: clean(details.inspectorName),
  };
}

/** Assistant replies. Never issues a final structural safety certificate. */
export async function askInspectionAssistant(question) {
  await wait(1100);
  return {
    answer:
      `Based on the inspection record, here is a preliminary note on "${question.slice(0, 80)}": ` +
      "review the flagged component against IS 456 serviceability limits, record crack width with a gauge, " +
      "and capture a close-range photograph for the report. I cannot issue a structural safety certificate — " +
      "the final assessment must be made and signed by a qualified structural engineer.",
    preliminary: true,
  };
}
