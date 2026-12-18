# NAU Enrollment Next-Step

Paste a LOUIE enrollment error, get a next-step card: what the restriction likely is,
what is still uncertain, who to contact first, what materials to prepare, and the NAU
source page behind every claim.

**Not an official NAU tool.** It does not connect to LOUIE, submit requests, or decide
approvals. Rules decide the path; there is no AI judgment in v0.

## Covered in v0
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
- LOUIE Course Permissions Error transcript — https://in.nau.edu/wp-content/uploads/sites/162/2022/02/Course-Permissions-Error-Transcript.pdf
- LOUIE Time Conflict Errors transcript — https://in.nau.edu/wp-content/uploads/sites/162/2022/02/Time-Conflict-Errors-Transcript.pdf
- Registrar Forms and policies — https://in.nau.edu/registrar/forms-and-policies/

## Verification & Limitations (updated 2026-12-17)

### Verified (reproducible)
- Every routing branch maps to an official NAU Registrar or FCB Advising page (sources above, checked 2026-12-17).
- 10 automated checks (`node test.mjs`): 6 category cases + 4 near-miss traps (consent required, reserve capacity, hold) that must return "not covered".
- Case list with sources and expected outputs: CASES.md (official wording, 1 de-identified personal case, labeled synthetic boundary cases).

### NOT verified
- No user interviews or external user testing. Time saved is unmeasured (待实测); no savings are claimed.
- Only 3 error categories. Unmatched errors fail closed ("not covered") instead of guessing.
- Repo traffic is not usage; without usage data, real-world effect is unknown.

### Stop / pivot criteria (written before observing)
- One reproducible misleading recommendation: pause expansion, fix or narrow rules.
- Spring 2027 add/drop window passes with only self-testing: stop adding features, archive as a sourced reference page.
