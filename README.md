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

## Validation — time savings: TO BE MEASURED (待实测)
No savings are claimed until real cases are timed.
| Case (de-identified) | Time to correct next step, no tool | With prototype | Wrong path? | Extra questions needed |
|---|---|---|---|---|
| _pending: interview 5 students who hit an enrollment error_ | | | | |
