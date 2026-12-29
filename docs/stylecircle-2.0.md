# StyleCircle 2.0 — product direction

Goal: launch a genuinely useful free wardrobe app that also demonstrates engineering quality and can become a sustainable business. Preserve the capstone as the baseline; land changes through the 2.0 branch.

## First milestone: mobile-first visual identity
- A refined beige, sand, linen, taupe and espresso palette, keeping the existing illustrated assets.
- Core navigation plus a More menu, with bottom tabs at mobile widths.
- Dashboard with real authenticated closet, saved outfit and favorite counts. Loading or unavailable counts are not presented as zero.
- Original animated closet welcome with replay and skip options, clearer sign-in, password visibility control.
- Existing routes and backend functionality retained.

## Next milestones before store submission
1. Complete real-device QA on the existing screens (including photo imports, outfit builder, FitCheck, and virtual try-on), then refine those flows.
2. Choose the mobile architecture after testing the current product; compare Capacitor reuse against a native Expo frontend sharing the existing REST API. Neither native binary nor store submission exists yet.
3. Add production account settings, account deletion with data and image cleanup, recovery, secure mobile token storage, and session expiration UX.
4. Review authorization, upload limits, accessibility, crash/error reporting, backup/restore, and scalability.
5. Add community reporting, blocking and moderation with operational procedures.
6. Confirm contributors' ownership/permission, app name availability, third-party asset and model rights, privacy policy, consent and retention for photos. Replace unstable public inference queues with a vetted production provider before promising reliable try-on.
7. Beta test with genuine users, track core task completion and retention, then prepare store screenshots, review accounts and required disclosures.
8. Keep core wardrobe features free. Evaluate optional AI credits or premium tools only after measuring usage and inference costs; do not enable payments until a compliant, tested billing plan is defined.

No changes to the production database, deployment, billing, or store accounts in this milestone.
