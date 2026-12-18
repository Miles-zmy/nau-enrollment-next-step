import { createRequire } from "node:module";
const { classify } = createRequire(import.meta.url)("./rules.js");
const cases = [
  ["Error: You cannot add this class due to a time conflict with class 1234. Select another class.", ["time-conflict"]],
  ["Requisites for the class are not met.", ["prerequisite"]],
  ["Error: Unable to add the class - requisites have not been met.", ["prerequisite"]],
  ["You do not have permission to enroll in this class.", []],
  ["This class is full. You may wait list if class is full.", ["full-waitlist"]],
  ["Something completely unrelated happened.", []],
  ["", []],
];
let fail = 0;
for (const [input, expect] of cases) {
  const got = classify(input).matched.map((m) => m.id);
  const ok = JSON.stringify(got) === JSON.stringify(expect);
  console.log(ok ? "PASS" : "FAIL", JSON.stringify(input.slice(0, 50)), "->", got.join(",") || "(unknown)");
  if (!ok) fail++;
}

// near-miss traps must NOT match
const traps = [
  "Instructor or Department Consent Required for this class.",
  "Available seats are reserved and you do not meet the reserve capacity requirements.",
  "A hold has been placed on your record.",
  "You cannot add this class due to a hold.",
  "Error: You have a hold on your record. Help page says Wait List if Class is Full.",
  "Error: Available seats are reserved and you do not meet the reserve capacity requirements. Enrollment capacity: 40.",
  "Error: Requisites for the class are not met. Error: You have a hold on your record.",
  "Error: This class is full. Error: Requisites for the class are not met.",
];
for (const input of traps) {
  const got = classify(input).matched.map((m) => m.id);
  const ok = got.length === 0;
  console.log(ok ? "PASS" : "FAIL", "trap:", input.slice(0,50), "->", got.join(",") || "(unknown)");
  if (!ok) process.exitCode = 1;
}

process.exit(fail || process.exitCode ? 1 : 0);
