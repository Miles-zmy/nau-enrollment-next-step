# NAU Enrollment Next-Step

Paste a LOUIE enrollment error, get a next-step card: what the restriction likely is,
what is still uncertain, who to contact first, what materials to prepare, and the NAU
source page behind every claim.

**Not an official NAU tool.** It does not connect to LOUIE, submit requests, or decide
approvals. Rules decide the path.

## Archive note (2026-12-18)

This project is archived and no longer maintained.

- **Why it was built:** LOUIE enrollment errors are terse and rarely say who can actually help. This prototype turned three covered errors into a next-step card citing official NAU sources, and failed closed ("not covered") on everything else instead of guessing.
- **Why it stopped:** It only ever covered three error categories, with no external user testing and no usage data to show it helped anyone. The rules also need rechecking against official pages every term. Without evidence of real use, expanding coverage or maintaining it further was not justified.
- **Why the AI fallback was removed:** Unmatched errors are exactly where a language model is most likely to invent policy, deadlines, or approval status, and its answers could not be verified against a student's actual record. It also required sending pasted error text to a third-party model and maintaining an API key and upstream model. Presenting unverifiable guesses as guidance was worse than saying "not covered" and pointing to an advisor, so the AI button, the fetch call, and the Worker behind them were removed.
- **Why no seat alerts or waitlist predictions:** Seat alerts would require repeatedly checking LOUIE or an unofficial data source, which this static page cannot do reliably or appropriately. Waitlist predictions would be speculation: there is no dependable data here on queue movement or other students' behavior, and a made-up probability could mislead students about their chances and timing.

## Covered in v1
- Class full → waitlist (incl. swap and the 9-unit cap that nothing overrides)
- Prerequisite / requisite not met → FCB online override form vs. department route
- Time conflict → section choice / swap; a permission number does not fix it

Anything else returns "not covered" instead of guessing.

## Run
Open `index.html` in a browser. Tests: `node test.mjs`.

## Sources (verified 2026-12-17)
- Registrar, Class wait list FAQs — https://in.nau.edu/registrar/class-wait-list-faq/
- FCB Resources and Policies — https://in.nau.edu/franke-advising/fcb-resources-and-policies/
- FCB Overrides — https://in.nau.edu/franke-advising/current-students/overrides/
- LOUIE Time Conflict Errors transcript — https://in.nau.edu/wp-content/uploads/sites/162/2022/02/Time-Conflict-Errors-Transcript.pdf
- Registrar Forms and policies — https://in.nau.edu/registrar/forms-and-policies/

## Verification & Limitations (updated 2026-12-17)

### Verified (reproducible)
- Every routing branch maps to an official NAU Registrar or FCB Advising page (sources above, checked 2026-12-17).
- Automated checks (`node test.mjs`): 3 positive category samples, official-wording variant, and near-miss/multi-error traps (consent, reserve capacity, hold, combined errors) that must return "not covered". Real-student validation: 0.
- Case list with sources and expected outputs: CASES.md (official wording, 1 de-identified personal case, labeled synthetic boundary cases).

### NOT verified
- No user interviews or external user testing. Time saved is unmeasured (待实测); no savings are claimed.
- Only 3 error categories. Unmatched errors fail closed ("not covered") instead of guessing.
- Repo traffic is not usage; without usage data, real-world effect is unknown.

### Stop / pivot criteria (written before observing)
- One reproducible misleading recommendation: pause expansion, fix or narrow rules.
- Spring 2027 add/drop window passes with only self-testing: stop adding features, archive as a sourced reference page.
