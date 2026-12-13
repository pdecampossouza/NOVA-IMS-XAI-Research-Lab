window.COURSE_DATA = {
  "topics": [
    {
      "id": "X01",
      "track": "Structural Interpretability",
      "title": "Accuracy-Conditioned Structural Simplicity",
      "level": "L1",
      "page": 6,
      "question": "Under a fixed predictive-loss allowance, how much structural complexity can be avoided, and does the answer change with the available feature set?",
      "context": "A model with fewer rules is not automatically more useful. The regional lab already selects among rule budgets; a controlled analysis should explain the price paid for compactness rather than rank models by accuracy alone.",
      "data": "Assigned CP4, feature sets A and B; use the existing validation grid and the fixed calendar comparator.",
      "evidence": "BA-versus-rule-count curves with seed variability; table of eligible configurations, terms per rule and total terms; one decision rationale per feature set.",
      "minimum": "How do actual rule counts and effective lengths change across existing rule caps? Plot validation BA vs complexity for both feature sets; compare with the calendar baseline.",
      "extension": "Estimate uncertainty across seeds and compare fixed predictive-loss tolerances.",
      "guardrail": "Do not optimize a new learner here (X23) or invent a new selection policy (X25).",
      "lu": "LU2, LU4, LU6",
      "lo": "LO2, LO4, LO7"
    },
    {
      "id": "X02",
      "track": "Structural Interpretability",
      "title": "Rule Redundancy and Knowledge Compression",
      "level": "L2",
      "page": 7,
      "question": "Can a single predeclared redundancy-based compression operation reduce the rule base while preserving predictive behavior and explanation fidelity?",
      "context": "Near-duplicate fuzzy premises can waste representational capacity, but similar antecedents need not have similar consequents or influence on prediction. Compression must preserve the original as a comparison.",
      "data": "Assigned region validation snapshots and a synthetic duplicate-rule control; choose one classifier only.",
      "evidence": "Before/after rule matrices and counts; BA or disagreement, score distortion, coverage, consistency and run time; explain at least one changed prediction.",
      "minimum": "Find redundant pairs on validation; compare geometric vs activation redundancy and remove or merge one candidate in a separately callable model variant.",
      "extension": "Evaluate error, coverage, fidelity and complexity after compression.",
      "guardrail": "Keep original predictor; textual hiding is not pruning; predeclare merge/deletion policy.",
      "lu": "LU2, LU6",
      "lo": "LO2, LO3, LO4"
    },
    {
      "id": "X03",
      "track": "Structural Interpretability",
      "title": "Geometric versus Functional Rule Distinguishability",
      "level": "L1",
      "page": 8,
      "question": "When do geometric, native activation and routing distinguishability agree, and what explains their disagreements?",
      "context": "IEFS separates geometric premises, native firing and aggregation weights. Different operators or input distributions can lead to different apparent separation among the same rules.",
      "data": "Assigned CP4 with a fixed bootstrap anchor set and moving past window; two-rule synthetic cases with controlled centers, widths and operators.",
      "evidence": "Three aligned pairwise heatmaps, valid pair counts, membership/activation curves and an agreement plot; runtime versus number of rules if feasible.",
      "minimum": "Compare pairwise geometric, activation and routing matrices; construct examples where they disagree.",
      "extension": "Analyze different operators with matched geometric premises.",
      "guardrail": "A common reference and feature space are mandatory; winner routing alone is not geometric separation.",
      "lu": "LU2",
      "lo": "LO2, LO3"
    },
    {
      "id": "X04",
      "track": "Structural Interpretability",
      "title": "Feature-Level Membership Function Similarity",
      "level": "L2",
      "page": 9,
      "question": "Which feature-level overlap patterns most limit a meaningful linguistic distinction between rules?",
      "context": "Joint similarity hides feature-level overlap. Linguistic collisions may occur when distinct rule premises receive the same label, or near-identical sets are described differently.",
      "data": "Assigned region, a small grid in the physical domain of two or three continuous features, and synthetic identical-center/different-width sets.",
      "evidence": "Membership curves in physical units; per-feature similarity matrices; collision table with centers, widths and labels; synthetic checks of symmetry and width sensitivity.",
      "minimum": "Use per-feature membership curves and compare the width sensitivity of intersection and affinity; produce overlap heatmaps.",
      "extension": "Design a per-feature overlap diagnostic and examine linguistic collisions.",
      "guardrail": "Existing joint metrics are not a validated partition naming scheme.",
      "lu": "LU2, LU4",
      "lo": "LO2, LO3, LO5"
    },
    {
      "id": "X05",
      "track": "Structural Interpretability",
      "title": "Interpretability under Increasing Dimensionality",
      "level": "L2",
      "page": 10,
      "question": "How do extra nuisance dimensions affect geometric and functional interpretability at matched structural capacity?",
      "context": "Geometry-based metrics can be sensitive to dimensionality even when added variables are uninformative. An apparent gain in separation can be a mathematical effect rather than a meaningful change in learned knowledge.",
      "data": "Synthetic binary stream with known informative variables; repeat a small controlled check on the assigned CP4 by adding generated noise only in the topic extension.",
      "evidence": "Dimension-versus-BA, rule count, empirical coverage and distinguishability plots; reference-window sensitivity and computational cost; report null results.",
      "minimum": "Add controlled nuisance dimensions on synthetic data and measure metric and prediction changes at fixed capacity.",
      "extension": "Separate geometric dimensionality effects from actual functional behavior.",
      "guardrail": "Do not compare raw geometric scores from unequal feature spaces as a causal result.",
      "lu": "LU2, LU4",
      "lo": "LO2, LO3, LO4"
    },
    {
      "id": "X06",
      "track": "Semantic Interpretability",
      "title": "Semantic Consistency and Conflicting Rules",
      "level": "L1",
      "page": 11,
      "question": "In which circumstances can high overall consistency coexist with strong local disagreement between competing rules?",
      "context": "Rules can prefer opposite classes without conflict when they operate in different regions. IEFS reports both mean conflict burden and agreement conditional on overlap.",
      "data": "Controlled two- and three-rule singleton classifiers and assigned regional validation snapshots.",
      "evidence": "Overlap-versus-consistency curves; pairwise conflict map; valid pair counts; detailed local example and sensitivity to reference choice.",
      "minimum": "Construct rules with controlled overlap and same/opposite class preferences; compare both consistency summaries and inspect conflicts in regional models.",
      "extension": "Analyze conflict at different reference windows and class margins.",
      "guardrail": "Use singleton classification for operational conflict. Affine regression is an optional separate investigation.",
      "lu": "LU2, LU4",
      "lo": "LO2, LO3"
    },
    {
      "id": "X07",
      "track": "Semantic Interpretability",
      "title": "Coverage, Completeness and Unknown Regions",
      "level": "L2",
      "page": 12,
      "question": "Which coverage diagnostic best identifies inputs outside the learned support, and under what assumptions?",
      "context": "A high native activation can arise even far from Gaussian centers, and per-feature partition coverage cannot establish joint coverage. Unknown inputs need explicit evidence rather than confident-looking explanations.",
      "data": "Assigned CP4 validation and test reference sets; feasible synthetic out-of-support points within a declared domain; separate categorical constraints.",
      "evidence": "Coverage-threshold curves, support/activation plot, minimum firing and error tables, with missing/out-of-domain cases clearly marked.",
      "minimum": "Contrast geometric, native and per-feature partition coverage on observed data and feasible synthetic out-of-support points.",
      "extension": "Develop a coverage-aware warning or abstention and evaluate risk/coverage.",
      "guardrail": "No claim of full-domain completeness or reliable extrapolation from empirical coverage.",
      "lu": "LU2, LU6",
      "lo": "LO2, LO3, LO7"
    },
    {
      "id": "X08",
      "track": "Semantic Interpretability",
      "title": "Linguistic Meaning of Data-Driven Membership Functions",
      "level": "L1",
      "page": 13,
      "question": "Do fixed data-derived and domain-informed labels produce stable, meaningful descriptions of the same learned premises?",
      "context": "IEFS renders learned rule centers with fixed descriptive anchors. The same normalized term may have different physical meanings if feature scaling or labels change.",
      "data": "Assigned regional dataset and two continuous weather variables with physical units; include boundary, constant and binary-indicator examples.",
      "evidence": "Paired rule cards, label-agreement table, example near boundaries, and term stability over at least two checkpoints with unchanged anchors.",
      "minimum": "Compare fixed bootstrap terciles and domain-informed labels in physical units; inspect boundary cases and three rules.",
      "extension": "Develop a transparent domain glossary and compare stability over time.",
      "guardrail": "Names describe centers; human comprehension requires actual evidence.",
      "lu": "LU2, LU4",
      "lo": "LO3, LO5"
    },
    {
      "id": "X09",
      "track": "Semantic Interpretability",
      "title": "Explainability of Takagi–Sugeno Consequents",
      "level": "L2",
      "page": 14,
      "question": "When do local affine coefficient descriptions and observed local output functions give different interpretations of a regression model?",
      "context": "An affine Takagi–Sugeno consequent represents a local function rather than a simple class preference. Its coefficients depend on units and do not by themselves reveal the behavior of the complete system.",
      "data": "Separate scalar regression experiment: UCI Energy Efficiency heating-load target (one output) or a documented synthetic local-affine stream; keep regional binary task unchanged.",
      "evidence": "Coefficient/function agreement matrices, local surface or slice plots, RMSE/MAE and fidelity residuals; slope impact versus normalized firing if applicable.",
      "minimum": "Use a separate scalar regression dataset and audited affine models; compare coefficient interpretation and local function agreement.",
      "extension": "Contrast normalized slope impact with perturbation-based effects.",
      "guardrail": "Not applicable directly to binary energy target; validate external compatibility and common units.",
      "lu": "LU2, LU6",
      "lo": "LO2, LO3"
    },
    {
      "id": "X10",
      "track": "Semantic Interpretability",
      "title": "Global Feature Relevance versus Local Attribution",
      "level": "L2",
      "page": 15,
      "question": "How much do global parameter-based relevance rankings agree with local output sensitivity, and when do they diverge?",
      "context": "Model impact parameters, frequency of activation and actual score contributions capture different properties. An attribution must explain a specific output and context.",
      "data": "Assigned CP4 validation snapshots; select two continuous features and representative cases, including errors; use a fixed feasible perturbation scale.",
      "evidence": "Feature rank comparison; per-case signed sensitivity and contribution plots; rank correlation only where comparable, plus fidelity checks.",
      "minimum": "Compare reported impacts with contribution-weighted impacts and controlled local perturbation effects on a fixed snapshot.",
      "extension": "Compare model-agnostic attribution where feasible, including stability and correlated inputs.",
      "guardrail": "Rule-level contribution is not feature-level attribution; shared weights need not be local.",
      "lu": "LU2, LU4",
      "lo": "LO2, LO3, LO5"
    },
    {
      "id": "X11",
      "track": "Faithfulness and Reliability",
      "title": "Faithfulness of Reconstructed Fuzzy Inference",
      "level": "L2",
      "page": 16,
      "question": "What failure modes can an independent fidelity audit detect that prediction-only agreement misses?",
      "context": "A rule extraction may reproduce predicted labels while producing incorrect numerical scores. A faithful explanation needs an independent native reference, not merely a self-consistent decomposition.",
      "data": "Assigned region, frozen snapshots at several checkpoints; synthetic edge cases (ties, near-zero activations, domain boundaries).",
      "evidence": "Fidelity scope, samples and max errors per checkpoint; failure reproduction with minimal inputs; unit tests including a known negative control.",
      "minimum": "Audit independent native scores/decisions on frozen snapshots, corners, ties and low-coverage points; inject an intentionally incorrect adapter as a negative control.",
      "extension": "Add property-based tests and report maximum residual.",
      "guardrail": "A successful numerical audit is scoped to the tested states and inputs.",
      "lu": "LU1, LU2",
      "lo": "LO1, LO2, LO3"
    },
    {
      "id": "X12",
      "track": "Faithfulness and Reliability",
      "title": "Rule-Level Local Prediction Decomposition",
      "level": "L1",
      "page": 17,
      "question": "Which rules actually contribute to correct and incorrect decisions, and how does ranking by activation differ from ranking by contribution?",
      "context": "A rule with large activation may make only a small contribution to a class score if its consequent is weak. Local explanations should reconstruct the decision at the state that produced it.",
      "data": "Assigned CP4; select a correct high-demand prediction and an error (if none, use a validation or controlled error example clearly labelled).",
      "evidence": "Waterfall or signed bar plots; local rule cards; exact score reconstruction residual and prediction; a comparison table explaining the error or controlled example.",
      "minimum": "Explain at least one correct and one mistaken prediction; decompose bias and signed rule contributions before learning.",
      "extension": "Compare ranking by firing versus contribution across the same samples.",
      "guardrail": "Explain latent score, not probability; do not claim new decomposition if reusing IEFS.",
      "lu": "LU2, LU4",
      "lo": "LO2, LO3, LO5"
    },
    {
      "id": "X13",
      "track": "Faithfulness and Reliability",
      "title": "Explanation Stability under Small Perturbations",
      "level": "L2",
      "page": 18,
      "question": "How stable are signed rule contributions under small, physically plausible perturbations when the predicted class remains unchanged?",
      "context": "Similar inputs should not necessarily have identical explanations, especially near genuine decision boundaries. Explanation robustness can be studied separately from predictive robustness.",
      "data": "Fixed regional model snapshot; validation observations and bounded perturbations of continuous weather or lag variables; exclude impossible categorical changes.",
      "evidence": "Explanation-change versus input-distance plots, stratified by class stability and coverage; top-rule rank agreement, score shifts, and sample counts.",
      "minimum": "At fixed model state, perturb feasible inputs at specified physical magnitudes; measure output and contribution/rank changes conditional on prediction stability.",
      "extension": "Compare to SHAP/LIME with identical background and perturbation assumptions.",
      "guardrail": "Separate input perturbation from online model updates; avoid invalid weather/calendar combinations.",
      "lu": "LU2, LU4",
      "lo": "LO3, LO4, LO5"
    },
    {
      "id": "X14",
      "track": "Faithfulness and Reliability",
      "title": "Counterfactual Explanations Using Fuzzy Rules",
      "level": "L3",
      "page": 19,
      "question": "Can rule-guided candidates produce useful counterfactual explanations under realistic input and coverage constraints?",
      "context": "A counterfactual is a nearby feasible input that changes a prediction. Fuzzy premises may provide candidate regions, but the full native predictor must confirm the new decision.",
      "data": "Assigned CP4 validation snapshot; choose continuous-feature perturbations within documented feasible bounds; use a controlled two-rule example for sanity checks.",
      "evidence": "Original/counterfactual pairs with actual class scores, changed features, coverage, validity rate, median distance, and search cost.",
      "minimum": "Produce feasible counterfactual candidates using rule geometry and actual native predictions; report validity, distance and sparsity.",
      "extension": "Compare to a simple black-box search and test coverage constraints.",
      "guardrail": "Freeze time/model, immutable attributes and valid domain; counterfactuals are model-based, not causal actions.",
      "lu": "LU2, LU4",
      "lo": "LO3, LO5"
    },
    {
      "id": "X15",
      "track": "Faithfulness and Reliability",
      "title": "Misleading Explanations: Intrinsic versus Gradient-Based Methods",
      "level": "L3",
      "page": 20,
      "question": "Which explanation sanity checks reveal misleading or unstable descriptions in a fuzzy classifier and a small neural comparator?",
      "context": "Intrinsic rule decomposition and gradient-based feature attribution explain different internal quantities. An attractive visualization alone is not evidence that an explanation reflects the trained model.",
      "data": "Same regional tabular inputs and chronological split for an IEFS classifier and a small MLP; train only on available past labels, or use a frozen validation-stage comparison with matched training data.",
      "evidence": "Score fidelity/completeness residuals, before/after sanity-check plots, explanation stability and predictive performance; separate feature attributions from rule contributions.",
      "minimum": "Train small neural baseline on comparable tabular inputs; use Integrated Gradients and compare sanity checks, local stability and representation limits against IEFS.",
      "extension": "Test attribution sensitivity to baseline and randomized model parameters.",
      "guardrail": "Rule contributions and feature gradients are different units; do not compare magnitude directly.",
      "lu": "LU2, LU3, LU4",
      "lo": "LO2, LO3, LO4"
    },
    {
      "id": "X16",
      "track": "Temporal and Evolving Explainability",
      "title": "Rule Identity and Semantic Traceability",
      "level": "L2",
      "page": 21,
      "question": "How reliably can the semantic history of a rule be followed through changes in antecedents, consequents and structure?",
      "context": "Persistent identifiers let us inspect how knowledge changes, but a net difference between two snapshots does not reveal events between those snapshots. Adapter identities may depend on surviving rule objects.",
      "data": "Assigned CP4 and a short controlled stream that induces changes; select one native classifier, using the same adapter object throughout each run.",
      "evidence": "Timeline or alluvial diagram, per-rule trajectory, event versus checkpoint count table and immutable snapshot checks.",
      "minimum": "Track persistent IDs and develop explicit event logs for one model; compare semantic trajectories before and after updates.",
      "extension": "Detect identity discontinuities and document lineage for births/retirements.",
      "guardrail": "Do not call net checkpoint counts complete event logs; avoid duplicating DSM rule-growth studies.",
      "lu": "LU2, LU6",
      "lo": "LO2, LO3, LO7"
    },
    {
      "id": "X17",
      "track": "Temporal and Evolving Explainability",
      "title": "Genuine Knowledge Expansion",
      "level": "L3",
      "page": 22,
      "question": "Under which controlled conditions does the addition of a rule expand explainable knowledge rather than merely increase structural complexity?",
      "context": "New rules may represent a genuinely new region, refine existing knowledge or duplicate previous rules. A new identifier alone is insufficient evidence of learning a new concept.",
      "data": "Controlled stream with distinct novel-region and duplicate-region scenarios; assigned region as a descriptive external check if actual births occur.",
      "evidence": "Before/after rule plots, novelty indicators separately reported, changes in errors/coverage and actual contributions, cases where creation does not expand knowledge.",
      "minimum": "Define and test a novelty hypothesis using reference coverage, redundancy and contribution when a rule is added.",
      "extension": "Compare genuinely new regions with duplicate-rule controls.",
      "guardrail": "New ID alone is not proof of knowledge expansion; no universal aggregate index.",
      "lu": "LU2, LU6",
      "lo": "LO2, LO3, LO4"
    },
    {
      "id": "X18",
      "track": "Temporal and Evolving Explainability",
      "title": "Explanation Drift and Semantic Obsolescence",
      "level": "L2",
      "page": 23,
      "question": "Can fixed anchors and moving windows distinguish changing explanations from changing samples, and reveal stale explanations?",
      "context": "Moving reference windows change both the model state and the input population being explained. A metric trajectory alone cannot identify explanation drift or concept drift.",
      "data": "Assigned region with bootstrap anchor inputs, trailing 120 eligible inputs, and a short controlled distribution or concept shift.",
      "evidence": "Aligned metric histories, explanation trajectory on fixed cases, score changes and input-shift summary; report known versus unknown shift timing.",
      "minimum": "Track explanations on fixed anchor inputs and moving reference windows; distinguish model change from input distribution change.",
      "extension": "Develop an alert for stale explanations evaluated under controlled shifts.",
      "guardrail": "Do not assert concept drift from one metric trajectory alone.",
      "lu": "LU2, LU4, LU6",
      "lo": "LO2, LO3, LO5"
    },
    {
      "id": "X19",
      "track": "Temporal and Evolving Explainability",
      "title": "Interpretability Recovery after Concept Drift",
      "level": "L2",
      "page": 24,
      "question": "Do predictive and interpretability recovery occur on the same time scale after a known concept change?",
      "context": "Prediction recovery after a change does not guarantee recovery of interpretable structure. Known drift times in a controlled stream permit separate recovery measurements.",
      "data": "Reproducible abrupt-shift synthetic stream, with a no-shift control and at least three seeds; regional history as descriptive context only.",
      "evidence": "Time-aligned BA and interpretability curves, recovery-delay distribution or censored cases, rule/coverage changes and computational overhead.",
      "minimum": "Use known synthetic shifts; define pre-drift metric reference and recovery tolerance; report predictive and interpretability recovery separately.",
      "extension": "Compare alternative recovery thresholds or existing adaptation settings.",
      "guardrail": "Known drift timestamps only in controlled experiments; natural temporal changes not automatically drift labels.",
      "lu": "LU2, LU6",
      "lo": "LO3, LO4, LO7"
    },
    {
      "id": "X20",
      "track": "Temporal and Evolving Explainability",
      "title": "Explainable Knowledge Forgetting and Recurrence",
      "level": "L3",
      "page": 25,
      "question": "What evidence distinguishes retained or recovered knowledge from newly learned rules when a previously seen concept returns?",
      "context": "A recurring concept may be represented by persistent, modified, retired or newly created rules. Interpretable recurrence requires evidence about knowledge identity and function, not just comparable performance.",
      "data": "Controlled A–B–A stream with documented label mechanisms and matched no-recurrence control; region as exploratory time context only.",
      "evidence": "Recurrence timeline, rule lineage and matched pairs, anchor score changes and error trajectories; report unmatched or ambiguous candidates.",
      "minimum": "Use a controlled A→B→A sequence; examine semantic recurrence and retained/retired knowledge with same-run lineage.",
      "extension": "Propose a lightweight recurrence explanation or archive for one model.",
      "guardrail": "Keep scope on traceability and explanation, not full memory architecture redesign.",
      "lu": "LU2, LU6",
      "lo": "LO3, LO4, LO7"
    },
    {
      "id": "X21",
      "track": "Metrics and Optimization",
      "title": "Cross-Architecture Interpretability Benchmarking with IEFS",
      "level": "L2",
      "page": 26,
      "question": "At comparable predictive and structural budgets, how do compatible architectures differ in their explainability characteristics?",
      "context": "IEFS offers a common rule representation for distinct learners, but not every metric is applicable to every architecture. A fair comparison requires matched task, resources and output semantics.",
      "data": "Assigned CP4 using IEFNN and revised ENFS-Uni0 as the core pair; optional additional native classifier or separate regression comparison with approval.",
      "evidence": "Capability matrix, predictive and structural table, matched reference-window metrics and explanation panels; explicitly mark non-comparable cells.",
      "minimum": "Select at least two comparable architectures on the same task, same data/splits and matched budgets; compare applicable metrics and fidelity.",
      "extension": "Compare two additional models only after label and capacity protocols are aligned.",
      "guardrail": "No ranking across classification vs regression; report metric capabilities and unavailable cells; native reconstructions not exact paper reproductions.",
      "lu": "LU2, LU6",
      "lo": "LO2, LO3, LO4"
    },
    {
      "id": "X22",
      "track": "Metrics and Optimization",
      "title": "Sensitivity Analysis of Interpretability Metrics",
      "level": "L1",
      "page": 27,
      "question": "Which metric responses follow from their definitions, and which observed interpretations are sensitive to parameter choices?",
      "context": "Every metric has a mathematical contract and boundary cases. Small controlled changes can expose invariances, saturation or undefined behavior without training a new model.",
      "data": "Controlled two- and three-rule examples with one parameter varied at a time; use one regional snapshot as a complementary sanity check.",
      "evidence": "Sensitivity curves with controlled variables, boundary-case table, numerical residuals and documented test cases. Report valid sample/pair counts.",
      "minimum": "Change one parameter at a time (center, width, overlap, threshold) on controlled rules; verify expected invariances and boundary behavior.",
      "extension": "Design analytic counterexamples to a metric interpretation.",
      "guardrail": "No need to invent a metric; distinguish mathematical properties from human readability.",
      "lu": "LU2",
      "lo": "LO2, LO3"
    },
    {
      "id": "X23",
      "track": "Metrics and Optimization",
      "title": "Multiobjective Accuracy–Interpretability Optimization",
      "level": "L3",
      "page": 28,
      "question": "Can a budget-limited search find useful accuracy–interpretability trade-offs beyond the fixed rule-cap grid?",
      "context": "Accuracy, complexity and interpretability can conflict; scalar rankings hide trade-offs. A small multiobjective configuration search can reveal Pareto-efficient alternatives.",
      "data": "Assigned CP4; one native classifier, one feature set and a small predeclared search space on validation; regional benchmark unchanged.",
      "evidence": "Pareto plot, nondominated table, budgets/time, predictive and metric uncertainty, and selected test configuration with clear rationale.",
      "minimum": "Search model settings on validation only using a small multiobjective design (BA, actual rule count, one applicable interpretability criterion).",
      "extension": "Compare Pareto front with fixed rule-cap grid; hold out final evaluation.",
      "guardrail": "This is configuration optimization, not X25 fixed-candidate selection; avoid an unvalidated composite index.",
      "lu": "LU2, LU4",
      "lo": "LO3, LO4"
    },
    {
      "id": "X24",
      "track": "Metrics and Optimization",
      "title": "Correlation and Redundancy among Interpretability Criteria",
      "level": "L2",
      "page": 29,
      "question": "Which measured criteria provide complementary information under controlled model conditions and reference samples?",
      "context": "Several interpretability measurements may covary because they share inputs, underlying definitions or rule counts. Strong correlation is not proof of semantic equivalence.",
      "data": "Assigned CP4 configurations and a controlled perturbation grid; record state, seed and reference-window ID for each observation.",
      "evidence": "Correlation heatmap with pair counts and missingness, scatterplots, metric-specific cases and dependency/uncertainty discussion.",
      "minimum": "Study associations among applicable metrics over fixed-model configurations and controlled perturbations, including missing-pair counts.",
      "extension": "Use rank correlations and clustering with sensitivity to reference samples.",
      "guardrail": "Dependent snapshots/regions are not iid observations; correlation does not establish equivalence.",
      "lu": "LU2",
      "lo": "LO2, LO3, LO4"
    },
    {
      "id": "X25",
      "track": "Metrics and Optimization",
      "title": "Interpretability-Aware Model Selection under Structural Constraints",
      "level": "L2",
      "page": 30,
      "question": "Does an interpretability-aware selection rule choose a better-justified candidate than the existing simplicity-first rule without extra training search?",
      "context": "Once candidate models have been trained, a transparent choice policy may balance predictive tolerance with complexity and coverage. This is distinct from searching for new hyperparameters.",
      "data": "Fixed validation grid for assigned CP4, same seeds and metrics; no additional configuration fits required for minimum study.",
      "evidence": "Eligibility table, policy decision trace, selection changes versus tolerance, held-out BA/complexity/metrics and baseline comparison.",
      "minimum": "Freeze candidate set and validation outcomes; compare existing simplicity-first rule with one interpretable selection rule constrained by accuracy loss and metric availability.",
      "extension": "Test sensitivity to predeclared tolerances and trade-off thresholds.",
      "guardrail": "No new hyperparameter search (X23); no composite index; never choose using test scores.",
      "lu": "LU2, LU4",
      "lo": "LO2, LO3, LO4"
    },
    {
      "id": "X26",
      "track": "Human-Centered, Responsible and Applied XAI",
      "title": "Human-Comprehensible Fuzzy Rule Explanations",
      "level": "L2",
      "page": 31,
      "question": "Can role-specific fuzzy explanations be made more concise and useful for a clearly specified decision task while preserving factual content?",
      "context": "Technical fidelity does not establish that people understand an explanation. Different audiences may need different levels of detail without changing the underlying model.",
      "data": "Assigned CP4 frozen explanation exports; choose one data-scientist persona and one nontechnical energy-use persona, without using real participant data.",
      "evidence": "Paired rule cards, readability/term counts and factual checklist, example of uncertainty and numeric fidelity if a surrogate is provided.",
      "minimum": "Design role-specific full/compact explanations for data scientist and nontechnical user; compare clarity proxies and numeric faithfulness.",
      "extension": "If approved, design voluntary comprehension study with objective questions.",
      "guardrail": "Without participants, claim design quality/proxies, not demonstrated comprehension or trust.",
      "lu": "LU4, LU5",
      "lo": "LO3, LO5, LO6"
    },
    {
      "id": "X27",
      "track": "Human-Centered, Responsible and Applied XAI",
      "title": "Interactive Explainable AI Dashboards",
      "level": "L2",
      "page": 32,
      "question": "How can a dashboard communicate the evidence behind fuzzy predictions and rule evolution without overstating what the model knows?",
      "context": "An interactive explanation interface must keep provenance, units, state and unavailable values visible; a visually attractive dashboard can otherwise obscure model limitations.",
      "data": "Assigned CP4 frozen exported CSV/JSON artifacts, synthetic missing-value fixture and at least two selected checkpoints.",
      "evidence": "Executable dashboard, screenshots of correct/error cases, data-to-display verification table and a short usability design rationale; measured load time.",
      "minimum": "Build dashboard reading frozen exported results; show rules, contributions, temporal metrics and unavailable data with provenance.",
      "extension": "Compare alternative visual encodings using a documented usability rubric.",
      "guardrail": "Avoid inventing live inference; no real user data without permission; report limitations.",
      "lu": "LU4, LU6",
      "lo": "LO3, LO5, LO7"
    },
    {
      "id": "X28",
      "track": "Human-Centered, Responsible and Applied XAI",
      "title": "Explainable AI for Healthcare Decision Support",
      "level": "L2",
      "page": 33,
      "question": "Can faithful fuzzy rule explanations identify model limitations and informative cases in a public health classification task?",
      "context": "An interpretable classifier can expose local patterns and errors in health datasets, but a classroom analysis does not validate clinical use. Leakage-safe design and domain semantics are essential.",
      "data": "UCI Mammographic Mass (tabular, severity target); exclude BI-RADS assessment from the primary predictive inputs per source description, encode nominal shape/margin correctly, and handle missing values from training only. Regional benchmark still required.",
      "evidence": "Dataset provenance/flow, baseline table, local explanation panels, missingness and limitations; no diagnosis or treatment advice.",
      "minimum": "Apply IEFS on a public health classification dataset with appropriate leakage-safe split and baseline; explain success/failure, error groups and uncertainty.",
      "extension": "Compare simple interpretable baseline or post-hoc method.",
      "guardrail": "No clinical validation or treatment recommendation; static data do not establish natural drift.",
      "lu": "LU5, LU6",
      "lo": "LO3, LO5, LO6, LO7"
    },
    {
      "id": "X29",
      "track": "Human-Centered, Responsible and Applied XAI",
      "title": "Regional Knowledge Transfer and Energy Explainability",
      "level": "L3",
      "page": 34,
      "question": "Does knowledge from an approved source postal region offer an interpretable benefit in a different target region beyond a target-local baseline?",
      "context": "Different postal regions can have different demand scales, weather grids and thresholds. Transfer should distinguish reusable structure from regional semantics and target-local learning.",
      "data": "Assigned target CP4 and one separately approved source CP4, using identical period/split conventions; source chosen without target-test access.",
      "evidence": "Source/target dataset manifest, performance and complexity comparison, physical-unit rule cards and matched-reference explanation comparison; dependency caveats.",
      "minimum": "After common benchmark, compare one approved source region and target region with non-leaking transfer and target-local baselines; align physical units and class semantics.",
      "extension": "Compare transferable antecedents vs local adaptation.",
      "guardrail": "CP4 is not whole municipality; thresholds regional; avoid using target test in training or selecting source.",
      "lu": "LU2, LU6",
      "lo": "LO3, LO4, LO7"
    },
    {
      "id": "X30",
      "track": "Human-Centered, Responsible and Applied XAI",
      "title": "Fairness and Responsible Explanations in Business Decisions",
      "level": "L2",
      "page": 35,
      "question": "Do comparable business-risk predictions have different error, coverage or explanation patterns across documented groups?",
      "context": "Explainability alone cannot establish fairness or regulatory compliance. Subgroup performance and explanation behavior can reveal failure modes requiring careful interpretation.",
      "data": "UCI Statlog German Credit or an instructor-approved alternative; document original group variables and ambiguities. Use public attributes only; regional benchmark remains separate.",
      "evidence": "Data/feature documentation, group confusion matrices and confidence intervals or small-group caveats, explanation comparison and responsible-use limitation statement.",
      "minimum": "Use a suitable public business/risk dataset with defined subgroup variables; compare performance, coverage and explanation behavior across relevant groups.",
      "extension": "Investigate a transparent mitigation or uncertainty report.",
      "guardrail": "No automatic legal compliance/fairness certification; justify subgroup definition and privacy/ethical limits.",
      "lu": "LU4, LU5, LU6",
      "lo": "LO3, LO5, LO6, LO7"
    }
  ],
  "regions": [
    {
      "cp4": "2000",
      "name": "Santarém",
      "pool": "Primary",
      "file": "CP2000_6h.csv"
    },
    {
      "cp4": "2200",
      "name": "Abrantes",
      "pool": "Primary",
      "file": "CP2200_6h.csv"
    },
    {
      "cp4": "2300",
      "name": "Tomar",
      "pool": "Primary",
      "file": "CP2300_6h.csv"
    },
    {
      "cp4": "2400",
      "name": "Leiria",
      "pool": "Primary",
      "file": "CP2400_6h.csv"
    },
    {
      "cp4": "2500",
      "name": "Caldas da Rainha",
      "pool": "Primary",
      "file": "CP2500_6h.csv"
    },
    {
      "cp4": "2560",
      "name": "Torres Vedras",
      "pool": "Primary",
      "file": "CP2560_6h.csv"
    },
    {
      "cp4": "2700",
      "name": "Amadora",
      "pool": "Primary",
      "file": "CP2700_6h.csv"
    },
    {
      "cp4": "2710",
      "name": "Sintra",
      "pool": "Primary",
      "file": "CP2710_6h.csv"
    },
    {
      "cp4": "2750",
      "name": "Cascais",
      "pool": "Primary",
      "file": "CP2750_6h.csv"
    },
    {
      "cp4": "2780",
      "name": "Oeiras",
      "pool": "Primary",
      "file": "CP2780_6h.csv"
    },
    {
      "cp4": "2800",
      "name": "Almada",
      "pool": "Primary",
      "file": "CP2800_6h.csv"
    },
    {
      "cp4": "2830",
      "name": "Barreiro",
      "pool": "Primary",
      "file": "CP2830_6h.csv"
    },
    {
      "cp4": "2870",
      "name": "Montijo",
      "pool": "Primary",
      "file": "CP2870_6h.csv"
    },
    {
      "cp4": "2900",
      "name": "Setúbal",
      "pool": "Primary",
      "file": "CP2900_6h.csv"
    },
    {
      "cp4": "3100",
      "name": "Pombal",
      "pool": "Primary",
      "file": "CP3100_6h.csv"
    },
    {
      "cp4": "3500",
      "name": "Viseu",
      "pool": "Primary",
      "file": "CP3500_6h.csv"
    },
    {
      "cp4": "3800",
      "name": "Aveiro",
      "pool": "Primary",
      "file": "CP3800_6h.csv"
    },
    {
      "cp4": "4800",
      "name": "Guimarães",
      "pool": "Primary",
      "file": "CP4800_6h.csv"
    },
    {
      "cp4": "4900",
      "name": "Viana do Castelo",
      "pool": "Primary",
      "file": "CP4900_6h.csv"
    },
    {
      "cp4": "5000",
      "name": "Vila Real",
      "pool": "Primary",
      "file": "CP5000_6h.csv"
    },
    {
      "cp4": "6000",
      "name": "Castelo Branco",
      "pool": "Primary",
      "file": "CP6000_6h.csv"
    },
    {
      "cp4": "7000",
      "name": "Évora",
      "pool": "Primary",
      "file": "CP7000_6h.csv"
    },
    {
      "cp4": "7300",
      "name": "Portalegre",
      "pool": "Primary",
      "file": "CP7300_6h.csv"
    },
    {
      "cp4": "7800",
      "name": "Beja",
      "pool": "Primary",
      "file": "CP7800_6h.csv"
    },
    {
      "cp4": "8000",
      "name": "Faro",
      "pool": "Primary",
      "file": "CP8000_6h.csv"
    },
    {
      "cp4": "8100",
      "name": "Loulé",
      "pool": "Primary",
      "file": "CP8100_6h.csv"
    },
    {
      "cp4": "8200",
      "name": "Albufeira",
      "pool": "Primary",
      "file": "CP8200_6h.csv"
    },
    {
      "cp4": "8500",
      "name": "Portimão",
      "pool": "Primary",
      "file": "CP8500_6h.csv"
    },
    {
      "cp4": "8600",
      "name": "Lagos",
      "pool": "Primary",
      "file": "CP8600_6h.csv"
    },
    {
      "cp4": "8700",
      "name": "Olhão",
      "pool": "Primary",
      "file": "CP8700_6h.csv"
    },
    {
      "cp4": "5400",
      "name": "Chaves",
      "pool": "Reserve",
      "file": "CP5400_6h.csv"
    },
    {
      "cp4": "6200",
      "name": "Covilhã",
      "pool": "Reserve",
      "file": "CP6200_6h.csv"
    }
  ],
  "milestones": [
    {
      "id": "M1",
      "week": 1,
      "activity": "Team formation",
      "evidence": "Register team and read project kit",
      "channel": "Portal"
    },
    {
      "id": "M2",
      "week": 1,
      "activity": "Environment",
      "evidence": "Environment and repository ready",
      "channel": "Demo"
    },
    {
      "id": "M3",
      "week": 2,
      "activity": "Baseline reproduction",
      "evidence": "Approved baseline example or reduced run",
      "channel": "Demo"
    },
    {
      "id": "M4",
      "week": 2,
      "activity": "Allocation",
      "evidence": "CP4, topic and question approved",
      "channel": "Portal"
    },
    {
      "id": "M5",
      "week": 2,
      "activity": "Research proposal",
      "evidence": "1–2 page proposal",
      "channel": "Moodle 1"
    },
    {
      "id": "M6",
      "week": 3,
      "activity": "Protocol freeze",
      "evidence": "Validation-only selection and topic protocol frozen",
      "channel": "Instructor checkpoint"
    },
    {
      "id": "M7",
      "week": 4,
      "activity": "Implementation",
      "evidence": "Analysis or extension working; baseline preserved",
      "channel": "Repository/demo"
    },
    {
      "id": "M8",
      "week": 5,
      "activity": "Progress report",
      "evidence": "2–3 page report with real preliminary evidence",
      "channel": "Moodle 2"
    },
    {
      "id": "M9",
      "week": 6,
      "activity": "Readiness review",
      "evidence": "Results, figures, Overleaf paper and archive readiness",
      "channel": "Review"
    },
    {
      "id": "M10",
      "week": 7,
      "activity": "Final submission",
      "evidence": "IEEE paper + reproducible research package",
      "channel": "Moodle 3"
    }
  ]
};
