import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { buildTutorBrief } from "./tutor-brief.ts";
import type { Question } from "./types.ts";

const question: Question = {
  id: "c-sample-1",
  section: "clinical",
  concept: "needle-direction",
  stem: "Which way do the needles point?",
  choices: ["Toward the hand", "Downstream, tip toward the heart", "Whichever is closer", "Only in a graft"],
  answer: 1,
  explain: "UNIQUE_EXPLAIN_TOKEN downstream toward the heart.",
  closer: "UNIQUE_CLOSER_TOKEN",
};

const base = {
  question,
  order: [0, 1, 2, 3] as [number, number, number, number],
  mode: "full" as const,
  setSection: "clinical" as const,
  index: 3,
  total: 24,
};

describe("buildTutorBrief", () => {
  it("teaches the exam and hides the key before she answers", () => {
    const brief = buildTutorBrief({ ...base, picked: null });
    assert.match(brief, /Certified Clinical Hemodialysis/);
    assert.match(brief, /Clinical/);
    assert.match(brief, /Technical/);
    assert.match(brief, /Environment/);
    assert.match(brief, /Role/);
    assert.match(brief, /0\.1 mg\/L/);
    assert.match(brief, /50 CFU\/mL/);
    assert.ok(brief.includes(question.stem));
    assert.match(brief, /Do not name the letter/);
    assert.equal(brief.includes("UNIQUE_EXPLAIN_TOKEN"), false);
    assert.equal(brief.includes("UNIQUE_CLOSER_TOKEN"), false);
    assert.equal(brief.includes("The correct choice"), false);
  });

  it("includes the official explanation only after she has answered", () => {
    const brief = buildTutorBrief({ ...base, picked: 0 });
    assert.match(brief, /UNIQUE_EXPLAIN_TOKEN/);
    assert.match(brief, /UNIQUE_CLOSER_TOKEN/);
    assert.match(brief, /The correct choice is B/);
    assert.match(brief, /does not match the key/);
  });
});
