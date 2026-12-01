# Measured ai evidence

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="published-ai-related-evaluations-documentation-and-operational-forecasting"></a>

# Published AI-related evaluations: documentation and operational forecasting

**18 November 2026 — accepted with source-specific limits.** Three originals cover two task families: Indian Hindi/mixed-language speech-to-documentation benchmarks, an explicitly separate Singapore documentation workflow evaluation, and Indian outpatient-volume forecasting. These add **published task evidence**; our [37 workflow-linked hypotheses](../ai-and-product-hypotheses.md) remain **U**, untested by us, with local benefit/performance unknown. No diagnosis/prescribing evaluation, product ranking, signup, upload, private-data access or trial.

<a id="evidence-types-and-source-selection"></a>

## Evidence types and source selection

| Original | What was evaluated | Evidence class and applicability |
|---|---|---|
| **D — Dhanya E et al., DISPLACE-M,2026** | Speech attribution, Hindi/code-mixed transcription and conversation summaries from Indian community-health encounters | Challenge-organizer technical evaluation, not independent hospital deployment or staff-task evaluation; some industry affiliation. |
| **S — Tan et al.,2026, Singapore General Hospital (SGH)** | Observed documentation time with clinician review/edit/copy versus normal documentation | Facility/developer-reported prospective workflow evaluation, outside India; not Indian-language validation. |
| **F — Gumpili Sai Prashanthi et al.,2021, LVPEI** | Short-term forecasts of aggregate outpatient visits | Facility/developer-authored statistical forecasting evaluation with reported EMR integration; **SARIMA is a conventional statistical baseline**, not evidence of superiority of a generative/deep-learning AI product. |

Selected originals have accessible methods/results beyond product announcements. Bounded searches also surfaced extraction prototypes and marketing claims. The original [Jakkuva et al.,2025 OHDSI submission](https://www.ohdsi.org/wp-content/uploads/2025/10/137-Jakkuva_Swetha_Breast-Cancer-Clinical-Data-Extraction-_2025symposium-OHDSI-India.pdf), pp1–3, describes JSS AHER Mysuru2014–2022 discharge summaries, GVW/JSSAHER authors, manual annotation and preliminary BERT extraction. Its approximately80% internal “accuracy” lacks document/entity counts, split details, metric definition or intervals; languages, funding/conflict and explicit ethics approval are not supplied, and final evaluation/deployment were pending. The3-page original was inspected but excluded from the quantitative comparison; neither its de-identification/compliance assertions nor the80% headline establish approved processing, staff performance or record-matching accuracy. This is a selection boundary, not a claim that no Indian studies exist. Existing vendor claims in [software evidence](evidence-comparison.md#ai-discovery-capabilities-versus-benefit-and-who-pays) stay attributed claims, separately from these studies. No source below independently validates those vendors' advertised time/cost savings.

<a id="d--indian-frontline-speech-benchmark-with-a-version-correction"></a>

## D — Indian frontline speech benchmark, with a version correction

**Original:** Dhanya E, Ankita Meena, Manas Nanivadekar, Noumida A, Victor Azad, Ashwini Nagaraj Shenoy, Pratik Roy Chowdhuri, Shobhit Banga, Vanshika Chhabra, Chitralekha Bhat, Shareef babu Kalluri, Srikanth Raj Chetupalli, Deepu Vijayasenan, Sriram Ganapathy, [Benchmarking Speech Systems for Frontline Health Conversations: The DISPLACE-M Challenge](https://arxiv.org/abs/2603.02813). **arXiv v3,5 March2026**, initial v1 3 March; metadata says submitted for review to Interspeech2026, not independently verified acceptance. [Versioned original full text](https://arxiv.org/html/2603.02813v3), §§3–6, Tables1–2; Appendix A.1–A.4 supplies field/annotation/metric protocols. Accessed18 November 2026.

**People, funding, provenance:** IISc/LEAP and TANUH, NITK, IIT Bombay, UPES and **Josh Talks** affiliations. MeitY/BHASHINI grant SP/MITO-22-001 funded the work; Ministry of Education AI Center of Excellence in Health grants funded collection. No explicit separate conflict declaration located; industry affiliation is not erased by the public funding. Around55 recorded hours are reported from Haryana/Bihar,80 frontline workers,20 blocks/10 districts. ASHA/Anganwadi workers and health seekers, not uniformly physician–patient hospital dictation. Hindi with Indian English code-switching and Haryanvi/Bhojpuri/Magahi; smartphone far-field audio in PHCs, homes, outreach and communal settings. Appendix reports85% female health seekers, chiefly19–35 years; representativeness is not established. Field-recording calendar dates are not separately specified in the inspected text; **Phase I ran1 January–27 February2026**.

**Permissions and reference creation:** Appendix A.1.4–5 describes worker onboarding on consent/privacy/refusals, avoiding identifying details and pausing/redirecting when they arise. A.2 describes manual segmentation/transcription, independent checks and QC1–QC5; clinician reference summaries use audio plus rich transcripts (§3.2). No explicit ethics approval identifier or independently checked consent records were found here. Published safeguards are attributed procedure, not our authorization to reuse recordings. No audio, transcripts or speaker records downloaded.

**Units, splits, leakage:** §3.3 gives35 hours/260 speakers aged19–80 for speech tracks: **25h development/10h blind evaluation**; separate topic/summary subset **10h development/5h evaluation**. Do not treat hours as patients or add potentially overlapping track corpora. Version matters: v1 abstract described25+10h; v3 abstract says40h development+15h evaluation, while its per-track §3.3 remains as above. The relationship between aggregate and per-track totals is not fully reconciled here. Use explicit per-track sizes. Blind references are a safeguard; speaker/site-disjoint partitioning, duplicate-conversation screening, foundation-model pretraining overlap and repeated-leaderboard tuning effects are not established by those words alone. Team development/validation strategies differ; this is not one common training-budget experiment.

| Original Table1, Phase-I speech evaluation | WER | tcpWER |
|---|---:|---:|
| Zero-shot IndicConformer |25.56%|26.78%|
| Fine-tuned IndicConformer |19.01%|20.23%|
| Challenge T1, Qwen3-ASR adaptation plus GPT-4.1 correction |18.15%|18.63%|

Fine-tuning IndicConformer changes tcpWER by **6.55 percentage points**, not a6.55% patient-error reduction. T1 also used about1,800h other Hindi speech; its advantage cannot be isolated to one component. tcpWER incorporates timing/speaker assignment under best permutation, not verified clinician-versus-patient role correctness. Table1 has18.63 while conclusion rounds/describes18.65; retain table value. No intervals, significance tests or dialect/sex/noise subgroup error estimates supplied in selected result tables.

**Summary counter-result:** Table2 summary ROUGE-L is0.18 baseline,0.20 best submitted team,0.21 Gemini2.5Pro reference, with one team below baseline at0.16. These are lexical overlap scores, **not percentages of clinically correct notes** or evidence of few critical omissions. No prospective output-review/correction protocol, correction minutes, critical-fact/negation/medication-error rate, staff satisfaction, safety outcome or cost/ROI evaluation. Reference annotation QC is not the same as clinician review of generated outputs. Noise, overlap, fragmented/implicit descriptions and attribution are task challenges; the paper does not quantify each as a clinical failure rate. Phase I Hindi results do not establish Kannada or all-India multilingual performance; no external hospital validation is supplied.

<a id="s--human-reviewed-documentation-time-outside-india"></a>

## S — Human-reviewed documentation time, outside India

**Original:** Jonathan Yue En Tan, Iffat Bin Mohammad Rafi, Gerald Gui Ren Sng, Joshua Yi Min Tung, Daniel Yan Zheng Lim, Jasmine Chiat Ling Ong, Gek Hsiang Lim, Eileen Yi Lee Lew, Kuok Wei Chia, Mark Kok Hong Heng, [Impact of an Ambient AI Scribe Among Clinicians and Patients: Real-World Prospective Observational Time-Motion Study](https://medinform.jmir.org/2026/1/e85580), **JMIR Medical Informatics2026;14:e85580**, DOI10.2196/85580,31 March2026. [Archived original Methods](https://pmc.ncbi.nlm.nih.gov/articles/PMC13037756/#s2), [Table3](https://pmc.ncbi.nlm.nih.gov/articles/PMC13037756/#T3), Discussion/Limitations and Multimedia Appendix1A–C. Accessed18 November 2026; published version, distinct from2025 preprint.

**Affiliation/conflict:** SGH/SingHealth teams and Duke-NUS; in-house Note Buddy development and evaluation share institutional interests. No study funding received; conflicts **none declared**. This is facility/developer-reported evidence, not an independent Indian trial. Appendix1A reports Azure Speech Services plus GPT-4o hosted on Singapore's Healthcare Commercial Cloud and automated identifier masking before LLM processing. Masking effectiveness was not evaluated here.

**Dates/users/data:**27 December2024–30 May2025;9 convenience-selected experienced clinicians from27 eligible (at least30 prior notes),7 specialties,mean20.8 years practice. Two sessions per clinician within2 weeks, self-chosen order, not randomized. **169 observed consultations:78 scribe/91 normal**,54 new/115 follow-up. Scribe encounters:63 English,14 Mandarin,1 Malay. Tamil/Cantonese support claims were not observed; no Hindi or Indian-site/language validation. Unit is consultation nested in9 clinicians, not169 independent clinicians. No train/test split: this is an existing-system workflow study with no model fine-tuning reported. Custom prompts were preconfigured and unchanged during observations; no external replication or foundation-model contamination audit.

**Governance/review:** Authors classify this as quality improvement under SingHealth nonresearch policy SHS-DDS-DAG-1002, without formal IRB approval; their institution did not require explicit patient consent for routine tool use. Anonymous surveys used verbal consent. No evaluation audio/transcripts/identifiers retained, and no audio stored by the tool according to the authors. These are source-specific governance statements, not permission elsewhere. Clinicians review/edit drafts then manually copy them into the EHR. Comparator was manual typing, potentially smart phrases, whose use was not systematically recorded.

Five trained, unblinded observers measured computer interaction before/during/immediately after consultations. **Scribe documentation time includes generation, review, edits and transfer together**, not separately timed. Notes had to finish in the observation window; deferred/after-hours work and onboarding burden are not measured. Typical10–30second draft generation is a system-use description, **not whole-task completion**.

| Table3 outcome | Normal →scribe, unadjusted means | Adjusted difference,95% CI; test |
|---|---|---|
| Documentation |5.3→4.5min|−0.8min (−1.5 to−0.05),p=.04|
| Consultation duration |11.5→10.9min|−0.7min (−2.6 to1.1),p=.42|
| Total cycle, preclerking through documentation completion |13.7→13.2min|−0.6min (−2.6 to1.4),p=.57|

Adjusted mixed models account for clinician clustering and patient type. Rounded5.3→4.5 implies15.1%; paper reports15.0%, compatible with unrounded inputs. Crude documentation comparison was p=.07; significance depends on the adjusted analysis. Seven of nine clinicians reduced documentation time; effects were heterogeneous. Null cycle/consultation tests do not prove equivalence or increased throughput. Nine clusters, self-selection, experienced-user enrichment, nonblinding/Hawthorne effects and uncontrolled prompt/template mix limit causal inference.

**Accuracy/safety not established alongside time:** no output-fidelity, missed-critical-fact or subgroup accuracy review in this study. A cited earlier pilot is separate evidence and was not imported here. Patient surveys39/45 eligible,27/39 perceived more physician focus; satisfaction is not clinical safety. No language-specific time effect is established by pooled results, particularly with one Malay consultation. No actual subscription/full implementation cost, net monetary benefit or measured ROI.

<a id="f--indian-outpatient-forecasting-and-the-simpler-baseline"></a>

## F — Indian outpatient forecasting and the simpler baseline

**Original:** Gumpili Sai Prashanthi, Nareen Molugu, Priyanka Kammari, Ranganath Vadapalli, Anthony Vipin Das, [Forecast of Outpatient Visits to a Tertiary Eyecare Network in India Using the EyeSmart Electronic Medical Record System](https://www.mdpi.com/2227-9032/9/6/749), **Healthcare2021;9:749**,18 June2021, DOI10.3390/healthcare9060749. [Original archived Methods](https://pmc.ncbi.nlm.nih.gov/articles/PMC8233739/#sec2-healthcare-09-00749), §§3.3–3.4, Tables1–3, Fig10 and conclusion. All authors affiliated with LVPEI EMR/AEye, innovation or health-outcomes teams; funded by Hyderabad Eye Research Foundation. Conflict section says funder had no role in study/publication; do not upgrade that statement to an independent evaluation or broader no-conflict certification.

**Provenance/permissions:**3,384,157 EMR **visits**, August2010–December2017 stated overall, four tertiary campuses (Hyderabad, Visakhapatnam, Bhubaneswar, Vijayawada). Model train/test from Vijayawada/KVC **481,262 visits**; prediction unit is daily visit count, evaluated over weekly horizons, not unique patient diagnosis or individual no-show probability. Age0–1 and on-time presentations excluded as described; cohort scope needs clarification before generalization. Language irrelevant to structured count forecasting, not evidence for multilingual documentation. Authors report anonymization before researcher access, Helsinki adherence and informed consent obtained; IRB statement gives no approval identifier. No underlying EMR data downloaded.

**Temporal reconciliation hold:** Methods say80:20,2241 training days from2793 KVC days; §3.3 instead says1986 training days,2 June2013–7 October2017, with364 test days8 October2017–7 October2018. §3.4 describes52 forecast weeks **6 May2017–6 May2018**, and these2018 endpoints exceed the stated overall extraction end. Do not silently select one chronology or prove leakage from these inconsistencies. Authors explicitly say past training→future testing; exact windows, split sizes, whether preprocessing/model selection used future observations and cross-campus/patient reuse remain unreconciled. No external-institution test or prospective independent validation denominator established.

**Model/comparator/results:** SARIMA(0,0,1)(0,1,7)7 selected using AIC/residual checks among SARIMA alternatives (Table1); no measured advantage over last-week seasonal naive, manual planning or a neural model. [Table2](https://pmc.ncbi.nlm.nih.gov/articles/PMC8233739/#healthcare-09-00749-t002) reports median total daily-count MAE37.56 visits,RMSE48.01,MAPE16.82%; pediatric MAPE62.75%, a worse subgroup result. Table3 says51/52 weeks with total SMAPE<20% (**98.08% calculated**, paper98.07); pediatric37/52 (**71.15%**). Week-level threshold attainment is not98% exact daily accuracy; MAPE and SMAPE differ, so Table2/3 need not coincide. No outcome intervals or forecast coverage calibration supplied; residual plots' confidence bands are not forecast-accuracy intervals. No measured holiday/shock failure decomposition.

**Deployment boundary:** Fig10 and conclusion report a forecast dashboard integrated into eyeSmart for administrative staff across four tertiary centers, including prior-week actual-versus-predicted display. This is actual integration **as reported by its developers**, without a measured staff-use sample, override/correction protocol, scheduling decisions, time, staffing cost, waiting improvement or ROI. It is not a staff-assigned roster trial, randomized scheduling result or deployed LLM. Classical weekly forecasting is itself a simpler candidate baseline; genuine operational benefit remains unmeasured here.

<a id="links-to-existing-hypotheses-ordinary-baselines-and-staff-unknowns"></a>

## Links to existing hypotheses, ordinary baselines and staff unknowns

| Existing task/home | Published relevance without changing U | Simpler baseline / decisive staff question |
|---|---|---|
| [Scribe capability/benefit assessment](evidence-comparison.md#ai-discovery-capabilities-versus-benefit-and-who-pays) and [OPD source-linked drafting](../../domains/clinical-care/consultation/field-trace.md#ai-assessment-for-source-linked-drafting) | D gives Indian speech/summary benchmark errors; S gives corrected-documentation timing elsewhere. Neither proves local safe net benefit. | Clinician template, ordinary dictation and manual note with existing shortcuts. Which local languages, speaker roles and critical facts must be checked, and what is total correction/verification time including difficult/abandoned cases? |
| [Discharge-summary hypothesis](../../domains/hospital-care/discharge/summary-trace.md#template-baseline-and-source-linked-ai-draft) | Adjacent documentation evidence only: spoken outpatient conversation is not a multi-source inpatient discharge packet. | Approved checklist/template and original dated record lookup. Can the author verify every fact, negation, medication, patient/version and unresolved item without extra net burden? |
| [Prior-record reading/matching](../../domains/patient-access/registration/returning-walk-in.md#ai-assessment-for-reading-prior-records) and [claim-attachment indexing](../../domains/finance/private-insurance/reimbursement-trace.md#administrative-ai-comparison) | **No matching/OCR/attachment-index benchmark selected**; speech WER and ROUGE do not validate identity association, handwritten fields or claim completeness. | Issuer-scoped exact lookup, manual checklist, structured transfer and deterministic amount/reference checks. What are current ambiguous/missed-match rates and authorized correction/escalation roles? |
| [OT booking/change paperwork](../../domains/hospital-care/surgery-and-cssd/ot-register-trace.md#ordinary-controls-and-one-ai-paperwork-summary-hypothesis) and [software adoption evidence home](entities/evaluation-rollout-and-adoption.md) | F is adjacent operational forecasting, not a validation of the existing paperwork-summary hypothesis. No new forecasting hypothesis or U row created. | Existing appointment book/weekday counts, seasonal-naive/statistical forecast and human planning. Which authorized resource decision actually uses a forecast; how often is it overridden, and what measured error/cost or waiting change follows? |

The key missing comparison is **same-task human-reviewed quality and total burden together**, against the actual ordinary baseline, with named language/site/version, failure severity, uncertainty, all attempted cases and missing/censored outputs. Neither inference speed nor a benchmark score prices human correction; satisfaction does not establish safety. Approval and processing authority remain with the existing clinician/staff owners. No interview, private example, external processing, schema or implementation proposed as already authorized.

<a id="verification-and-stop-boundary"></a>

## Verification and stop boundary

Original full texts and exact tables were inspected: D versioned v3 HTML plus appendices (v1 explicitly superseded), S publisher HTML/author XML plus downloaded published Appendix1 DOCX text (A–C), F publisher HTML/author XML. No PDF visual check claimed; F PDF request returned429. Table identifiers and extraction/split discrepancies retained rather than resolved by assumption. Arithmetic checks:26.78−20.23=6.55pp;78+91=169;63+14+1=78;39/45=86.7%;51/52=98.08%;37/52=71.15%. Original aggregates only, no recordings/EMR rows or model runs. No broader source cycle or product/customer decision started.

<a id="same-task-corrected-quality-and-review-effort-gap"></a>

## Same-task corrected-quality and review-effort gap

**19 November2026 — row29 bounded method increment, PARTIAL.** This supplements the earlier D/S/F comparison without importing foreign performance or adding an AI hypothesis.

**Original:** Afshar et al., [A Pragmatic Randomized Controlled Trial of Ambient Artificial Intelligence to Improve Health Practitioner Well-Being](https://pmc.ncbi.nlm.nih.gov/articles/PMC12858090/), *NEJM AI*2025, DOI10.1056/aioa2500945; PMC author manuscript, final publication26November2025.

US ambulatory trial, August2024–March2025:66 practitioners,24-week randomized stepped wedge, usual documentation versus Abridge access; mixed models addressed practitioner/calendar effects. Abridge's10October2024 release included proprietary models; exact identifiers absent, later update reported. Documented consultations were predominantly in English; not Indian-language validation. Across71,487 notes,27,092 used AI; these are not all attempted recordings or independent practitioners.

**Endpoint mismatch:** audit-log note time was normalized to an eight-hour day. PDSQI-9 evaluated7,966 sampled **unedited** AI drafts against transcripts using an LLM judge, not practitioner-corrected notes. Human correction/review minutes, complete attempt/abandonment/error-severity accounting and matched corrected-quality/control comparisons were not established. Professional coders assessed billing alignment, a different endpoint. Open-label voluntary early-adopter selection limits generalisability; after-hours findings were sensitive to extremes.

UW Health/NIH funded the study; licenses were purchased, no vendor funding reported. Abridge supplied technical support/manuscript review. Separate disclosure forms remain uninspected: no no-conflict/independence claim.

**Research implication:** quality before correction, corrected quality, audit-log activity and active verification effort answer different questions. This original does not close the joint endpoint in [row29](../coverage-review.md#online-29). No foreign effect size imported, comparative safety asserted, product recommended or local trial performed. All37 hypotheses remain U; the earlier same-task gap remains open.

<a id="exact-discovery-and-inspection-ledger"></a>

### Exact discovery and inspection ledger

Two approved query objects executed **once together**, broad, without domains restriction or site tokens:

```json
[
  {"q":"randomized ambient AI scribe trial documentation quality editing verification time 2025"},
  {"q":"India clinical documentation AI study human correction verification time"}
]
```

Saved D/S/F and excluded preliminary extraction material read before discovery; local DOI/PMC/author search found no saved duplicate for the selected family. The bounded results did not identify a useful new Indian original jointly measuring the requested endpoints; this is not proof none exists. Reviews, vendor/news/social claims, datasets and unrelated clinical evaluations not adopted. Other foreign originals were visible but not opened: no second-study hunt.

**One new original family; two primary-document access attempts:** original PMC author-manuscript HTML succeeded; its linked [supplementary appendix](https://pmc.ncbi.nlm.nih.gov/articles/instance/12858090/bin/NIHMS2132550-supplement-appendix.pdf) returned only “Preparing to download”, not usable PDF content. The in-page appendix-reference click stayed on the same HTML; subsequent direct appendix link was the second document attempt. No retry, alternate host, paywall bypass or new query. Existing HTML locators revisited for complete methods, Tables1–2/footnotes, endpoint results, limitations and funding/acknowledgments. Supplementary tables, disclosure forms and protocol were **not inspected**. No numerical efficacy estimate adopted without those tables; no PDF download/render or full-PDF visual claim. No populated notes/transcripts, underlying data, code, consent records or tool trial accessed.

**Stop:** method distinction retained; corrected quality plus complete human verification burden remains a finite open gap. Row29 staysPARTIAL. No further source family/query/clinical advice/product decision/implementation or outreach initiated. Temporary edit snapshots/check script removed after navigation verification.
