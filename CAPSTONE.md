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
- [x] Keyboard audit improvement: after requesting a suggestion at 375 px width, focus previously stayed on “Suggest a desk”. Focus now moves directly to the desk selector so the operator can immediately correct the prediction. A second Chrome run verified the new focus target and the handoff flow; axe again reported 20 passing rules and zero violations in that state.
- [x] Review the supplied PageSpeed Insights screenshots of the deployed app. Both mobile and desktop screenshots show Performance 100, Accessibility 100, Best Practices 100 and SEO 90. The mobile lab run shows 0.8 s largest contentful paint, 0 ms blocking time and zero layout shift. Desktop largest contentful paint is 0.2 s. No real-user field data was available.
- [x] Personal reflection reviewed and included below.

## Reflection

The hardest part for me was deciding when the app should suggest a desk and when it should ask for manual review. For example, “My stipend letter is missing” could be a funding question or a document request. Both interpretations make sense. That’s why I wanted the coordinator to see the suggestion and be able to change it before preparing the handoff.

Next time, I’d write down more of these mixed cases before building the app. I’d keep some examples out of the training data and use them only for testing. That would tell me how well the model handles a student phrasing a familiar problem in a new way.

I was surprised that a useful AI feature could run entirely in the browser. For a small task like routing a request, a lightweight model could give the coordinator a starting point while keeping the student’s message on the device.
