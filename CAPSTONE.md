# Intake Desk · Student request triage

Student-services coordinators need to route short requests before a specialist can act. This capstone draws on admissions coordination and gives an operator a suggested desk, recognized terms, an override and a copyable handoff. It is a small, independently runnable frontend in the existing Intake Desk repository.

[Application](https://bhavyam-tech.github.io/intake-desk/capstone/) · [Setup, architecture, model and limitations](capstone/README.md) · [Tests](capstone/model.test.mjs) · [Mobile performance reports](https://github.com/bhavyam-tech/intake-desk/actions/workflows/capstone-audit.yml)

## Verification
- Six Node tests passed. Model line coverage was 100%, branch coverage 94.12%, function coverage 100%. These figures describe the model module only.
- A headless Chrome test at 375 × 812 entered a stipend-payment query, verified the suggested Funding desk, selected Manual review and verified the generated handoff.
- axe-core 4.12.1 checked the completed handoff state against WCAG 2.0/2.1 A and AA tags: 20 passing rules and zero reported violations. Automated tests do not establish complete WCAG conformance.
- Manual review is available for unseen or ambiguous vocabulary. Editing a request clears the old prediction and handoff. No account, secret or third-party model endpoint is required.

## Deployment checklist
- [x] Synthetic training records and public source reviewed.
- [x] Model tests and mobile-width critical flow passed locally.
- [x] Static frontend and documentation committed to the Pages publishing branch.
- [x] Rollback documented: revert the capstone release commit on main, wait for Pages deployment, then check the homepage and an existing assignment URL.
- [ ] Review the public mobile Lighthouse report and document a measured improvement.
- [ ] Add the intern’s personal reflection before submission.
