import { createRequire } from "node:module";
const { classify } = createRequire(import.meta.url)("./rules.js");
const cases = [
  ["Error: You cannot add this class due to a time conflict with class 1234. Select another class.", ["time-conflict"]],
  ["Requisites for the class are not met.", ["prerequisite"]],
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
process.exit(fail ? 1 : 0);
