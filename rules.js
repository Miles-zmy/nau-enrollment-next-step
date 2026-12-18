// NAU Enrollment Next-Step — rule engine (v0 prototype)
// Rules decide the path; no AI judgment. Every card cites its NAU source.
// Sources verified 2026-12-17 against in.nau.edu (Registrar + FCB Advising).

const SOURCES = {
  waitlist: "https://in.nau.edu/registrar/class-wait-list-faq/",
  fcbPolicies: "https://in.nau.edu/franke-advising/fcb-resources-and-policies/",
  fcbOverrides: "https://in.nau.edu/franke-advising/current-students/overrides/",
  permissionError: "https://in.nau.edu/wp-content/uploads/sites/162/2022/02/Course-Permissions-Error-Transcript.pdf",
  timeConflictError: "https://in.nau.edu/wp-content/uploads/sites/162/2022/02/Time-Conflict-Errors-Transcript.pdf",
  registrarForms: "https://in.nau.edu/registrar/forms-and-policies/",
};

const RULES = [
  {
    id: "full-waitlist",
    label: "Class full — waitlist path",
    patterns: [/class is full/i, /wait ?list if class is full/i, /no (available )?seats/i, /enrollment capacity/i],
    card: {
      likely: "The section appears full. Capacity is the visible blocker; other blockers may still apply.",
      uncertain: "Whether a waitlist exists for this section, and your position if you join.",
      nextSteps: [
        "In LOUIE, re-add the class and check \u201CWait List if Class is Full\u201D at Step 1.",
        "If you are already enrolled in another section, or this class conflicts with an enrolled class, use Swap instead of a plain waitlist add — without swap, a time conflict means you will never be auto-enrolled.",
        "Before joining: confirm this section offers a waitlist, and that no other blocker applies (unmet requisites, consent required, or an enrollment hold can each prevent joining; if a permission number is required, obtain it first and enter it when you join).",
        "FCB only: do not ask FCB faculty for an override because a class is full; FCB policy says full classes go to the waitlist. Other colleges may differ.",
      ],
      contact: "Nobody yet — waitlist first. If you need the class to graduate, join the waitlist and tell your advisor.",
      materials: ["Nothing to submit. Keep your schedule conflict-free so auto-enrollment can run."],
      limits: [
        "Waitlist cap is 9 units per term and cannot be overridden by any override or permission number.",
        "Last day to join a waitlist is 11:59 p.m. one day before the add/drop deadline.",
      ],
      sources: [SOURCES.waitlist, SOURCES.fcbPolicies],
    },
  },
  {
    id: "prerequisite",
    label: "Prerequisite / requisite not met",
    patterns: [/requisites? (for the class )?are not met/i, /(pre-?)?requisites? (have )?not (been )?met/i, /have not (met|completed) the (pre-?)?requisite/i],
    card: {
      likely: "LOUIE does not see the prerequisite as satisfied. One possible cause is transfer credit not yet posted or not recognized; the error alone does not prove the cause.",
      uncertain: "Whether you actually completed an equivalent course; the tool cannot check your record.",
      nextSteps: [
        "Check whether the prerequisite (or its transfer equivalent) appears on your NAU record.",
        "For FCB courses (ACC, ECO, ENT, FIN, HA, ISM, MGT, MKT): faculty do not review overrides — use the FCB online override form.",
        "For non-FCB courses: contact that department directly.",
      ],
      contact: "FCB Office of Advising and Academic Support (online override form) for FCB prefixes; otherwise the offering department.",
      materials: [
        "Proof of enrollment in / completion of the prerequisite course.",
        "Evidence of why you cannot enroll on your own (FCB requires it).",
      ],
      limits: [
        "If the class also has a waitlist and you do not meet the override conditions, FCB directs you to the waitlist instead.",
        "An override request does not guarantee approval.",
      ],
      sources: [SOURCES.fcbOverrides, SOURCES.fcbPolicies],
    },
  },
  {
    id: "time-conflict",
    label: "Time conflict",
    patterns: [/time conflict/i, /cannot add this class due to a time conflict/i],
    card: {
      likely: "The class overlaps a class you are already enrolled in. In the standard LOUIE wording, the 4-5 digit number names the conflicting enrolled class.",
      uncertain: "Which of the two classes you actually want to keep — that is your call, not the tool's.",
      nextSteps: [
        "Pick a different section, or drop/swap the conflicting class.",
        "Waitlisting with a conflict only works through Swap: if a seat opens, swap enrolls you and drops the other class. A plain waitlist add will never auto-enroll you while the conflict stands.",
        "A permission number does not fix a time conflict.",
      ],
      contact: "Nobody for the section/swap route. If you instead request a time-conflict exception, contact the offering department: the Registrar Override Authorization form lists time conflict as a category and needs the required signatures and department stamp.",
      materials: ["If you pursue the paper override: completed Override Authorization form with signatures and department stamp."],
      limits: ["Waitlist auto-enrollment checks time conflicts before enrolling you."],
      sources: [SOURCES.timeConflictError, SOURCES.waitlist, SOURCES.registrarForms],
    },
  },
];

function classify(errorText) {
  const text = String(errorText || "").trim();
  if (!text) return { matched: [], unknown: true, reason: "No error text provided." };
  const BLOCKERS = [/\bhold\b/i, /consent required/i, /reserve capacity/i, /reserved and you do not meet/i, /corequisite/i];
  const blocker = BLOCKERS.some((p) => p.test(text));
  const matched = RULES.filter((r) => r.patterns.some((p) => p.test(text)));
  if (blocker && matched.length > 0) {
    return { matched: [], unknown: true, reason: "Not enough to decide: the text mentions an uncovered blocker (hold, consent, reserve capacity, or corequisite) alongside a covered keyword. Resolve or identify the uncovered blocker first; a single path would mislead." };
  }
  if (matched.length > 1) {
    return { matched: [], unknown: true, reason: "Multiple restrictions appear in one paste (" + matched.map((m) => m.label).join("; ") + "). Order matters and this tool cannot sequence them safely. Handle one error at a time or ask your advisor." };
  }
  if (matched.length === 0) {
    return {
      matched: [],
      unknown: true,
      reason:
        "No rule matched. This tool only covers full/waitlist, prerequisite, and time-conflict errors. Paste the exact LOUIE error text, or ask your advisor — do not guess a path.",
    };
  }
  return { matched: matched.map((r) => ({ id: r.id, label: r.label, card: r.card })), unknown: false };
}

if (typeof module !== "undefined") module.exports = { classify, RULES, SOURCES };
