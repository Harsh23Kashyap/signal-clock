# Freshness-clock diagnostic — prospective registration

## Question and source

Does an observed fresh-evidence count improve finite-horizon deviation relative to a mean-rate-adjusted confidence schedule when trust tags repeat between sensor refreshes? Source: Ballotta etal., Confidence Boosts Trust-Based Resilience, arXiv2506.08807v2. Equations2–4 and RES are implemented independently. The original implementation and original seed corpus were not located or executed.

## Fixed cohort

32hash-seeded observation streams ×3mean refresh intervals B∈{1,8,32} ×2legitimate topologies =192pairedcases. Six legitimate robots and two malicious senders. Topologies are a directed ring (each receiver takes its predecessor) and a bidirectional path (endpoints have one legitimate neighbor, interiors two). Every legitimate receiver also has exactly one malicious in-neighbor, alternating malicious IDs6/7. Include self in each weighted average. Initial legitimate values are[8,8,8,2,2,2]; malicious senders always broadcast40. Both legitimate-only graphs are primitive. Their stationary weights are uniform for the ring, and proportional to(degree+1)=[2,3,3,3,3,2] for the path; both nominal targets equal5 by symmetry. Independently verify stationarity.

At t0 all links receive a fresh trust observation. Thereafter a common refresh event occurs with probability1/B independently each round. Fresh trust values are independent Beta(1.5,1) for legitimate links and Beta(.75,1) for malicious links. Hold the previous tag when no refresh occurs. The same chronological tags and refresh flags are used for every arm. Store all inputs before outcome evaluation. The common refresh flag represents trusted timestamp metadata available to the experiment, not a new malicious-identity oracle. It is a centralized/common-clock assumption, not a decentralized wireless implementation. Repeated observations lie outside the paper's main i.i.d. analysis; no theorem refutation is claimed.

## Arms and budget

Horizon1200state updates; c=.9 and gamma=.015 fixed before scoring. Let n_t be the number of fresh events strictly after the initial event up to and including roundt.

A wall/repeated: beta adds alpha−.5 every round; lambda=.9exp(−.015t).
B rate/repeated: same beta; lambda=.9exp(−.015t/B).
C fresh/repeated: same beta; lambda=.9exp(−.015n_t).
D rate/unique: beta adds alpha−.5 only on fresh events; lambda=.9exp(−.015t/B).
E fresh/unique: beta adds only fresh evidence; lambda=.9exp(−.015n_t).

Primary comparison E−D controls deduplication and uses the known mean refresh interval as a stronger baseline. A/B/C contrasts are descriptive. For B1 every arm must be exactly equivalent; treat failure as an implementation defect, not scientific evidence. No parameter search, retuning or outcome-based removal. Confidence schedules never use true attacker labels or final classification time.

## Outcomes and uncertainty

Primary per-case outcome: maximum absolute deviation from nominal target5 among legitimate states at t1200. Smaller is better. Primary estimand averages E−D over the four correlated settings per seed with B8/32 and the two graphs, then averages over32seeds. Report a deterministic paired seed-cluster bootstrap95% percentile interval,10000resamples,seed8173. B1 is a negative control and excluded from this primary average by design.

Always also report final disagreement range, mean absolute trajectory error across six robots/all1200post-update times, and finite-horizon agreement time: first t for which range≤.1 at every later saved time through1200. This is finite-horizon agreement, not a claim about all future time. If no such t exists, mark censored and retain it. Report final target failures(max deviation>.1), wins/ties/losses(1e-10), rates byB/topology and all regressions. A lower deviation with slower/worse agreement is a tradeoff, not overall superiority.

Save every state step, lambda, classification count and beta/fresh inputs. Independently reconstruct EqRES with scalar loops for all cases/arms/steps; check state bounds, row weights, target, agreement/censoring, metrics and the primary bootstrap. After the final classification error in the recorded horizon, verify the paper's existing Perron-projected bias recurrence for the remaining recorded steps. This is a retrospective identity; the observed last error is not a deployable certificate of ultimate classification.

Freeze inputs/runner/checker before scoring. Preserve first failures. Repeat the same run into a fresh directory, compare complete artifacts and seal scientific files. App should expose a useful evidence-clock audit, with all arms/regressions and exact exports. No real robot, communication stack, original benchmark reproduction, new convergence proof, universal improvement or outreach claim.
