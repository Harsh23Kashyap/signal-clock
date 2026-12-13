export const arms = [
  "Wall / repeated",
  "Rate / repeated",
  "Fresh / repeated",
  "Rate / unique",
  "Fresh / unique",
];
export function betaAt(run, arm, frame) {
  return arm < 3 ? run.beta_repeated[frame] : run.beta_unique[frame];
}
export function updateNode(run, arm, frame, node, anchor) {
  if (!Number.isFinite(anchor) || anchor < 0 || anchor > 1)
    throw new Error("Anchor weight must be between 0 and 1.");
  if (!Number.isInteger(node) || node < 0 || node > 5)
    throw new Error("Select a legitimate node.");
  if (frame === run.steps.length - 1)
    throw new Error("No next update recorded at the final frame.");
  const beta = betaAt(run, arm, frame),
    states = run.arms[arm].states[frame];
  const incoming = run.links.flatMap(([receiver, sender], k) =>
    receiver === node
      ? [
          {
            sender,
            beta: beta[k],
            trusted: beta[k] >= 0,
            value: sender < 6 ? states[sender] : 40,
          },
        ]
      : [],
  );
  const accepted = incoming.filter((x) => x.trusted);
  const mixed =
    (states[node] + accepted.reduce((s, x) => s + x.value, 0)) /
    (accepted.length + 1);
  return {
    node,
    anchor,
    initial: run.initial[node],
    current: states[node],
    incoming,
    mixed,
    next: anchor * run.initial[node] + (1 - anchor) * mixed,
  };
}
export function frameStats(run, arm, frame) {
  const values = run.arms[arm].states[frame];
  return {
    spread: Math.max(...values) - Math.min(...values),
    deviation: Math.max(...values.map((v) => Math.abs(v - run.nominal))),
  };
}
