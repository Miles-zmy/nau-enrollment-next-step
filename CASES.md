# Cases

Each case: source/date | input | expected | basis. Synthetic cases are labeled; they are not real student errors.
No personal information is included.

## Official wording (NAU pages, checked 2026-12-17)
1. "Error: You cannot add this class due to a time conflict with class ####. Select another class."
   Expected: time-conflict. Basis: Registrar wait list FAQ; LOUIE Time Conflict transcript.
2. "Error: You are unable to enroll in this class at this time. Available seats are reserved and you do not meet the reserve capacity requirements."
   Expected: not covered (reserve capacity is not ordinary full). Basis: Registrar wait list FAQ.
3. "Requisites for the class are not met." (waitlist check list wording)
   Expected: prerequisite. Basis: Registrar wait list FAQ.

## Personal case (1, de-identified)
4. Prerequisite block on a Spring 2027 math course; resolved by advisor on the backend.
   Expected: prerequisite path; tool cannot know the backend cause. Exact error text not recorded — marked as recollection, not verbatim.

## Synthetic boundary cases (constructed from official rules, not real errors)
5. "Instructor or Department Consent Required" -> not covered (consent is not prerequisite).
6. "A hold has been placed on your record" -> not covered.
7. "You cannot add this class due to a hold" -> not covered.
8. "You do not have permission to enroll in this class" -> not covered in v1 scope.
9. Empty / unrelated text -> not covered.

Run: node test.mjs (10 automated checks: 6 category + 4 traps).
