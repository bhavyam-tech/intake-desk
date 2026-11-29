# Intake Desk — Request triage

[Open the live app](https://bhavyam-tech.github.io/intake-desk/capstone/)

Student-services coordinators receive short requests across multiple desks. This tool suggests a destination, explains which vocabulary was recognized, and prepares a handoff after the operator reviews the suggestion. It uses fictional training examples and keeps requests in the browser.

## Run
From the repository root run `python -m http.server 8000` and open http://localhost:8000/capstone/. No installation or keys are needed. Run `node --test --experimental-test-coverage capstone/model.test.mjs` with Node 22+.

## Architecture and model
index.html provides native labelled controls. ui.mjs manages input, operator overrides and the handoff. model.mjs trains a multinomial naive Bayes classifier on 18 labelled examples using additive smoothing. It ranks destinations by the log likelihood of known words. Unknown vocabulary and close scores trigger manual review. There is no LLM prompt. Nothing is transmitted to a desk.

## Verification and limitations
Six model and handoff tests passed, covering 100% of model lines and 94.12% of model branches. This measures code paths, not predictive accuracy. The English-only synthetic dataset is small; recognition of a term does not establish correctness. Evaluate with labelled held-out requests before real operational use. Drafts disappear on reload.

## Operations
GitHub Pages publishes the main branch. Check its deployment status in Actions. Smoke-test a known ticket, an unknown ticket and a manual override after release. To roll back, revert the release commit on main and verify the previous Pages deployment is live.