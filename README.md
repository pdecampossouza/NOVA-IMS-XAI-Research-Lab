# XAI Research Lab — NOVA IMS (2026–2027)

Instructor-review preview v0.2. A static, responsive website for the research project in Explainable Artificial Intelligence. No backend, account, analytics, Python installation or CDN is required to run the browser demonstrations.

## Preview locally

Extract the ZIP, keeping the directory structure. Open `index.html` in a modern browser. Alternatively, in the extracted directory run `python -m http.server 8000` and visit `http://localhost:8000/`. The only network links are optional external scientific references. Topic shortlists are stored locally in the browser; they do not register or reserve a topic.

## Publish after instructor approval

1. Create a separate GitHub repository, suggested name `NOVA-IMS-XAI-Research-Lab`.
2. Upload the contents of the extracted directory (including `guides/`, `index.html` and `.nojekyll`) to the repository root on `main`. Preserve relative paths. Do not upload the instructor's private workbooks, results, datasets or instructor-only ZIPs.
3. In repository Settings > Pages, choose Deploy from a branch, `main`, `/ (root)`, and save. GitHub Pages requires suitable repository visibility/account settings; publication is public when enabled on a public repository.
4. Review the rendered site and all links on the deployed URL. Link it from Moodle only after instructor release approval.

Expected address if the repository is created under `pdecampossouza`: `https://pdecampossouza.github.io/NOVA-IMS-XAI-Research-Lab/`. GitHub Pages is configured for this repository; deployment status is verified separately.

## Files

- `index.html`, `style.css`, `app.js`, `favicon.svg`: site and interaction layer.
- `lab-math.js`: deterministic educational calculations.
- `course-data.js`: 30 research topics, 32 approved areas and 10 milestones, transcribed from the student-facing catalogue and portal.
- `guides/`: four energy-XAI-aligned subkit PDFs (review drafts), IEEE template and Overleaf ZIP.
- `tests/math.test.js`: independent invariants and regression tests (`node tests/math.test.js`).

## Mandatory integrated capstone scope

Every group uses the approved IEFS release and one allocated Portuguese CP4 dataset (E-REDES electricity consumption + Open-Meteo weather and calendar). Part A reproduces the common high-demand benchmark; Part B answers one X01–X30 explainability question using evidence from the same regional data/model. Neither an unrelated public dataset nor a synthetic-only study satisfies Part B. Controlled examples may supplement, never replace, real regional evidence. X09 may use continuous MWh regression on the same CP4 as an isolated, approved extension; X29 may use an approved additional source CP4. Preserve chronological splits, past-only inputs, frozen Part A, validation-only choices and the historical pilot. [Research scope](guides/RESEARCH_SCOPE.md).

## Scientific scope

All eight interactive demos are synthetic and intentionally small. SHAP is exact Shapley attribution for a specified single-reference coalition game, not a call to the production SHAP library. LIME is a transparent continuous-feature weighted ridge demonstration with a fixed perturbation grid. Integrated Gradients uses the analytic gradient and numerical quadrature. Anchor concepts are a fixed-grid candidate-condition audit, not the full Anchors search algorithm. Fuzzy examples implement declared one-dimensional Gaussian metrics or toy normalized inference; they do not run IEFS models. The eight labs are not research results or solutions to the capstone.

Sources: course Subkits 1–4 (v0.1), Student Research Portal, official IEFS metric contract at https://github.com/pdecampossouza/IEFS/blob/main/docs/METRICS.md; papers linked in each lab. The handbook still contains the historical, publicly documented Lisbon pilot and the earlier proposed protocol. It must be synchronized with the frozen v0.4 course protocol before release. The site does not contain newer private pilot results, regional CSVs, grades or student data.

## Before publishing

- Obtain instructor approval of the preview and guide versions; replace outdated subkit PDFs with synchronized releases.
- Verify installation packages on Windows/macOS and confirm course rules, deadlines, group size, grading proposals and official portal/Moodle links. The 30 primary regions and 2 reserves are already approved; individual group allocations remain pending.
- Keep the official frozen data packages and assessment administration in the authorized course distribution channel.
- Review attribution, licensing and institutional identity before public release; do not imply that this independent course resource is an official institutional website.

The energy-XAI scope revision preserves the existing design, demo calculations, region catalogue and historical benchmark. The technical handbook remains a historical reference pending full synchronization with the approved runner.
