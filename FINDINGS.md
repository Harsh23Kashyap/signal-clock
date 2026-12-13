# Freshness-clock diagnostic — results

## Primary finding

The observed-freshness clock does not improve final deviation over the stronger known-mean-rate clock when both deduplicate trust evidence. Across the128prespecified B8/32cases, fresh-minus-rate mean maximum deviation is +0.0036577051603951354; lower would be better. The seed-cluster95% interval is [−0.051593469300195115,+0.06288926525137994], including zero. There are58better cases,67worse cases and3ties at1e-10. No tuning or case deletion followed these outcomes.

These are new authored simulations of the printed equations, not executions of the authors' implementation. The common refresh process is synthetic and the shared trusted freshness counter is an experimental assumption. Repeated tags depart from the paper's main i.i.d. trust model; this is not a counterexample to its theorem or a physical security result.

## Agreement is a separate outcome

The wall-clock/repeated-tag arm can reach finite-horizon agreement while remaining far from the correct nominal target. For B8, its mean final deviation is26.0185 with61/64target failures; among63uncensored agreement times the median is562steps. For B32, its mean deviation is33.2737 with64/64target failures; among59uncensored times the median is624steps. A low disagreement range alone is therefore an inadequate success criterion in this authored stress test.

Rate-adjusted and freshness-clock controls reduce deviation relative to that wall-clock arm, but none of their B8/32runs reaches sustained range≤.1 within the1200-step recorded horizon. All also fail the final target-deviation≤.1criterion. Their improvement on one axis must not be presented as task completion or overall superiority.

With deduplication, mean final deviation for rate versus fresh clocks is1.29209versus1.32624atB8, and4.22375versus4.19691atB32. The primary paired comparison remains inconclusive. All64B1negative-control cases produce five exactly identical trajectories. The B1group has one target failure despite everyone reaching finite-horizon agreement.

## Execution and verification

192cases,960arm runs,6,912,000scalar state updates. Six legitimate robots, two malicious senders, directed-ring and bidirectional-path topologies,32hash-seeded streams and three refresh intervals. The nominal Perron-weighted target is5for both symmetric initial configurations. Fresh input tags, flags and all trajectories are saved.

A separate scalar implementation independently reconstructs every state update, trust classification, confidence weight, metric and censored agreement time. It verifies606,985retrospective instances of the paper's existing projected-bias identity after the last classification error in each recorded trace. The last observed error is not proof of ultimate classification beyond the horizon and is not used by any control. A supplemental checker validates secondary summaries and produces the prespecified B/topology groups without modifying the frozen initial outputs.

The protocol, inputs, runner and checker were committed atfa581e4before scoring. First scientific results are retained atbcf1e82. The same fresh run reproduced all three output artifacts byte for byte. FRESH_PROOF.json records hashes and boundaries. No original author simulation or hardware performance is claimed. No original code was located in the limited paper/lab/title search; this is not a claim that no code exists anywhere.

## Remaining work

The application and publication are separate pending work. Its review workflow should expose all five controls, correctness versus agreement, repeated observations and fresh-event counts, a conditional one-update calculation and source-bound export. These findings do not establish recruiting availability. No Gmail, email or forms were used.
