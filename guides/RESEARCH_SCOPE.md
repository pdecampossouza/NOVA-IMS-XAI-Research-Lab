# Integrated Energy Explainability Research Project — instructor review v0.2

**One empirical domain, one scientific platform, 30 research questions.** Every team works with the instructor-approved IEFS library and its allocated Portuguese CP4 (postal area), using actual E-REDES electricity consumption, Open-Meteo weather and known calendar covariates. Part A is the common chronological high-demand classification benchmark. Part B is the team's XAI question applied to the *same* regional data/model evidence; it is not a separate dataset assignment. Submit one IEEE-style paper with distinguishable methods/results and integrated interpretation.

## Non-negotiable scientific boundaries

- Preserve the approved Part A dataset, preprocessing, six-hour UTC task, split, threshold, seeds, baselines and validation-only selection. Use the approved frozen release and authorized test workflow; no future information or test tuning.
- Demonstrate a topic-specific regional result (including null results, errors, unavailable metrics or absent events). Synthetic and controlled replay experiments are complementary, not substitutes; define them on development data and keep them separate from the common benchmark. For X09, use continuous MWh of the same CP4 with a verified affine adapter and a separate regression evaluation. For X29, an approved source CP4 may supplement the allocated target CP4.
- Assess explainability, faithfulness, predictive performance, coverage and uncertainty separately; explain learned patterns using physical units and appropriate rule/feature evidence. Do not equate observed associations with causal effects, natural temporal changes with known drift, or aggregate energy strata with demographic fairness. No operational forecasting or deployment validation is claimed.
- The original Lisbon pilot (CP4 1000), and instructor-only CP4 3000/4000, remain reference examples, not allocation options. 30 primary and 2 reserve CP4 packages are approved; individual allocations and official assessment instructions remain subject to Moodle release. No student-level information is collected here.
- The scientific question and real energy evidence can support future research in interpretability methods and interpretable energy modelling. Assessment is independent of positive outcomes and any subsequent research participation. Scholarly reuse of coursework requires appropriate institutional permission and voluntary informed agreement, independent of grades and attribution.

## Topic-specific minimum evidence

### X01 — Accuracy-Conditioned Structural Simplicity

**Question:** Under a fixed predictive-loss allowance, how much structural complexity can be avoided, and does the answer change with the available feature set?

**Data:** Assigned CP4, feature sets A and B; use the existing validation grid and the fixed calendar comparator.

**Minimum:** How do actual rule counts and effective lengths change across existing rule caps? Plot validation BA vs complexity for both feature sets; compare with the calendar baseline. Required regional evidence: Compare the accuracy-complexity trade-off of the selected regional models and interpret the compact rules in physical feature units.

**Evidence:** BA-versus-rule-count curves with seed variability; table of eligible configurations, terms per rule and total terms; one decision rationale per feature set.

**Guardrail:** Do not optimize a new learner here (X23) or invent a new selection policy (X25).

### X02 — Rule Redundancy and Knowledge Compression

**Question:** Can a single predeclared redundancy-based compression operation reduce the rule base while preserving predictive behavior and explanation fidelity?

**Data:** Assigned region validation snapshots and a synthetic duplicate-rule control; choose one classifier only.

**Minimum:** Find redundant pairs on validation; compare geometric vs activation redundancy and remove or merge one candidate in a separately callable model variant. Required regional evidence: Demonstrate compression on the assigned CP4 and compare native scores, high-demand errors and rule coverage before and after the operation.

**Evidence:** Before/after rule matrices and counts; BA or disagreement, score distortion, coverage, consistency and run time; explain at least one changed prediction.

**Guardrail:** Keep original predictor; textual hiding is not pruning; predeclare merge/deletion policy.

### X03 — Geometric versus Functional Rule Distinguishability

**Question:** When do geometric, native activation and routing distinguishability agree, and what explains their disagreements?

**Data:** Assigned CP4 with a fixed bootstrap anchor set and moving past window; two-rule synthetic cases with controlled centers, widths and operators.

**Minimum:** Compare pairwise geometric, activation and routing matrices; construct examples where they disagree. Required regional evidence: Compare geometry, activation and routing on common regional anchor inputs; inspect actual energy/weather rule pairs.

**Evidence:** Three aligned pairwise heatmaps, valid pair counts, membership/activation curves and an agreement plot; runtime versus number of rules if feasible.

**Guardrail:** A common reference and feature space are mandatory; winner routing alone is not geometric separation.

### X04 — Feature-Level Membership Function Similarity

**Question:** Which feature-level overlap patterns most limit a meaningful linguistic distinction between rules?

**Data:** Assigned region, a small grid in the physical domain of two or three continuous features, and synthetic identical-center/different-width sets.

**Minimum:** Use per-feature membership curves and compare the width sensitivity of intersection and affinity; produce overlap heatmaps. Required regional evidence: Show membership curves in the physical units of actual regional weather/energy features and interpret overlapping linguistic labels.

**Evidence:** Membership curves in physical units; per-feature similarity matrices; collision table with centers, widths and labels; synthetic checks of symmetry and width sensitivity.

**Guardrail:** Existing joint metrics are not a validated partition naming scheme.

### X05 — Interpretability under Increasing Dimensionality

**Question:** How do additional nuisance dimensions affect geometric and functional interpretability of the regional energy classifier at matched structural capacity?

**Data:** Assigned CP4 and the common feature sets; add seeded, label-independent nuisance variables only in a separate regional topic variant. Synthetic examples may supplement the regional experiment.

**Minimum:** On the assigned CP4 compare 0, 2, 4 and 8 added nuisance dimensions (or a smaller justified grid), using one fixed IEFS architecture, matched rule caps, temporal split and seeds. Compare prediction and interpretability; include controlled geometry checks.

**Evidence:** Dimension-versus-BA, rule count, empirical coverage and distinguishability on the regional data; seed/reference sensitivity and runtime. Separate metric geometry from learned behavior.

**Guardrail:** Generate noise without future labels. Unequal feature spaces do not establish causal differences; never change the Part A benchmark.

### X06 — Semantic Consistency and Conflicting Rules

**Question:** In which circumstances can high overall consistency coexist with strong local disagreement between competing rules?

**Data:** Controlled two- and three-rule singleton classifiers and assigned regional validation snapshots.

**Minimum:** Construct rules with controlled overlap and same/opposite class preferences; compare both consistency summaries and inspect conflicts in regional models. Required regional evidence: Inspect conflicting rule pairs in the assigned CP4 and describe the weather/calendar regimes associated with conflicts.

**Evidence:** Overlap-versus-consistency curves; pairwise conflict map; valid pair counts; detailed local example and sensitivity to reference choice.

**Guardrail:** Use singleton classification for operational conflict. Affine regression is an optional separate investigation.

### X07 — Coverage, Completeness and Unknown Regions

**Question:** Which coverage diagnostic best identifies inputs outside the learned support, and under what assumptions?

**Data:** Assigned CP4 validation and test reference sets; feasible synthetic out-of-support points within a declared domain; separate categorical constraints.

**Minimum:** Contrast geometric, native and per-feature partition coverage on observed data and feasible synthetic out-of-support points. Required regional evidence: Evaluate coverage and errors on actual regional observations; compare feasible out-of-support controls without claiming full-domain completeness.

**Evidence:** Coverage-threshold curves, support/activation plot, minimum firing and error tables, with missing/out-of-domain cases clearly marked.

**Guardrail:** No claim of full-domain completeness or reliable extrapolation from empirical coverage.

### X08 — Linguistic Meaning of Data-Driven Membership Functions

**Question:** Do fixed data-derived and domain-informed labels produce stable, meaningful descriptions of the same learned premises?

**Data:** Assigned regional dataset and two continuous weather variables with physical units; include boundary, constant and binary-indicator examples.

**Minimum:** Compare fixed bootstrap terciles and domain-informed labels in physical units; inspect boundary cases and three rules. Required regional evidence: Render and compare linguistic labels for regional model rules in physical units using fixed development anchors.

**Evidence:** Paired rule cards, label-agreement table, example near boundaries, and term stability over at least two checkpoints with unchanged anchors.

**Guardrail:** Names describe centers; human comprehension requires actual evidence.

### X09 — Explainability of Takagi–Sugeno Consequents

**Question:** When do local affine coefficient descriptions and observed local output functions give different interpretations of continuous electricity consumption in the assigned CP4?

**Data:** Assigned CP4: a separate scalar regression extension with observed six-hour electricity consumption (MWh), the same past-only covariates and chronological boundaries. Use a verified IEFS-compatible affine adapter. Part A remains binary.

**Minimum:** Verify native prediction fidelity for one approved scalar affine model; run chronological prediction of continuous regional MWh; compare coefficient similarity with local-function agreement on a shared regional reference set.

**Evidence:** Regional MAE/RMSE and comparator, coefficient/function agreement matrices, local slices in physical units, fidelity residuals and slope impacts where applicable.

**Guardrail:** Never mix binary scores with affine slopes or compare MAE with BA. Verify adapter compatibility; fit scaling on bootstrap only. Coefficients do not imply causal effects.

### X10 — Global Feature Relevance versus Local Attribution

**Question:** How much do global parameter-based relevance rankings agree with local output sensitivity, and when do they diverge?

**Data:** Assigned CP4 validation snapshots; select two continuous features and representative cases, including errors; use a fixed feasible perturbation scale.

**Minimum:** Compare reported impacts with contribution-weighted impacts and controlled local perturbation effects on a fixed snapshot. Required regional evidence: Compare model relevance and local attributions for the same regional energy predictions, including an error if available.

**Evidence:** Feature rank comparison; per-case signed sensitivity and contribution plots; rank correlation only where comparable, plus fidelity checks.

**Guardrail:** Rule-level contribution is not feature-level attribution; shared weights need not be local.

### X11 — Faithfulness of Reconstructed Fuzzy Inference

**Question:** What failure modes can an independent fidelity audit detect that prediction-only agreement misses?

**Data:** Assigned region, frozen snapshots at several checkpoints; synthetic edge cases (ties, near-zero activations, domain boundaries).

**Minimum:** Audit independent native scores/decisions on frozen snapshots, corners, ties and low-coverage points; inject an intentionally incorrect adapter as a negative control. Required regional evidence: Audit independent native score fidelity for actual regional model states, including low-coverage and error cases where available.

**Evidence:** Fidelity scope, samples and max errors per checkpoint; failure reproduction with minimal inputs; unit tests including a known negative control.

**Guardrail:** A successful numerical audit is scoped to the tested states and inputs.

### X12 — Rule-Level Local Prediction Decomposition

**Question:** Which rules actually contribute to correct and incorrect decisions, and how does ranking by activation differ from ranking by contribution?

**Data:** Assigned CP4; select a correct high-demand prediction and an error (if none, use a validation or controlled error example clearly labelled).

**Minimum:** Explain at least one correct and one mistaken prediction; decompose bias and signed rule contributions before learning. Required regional evidence: Reconstruct regional high-demand class scores and discuss the learned energy/weather conditions behind a correct case and an error.

**Evidence:** Waterfall or signed bar plots; local rule cards; exact score reconstruction residual and prediction; a comparison table explaining the error or controlled example.

**Guardrail:** Explain latent score, not probability; do not claim new decomposition if reusing IEFS.

### X13 — Explanation Stability under Small Perturbations

**Question:** How stable are signed rule contributions under small, physically plausible perturbations when the predicted class remains unchanged?

**Data:** Fixed regional model snapshot; validation observations and bounded perturbations of continuous weather or lag variables; exclude impossible categorical changes.

**Minimum:** At fixed model state, perturb feasible inputs at specified physical magnitudes; measure output and contribution/rank changes conditional on prediction stability. Required regional evidence: Evaluate explanation stability on real regional observations with feasible perturbations of past-only covariates.

**Evidence:** Explanation-change versus input-distance plots, stratified by class stability and coverage; top-rule rank agreement, score shifts, and sample counts.

**Guardrail:** Separate input perturbation from online model updates; avoid invalid weather/calendar combinations.

### X14 — Counterfactual Explanations Using Fuzzy Rules

**Question:** Can rule-guided candidates produce useful counterfactual explanations under realistic input and coverage constraints?

**Data:** Assigned CP4 validation snapshot; choose continuous-feature perturbations within documented feasible bounds; use a controlled two-rule example for sanity checks.

**Minimum:** Produce feasible counterfactual candidates using rule geometry and actual native predictions; report validity, distance and sparsity. Required regional evidence: Find feasible counterfactuals for assigned-CP4 predictions, respecting immutable calendar, physical ranges and native coverage.

**Evidence:** Original/counterfactual pairs with actual class scores, changed features, coverage, validity rate, median distance, and search cost.

**Guardrail:** Freeze time/model, immutable attributes and valid domain; counterfactuals are model-based, not causal actions.

### X15 — Misleading Explanations: Intrinsic versus Gradient-Based Methods

**Question:** Which explanation sanity checks reveal misleading or unstable descriptions in a fuzzy classifier and a small neural comparator?

**Data:** Same regional tabular inputs and chronological split for an IEFS classifier and a small MLP; train only on available past labels, or use a frozen validation-stage comparison with matched training data.

**Minimum:** Train small neural baseline on comparable tabular inputs; use Integrated Gradients and compare sanity checks, local stability and representation limits against IEFS. Required regional evidence: Use the assigned regional data and matched chronology for IEFS and a neural comparator; contrast explanation sanity checks.

**Evidence:** Score fidelity/completeness residuals, before/after sanity-check plots, explanation stability and predictive performance; separate feature attributions from rule contributions.

**Guardrail:** Rule contributions and feature gradients are different units; do not compare magnitude directly.

### X16 — Rule Identity and Semantic Traceability

**Question:** How reliably can the semantic history of a rule be followed through changes in antecedents, consequents and structure?

**Data:** Assigned CP4 and a short controlled stream that induces changes; select one native classifier, using the same adapter object throughout each run.

**Minimum:** Track persistent IDs and develop explicit event logs for one model; compare semantic trajectories before and after updates. Required regional evidence: Track rule identities and semantic changes in the assigned regional stream; use controlled checks only to clarify the observed behavior.

**Evidence:** Timeline or alluvial diagram, per-rule trajectory, event versus checkpoint count table and immutable snapshot checks.

**Guardrail:** Do not call net checkpoint counts complete event logs; avoid duplicating DSM rule-growth studies.

### X17 — Genuine Knowledge Expansion

**Question:** When does an added rule expand explainable knowledge of regional energy demand rather than merely increase structural complexity?

**Data:** Assigned CP4 with rule snapshots and fixed regional reference anchors. Supplement with controlled novel-region and duplicate-rule scenarios using development observations; synthetic sanity checks are optional.

**Minimum:** Audit actual births or their absence in the assigned CP4; define novelty via coverage, redundancy and contribution on common reference inputs. If no births occur, report that finding and test a documented controlled addition on regional development data without changing Part A.

**Evidence:** Regional rule timeline, before/after coverage, redundancy, actual contributions and prediction errors; separate observed events from controlled variants; include no-expansion cases.

**Guardrail:** A new ID is not proof of knowledge expansion; finite reference evidence is not global. Do not invent births or tune a control using test labels.

### X18 — Explanation Drift and Semantic Obsolescence

**Question:** Can fixed anchors and moving windows distinguish changing explanations from changing samples, and reveal stale explanations?

**Data:** Assigned region with bootstrap anchor inputs, trailing 120 eligible inputs, and a short controlled distribution or concept shift.

**Minimum:** Track explanations on fixed anchor inputs and moving reference windows; distinguish model change from input distribution change. Required regional evidence: Audit explanation changes on fixed anchors and moving windows in the assigned regional stream; distinguish model and input changes.

**Evidence:** Aligned metric histories, explanation trajectory on fixed cases, score changes and input-shift summary; report known versus unknown shift timing.

**Guardrail:** Do not assert concept drift from one metric trajectory alone.

### X19 — Interpretability Recovery after Concept Drift

**Question:** How do predictive and interpretability recovery differ under regional energy regime changes and a known controlled shift?

**Data:** Assigned CP4 chronological stream and a matched controlled shift/no-shift extension derived from its development data; use at least three seeds for stochastic learners. Synthetic controls may supplement.

**Minimum:** Audit prediction and interpretation trajectories on the original CP4. Predefine recovery reference, tolerance and persistence using development data; run a regional-data-derived controlled shift and no-shift comparator. Measure known-shift recovery or censor it.

**Evidence:** Regional chronological BA and metric trajectories; controlled-shift recovery delays or censored cases, rule/coverage changes and cost; label natural events descriptively.

**Guardrail:** Natural weather and demand regime changes are not ground-truth concept drift. Only controlled shifts have known timestamps; do not alter the common benchmark or tune on test.

### X20 — Explainable Knowledge Forgetting and Recurrence

**Question:** What evidence distinguishes retained or recovered knowledge from newly learned rules across recurring regional electricity-demand regimes?

**Data:** Assigned CP4: chronological weekday/weekend, hour-of-day or weather regimes defined on development data; use a separate controlled A-B-A replay of regional development blocks and a non-recurrence control.

**Minimum:** Identify recurrent regional regimes and freeze common anchor inputs before recurrence. Trace persistent rule IDs and semantic/functional similarity; compare with a controlled A-B-A versus A-B-C replay derived from development data, with boundary-safe lags.

**Evidence:** Regional regime timeline, rule lineage and matched pairs, anchor score changes and error trajectories; report unmatched or absent recurrence and distinguish controlled replay.

**Guardrail:** Similarity is not identity; seasonal patterns do not prove recurring concept drift. Controlled replay is separate from the chronological benchmark; never use future test labels.

### X21 — Cross-Architecture Interpretability Benchmarking with IEFS

**Question:** At comparable predictive and structural budgets, how do compatible architectures differ in their explainability characteristics?

**Data:** Assigned CP4 using IEFNN and revised ENFS-Uni0 as the core pair; optional additional native classifier or separate regression comparison with approval.

**Minimum:** Select at least two comparable architectures on the same task, same data/splits and matched budgets; compare applicable metrics and fidelity. Required regional evidence: Compare applicable IEFS metrics across matched architectures on the same CP4, chronology and capacity.

**Evidence:** Capability matrix, predictive and structural table, matched reference-window metrics and explanation panels; explicitly mark non-comparable cells.

**Guardrail:** No ranking across classification vs regression; report metric capabilities and unavailable cells; native reconstructions not exact paper reproductions.

### X22 — Sensitivity Analysis of Interpretability Metrics

**Question:** Which interpretability metric responses are stable under controlled parameter changes and across actual regional energy-model snapshots?

**Data:** Assigned CP4 with fixed IEFS rule snapshots and reference inputs. Use controlled two- or three-rule examples as complementary analytic checks.

**Minimum:** Select three applicable IEFS metrics. Vary one valid parameter at a time in a controlled check and repeat a sensitivity audit on at least two fixed snapshots from the assigned CP4; compare expected and observed behavior.

**Evidence:** Regional sensitivity curves, threshold/width/reference effects, analytic boundary cases and numerical residuals; report valid sample/pair counts and undefined cases.

**Guardrail:** Sensitivity is not a universal metric ranking or evidence of human alignment. Maintain valid widths/domains; do not replace undefined metrics with fabricated values.

### X23 — Multiobjective Accuracy–Interpretability Optimization

**Question:** Can a budget-limited search find useful accuracy–interpretability trade-offs beyond the fixed rule-cap grid?

**Data:** Assigned CP4; one native classifier, one feature set and a small predeclared search space on validation; regional benchmark unchanged.

**Minimum:** Search model settings on validation only using a small multiobjective design (BA, actual rule count, one applicable interpretability criterion). Required regional evidence: Search a small validation-only accuracy/interpretability design on the assigned CP4 and discuss selected energy explanations.

**Evidence:** Pareto plot, nondominated table, budgets/time, predictive and metric uncertainty, and selected test configuration with clear rationale.

**Guardrail:** This is configuration optimization, not X25 fixed-candidate selection; avoid an unvalidated composite index.

### X24 — Correlation and Redundancy among Interpretability Criteria

**Question:** Which measured criteria provide complementary information under controlled model conditions and reference samples?

**Data:** Assigned CP4 configurations and a controlled perturbation grid; record state, seed and reference-window ID for each observation.

**Minimum:** Study associations among applicable metrics over fixed-model configurations and controlled perturbations, including missing-pair counts. Required regional evidence: Analyze metric associations across actual regional configurations and fixed-reference controls, with valid-pair counts.

**Evidence:** Correlation heatmap with pair counts and missingness, scatterplots, metric-specific cases and dependency/uncertainty discussion.

**Guardrail:** Dependent snapshots/regions are not iid observations; correlation does not establish equivalence.

### X25 — Interpretability-Aware Model Selection under Structural Constraints

**Question:** Does an interpretability-aware selection rule choose a better-justified candidate than the existing simplicity-first rule without extra training search?

**Data:** Fixed validation grid for assigned CP4, same seeds and metrics; no additional configuration fits required for minimum study.

**Minimum:** Freeze candidate set and validation outcomes; compare existing simplicity-first rule with one interpretable selection rule constrained by accuracy loss and metric availability. Required regional evidence: Compare model selection policies on the assigned CP4 validation grid and audit selected models on authorized test only.

**Evidence:** Eligibility table, policy decision trace, selection changes versus tolerance, held-out BA/complexity/metrics and baseline comparison.

**Guardrail:** No new hyperparameter search (X23); no composite index; never choose using test scores.

### X26 — Human-Comprehensible Fuzzy Rule Explanations

**Question:** Can role-specific fuzzy explanations be made more concise and useful for a clearly specified decision task while preserving factual content?

**Data:** Assigned CP4 frozen explanation exports; choose one data-scientist persona and one nontechnical energy-use persona, without using real participant data.

**Minimum:** Design role-specific full/compact explanations for data scientist and nontechnical user; compare clarity proxies and numeric faithfulness. Required regional evidence: Design audience-specific explanations of regional high-demand predictions using actual IEFS exports; evaluate numerical faithfulness and clarity proxies.

**Evidence:** Paired rule cards, readability/term counts and factual checklist, example of uncertainty and numeric fidelity if a surrogate is provided.

**Guardrail:** Without participants, claim design quality/proxies, not demonstrated comprehension or trust.

### X27 — Interactive Explainable AI Dashboards

**Question:** How can a dashboard communicate the evidence behind fuzzy predictions and rule evolution without overstating what the model knows?

**Data:** Assigned CP4 frozen exported CSV/JSON artifacts, synthetic missing-value fixture and at least two selected checkpoints.

**Minimum:** Build dashboard reading frozen exported results; show rules, contributions, temporal metrics and unavailable data with provenance. Required regional evidence: Build a dashboard from actual CP4 exports that links demand, rules, coverage, contributions and temporal evidence.

**Evidence:** Executable dashboard, screenshots of correct/error cases, data-to-display verification table and a short usability design rationale; measured load time.

**Guardrail:** Avoid inventing live inference; no real user data without permission; report limitations.

### X28 — Explainable High-Demand Alerts and Error Analysis

**Question:** Can faithful fuzzy rule explanations reveal failure modes of high-demand alerts under different regional energy and weather conditions?

**Data:** Assigned CP4, common chronological binary task and IEFS classifier. Define interpretable error strata (e.g. previous cold/heat stress and target calendar) using development data only.

**Minimum:** Compare one IEFS model with the calendar baseline on the same CP4. Inspect false negatives and false positives by predefined weather/calendar strata; explain representative successes and failures with faithful rule contributions and coverage.

**Evidence:** Regional confusion counts, sensitivity/specificity, class denominators and uncertainty; rule-based case panels, coverage and alert limitations. Report strata with insufficient class support.

**Guardrail:** Do not claim real-time grid reliability, operational forecasting or causal weather effects. The task is retrospective; a faithful explanation can describe a wrong prediction.

### X29 — Regional Knowledge Transfer and Energy Explainability

**Question:** Does knowledge from an approved source postal region offer an interpretable benefit in a different target region beyond a target-local baseline?

**Data:** Assigned target CP4 and one separately approved source CP4, using identical period/split conventions; source chosen without target-test access.

**Minimum:** After common benchmark, compare one approved source region and target region with non-leaking transfer and target-local baselines; align physical units and class semantics. Required regional evidence: Use the assigned CP4 as target and an approved source CP4; assess transfer against a target-local IEFS baseline without target-test leakage.

**Evidence:** Source/target dataset manifest, performance and complexity comparison, physical-unit rule cards and matched-reference explanation comparison; dependency caveats.

**Guardrail:** CP4 is not whole municipality; thresholds regional; avoid using target test in training or selecting source.

### X30 — Responsible Explanations Across Energy Regimes

**Question:** Do error, coverage and explanation behavior differ across predefined regional energy-demand conditions, and what limitations should users know?

**Data:** Assigned CP4 and common chronological task. Define groups using available previous-block weather, known calendar or predeclared periods; optionally compare an approved second CP4 under matched protocol.

**Minimum:** Predefine groups and minimum class denominators on development data. Compare group-level errors, empirical coverage and faithful explanations in the IEFS model and relevant calendar comparator on the same regional timestamps. Report representation and confounding limits.

**Evidence:** Group confusion counts and valid denominators, TPR/FPR gaps with uncertainty or small-group caveats, coverage and comparable explanation panels; responsible-use statement.

**Guardrail:** Energy/weather groups do not measure protected characteristics or household fairness. Do not infer individual attributes, causal effects, regulatory compliance or operational safety.

