# Signal Clock

An evidence-review application related to **Confidence Boosts Trust-Based Resilience in Cooperative Multi-Robot Systems**, by Luca Ballotta, Áron Vékássy, Stephanie Gil and Michal Yemini.

[Open Signal Clock](https://harsh23kashyap.github.io/signal-clock/) · [Paper](https://arxiv.org/abs/2506.08807v2) · [Research findings](FINDINGS.md) · [Frozen protocol](PROTOCOL.md)

The study asks whether counting fresh trust observations helps a consensus protocol when tags persist across multiple communication rounds. It compares five controls on the same authored inputs. The proposed fresh-evidence clock does not establish an improvement over the stronger known-mean-rate, deduplicated control: 58 cases improve, 67 worsen and 3 tie; mean deviation change +0.00366, with a seed-cluster interval [−0.05159, +0.06289]. Positive is worse.

The application keeps agreement and correctness separate. Inspect all 192 cases, five controls and 121 projected frames per run; compare state trajectories, trusted neighbors, fresh-event counts and censored agreement times. A one-update calculator changes only the anchor weight on a saved state. Its output is labelled as a user calculation, not a new long-term simulation. Export complete reviews or projected trajectories; local notes stay in the browser.

## What ran

192 authored cases, 960 control runs and 6,912,000 state updates. An independent implementation follows the paper's printed equations. This is not the authors' original source code, their original simulation corpus, or a robot/radio experiment. The common trusted freshness timestamp is an experimental assumption, not a decentralized secure service. The repeated-tag conditions depart from the main independent-observation model.

The protocol, inputs, runner and checker were committed at fa581e4 before scoring. A scalar checker independently reconstructs every update, classification and metric; it also checks 606,985 instances of the paper's existing projected-bias identity. All 64 independent-every-round negative controls have exactly identical trajectories across five arms. A fresh run reproduced three complete scientific outputs byte for byte. See [FRESH_PROOF.json](FRESH_PROOF.json), [SOURCE.md](SOURCE.md) and [PAPER_READ_COVERAGE.json](PAPER_READ_COVERAGE.json).

The frozen findings file records the research checkpoint before the application was built. Its pending-application paragraph describes that earlier stage. Current interface validation is in [LOCAL_QA.md](LOCAL_QA.md); deployment validates the complete release manifest and protected scientific files separately.

## Run and check

Use Python 3.12 and install `REQUIREMENTS_LOCK.txt`. The application itself is static and has no server-side inference.

```sh
python study/check.py results/first
python study/check_site.py
python study/check_manifest.py
node study/check_engine.mjs
python3 -m http.server 4563 --directory website
```

To repeat the scientific run, use `python study/run.py results/another-fresh-run`, then `python study/check.py results/another-fresh-run`. The runner refuses an existing directory. Preserve the original results and compare all three files with the new run. The first full trajectory file is about 43 MiB. The separately retained local fresh copy is not duplicated in this repository; its hashes and byte-equality checks are recorded in FRESH_PROOF.

The public data loads on demand. It contains 696,960 projected state values and 691,200 source next-step values, checked against the complete arrays. The browser engine verifies every next step and 2,764,800 custom-anchor calculations. These are deterministic checks, not additional scientific trials.

No physical-security guarantee, universal performance gain, new convergence theorem, recruitment availability, affiliation or endorsement is implied. No mail or forms are sent by this application.
