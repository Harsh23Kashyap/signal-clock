import { arms, betaAt, updateNode, frameStats } from "./engine.mjs";
const $ = (id) => document.getElementById(id),
  lightColors = [
    "#345d8b",
    "#9d6018",
    "#6d6792",
    "#397764",
    "#a24f4f",
    "#586a74",
  ];
let index,
  run,
  arm = 0,
  frame = 0,
  node = 0,
  anchor = 0.9,
  timer = null,
  request = 0,
  wanted = 2;
const cache = new Map(),
  fmt = (v, d = 4) => Number(v).toFixed(d),
  signed = (v) => (v >= 0 ? "+" : "") + fmt(v),
  noteKey = () => `signal-clock-note-${run.id}`;
function stop() {
  clearInterval(timer);
  timer = null;
  $("play").textContent = "Play 12-second replay";
}
function scrollDesk() {
  $("desk").scrollIntoView({
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
  });
}
function options() {
  if (!index) return;
  const B = $("cadence").value,
    topology = $("topology").value,
    q = $("search").value.toLowerCase().trim();
  const selected = index.cases.filter(
    (c) =>
      (B === "all" || String(c.B) === B) &&
      (topology === "all" || c.topology === topology) &&
      `run ${c.id + 1} seed ${c.seed} ${c.topology} b ${c.B}`.includes(q),
  );
  $("case").replaceChildren(
    ...selected.map(
      (c) =>
        new Option(
          `Run ${c.id + 1} · seed ${c.seed} · B ${c.B} · ${c.topology}`,
          c.id,
        ),
    ),
  );
  if (!selected.length) {
    request++;
    stop();
    $("run-body").hidden = true;
    $("run-state").textContent =
      "No saved runs match. Clear the search or change the filters.";
    return;
  }
  choose(selected.some((c) => c.id === wanted) ? wanted : selected[0].id);
}
async function choose(id) {
  stop();
  wanted = Number(id);
  $("case").value = wanted;
  $("run-body").hidden = true;
  $("run-state").textContent = "Loading the saved trace…";
  const token = ++request;
  try {
    if (!cache.has(wanted)) {
      const response = await fetch(`cases/${wanted}.json`);
      if (!response.ok) throw new Error();
      const loaded = await response.json();
      if (
        loaded.id !== wanted ||
        loaded.arms?.length !== 5 ||
        loaded.steps?.length !== 121
      )
        throw new Error();
      cache.set(loaded.id, loaded);
    }
    if (token !== request) return;
    run = cache.get(wanted);
    frame = 0;
    arm = 0;
    node = 0;
    anchor = run.arms[arm].lambda[frame];
    $("run-state").replaceChildren();
    $("run-body").hidden = false;
    try {
      $("note").value = localStorage.getItem(noteKey()) || "";
      $("note-status").textContent = "";
    } catch {
      $("note-status").textContent =
        "Local notes are unavailable; export your review instead.";
    }
    render();
  } catch {
    if (token !== request) return;
    $("run-state").textContent = "The saved case could not be loaded. ";
    const b = document.createElement("button");
    b.textContent = "Retry loading run";
    b.onclick = () => choose(wanted);
    $("run-state").append(b);
  }
}
function openDesk() {
  if (!index) return;
  $("desk").hidden = false;
  options();
  scrollDesk();
}
function setFrame(value) {
  stop();
  frame = Number(value) / 10;
  anchor = run.arms[arm].lambda[frame];
  render();
}
function render() {
  const colors = document.body.classList.contains("dark")
    ? ["#a5c8ef", "#f3c27d", "#d0b3e8", "#a3d6b7", "#f3b1a5", "#b9cbd4"]
    : lightColors;
  const saved = run.arms[arm],
    step = run.steps[frame],
    stats = frameStats(run, arm, frame);
  $("case-caption").textContent =
    `Run ${run.id + 1} / seed ${run.seed} / mean refresh interval B = ${run.B} / ${run.topology === "ring" ? "directed ring" : "bidirectional path"} · authored scalar-state simulation`;
  $("time").value = step;
  $("time-output").textContent = `Step ${step}`;
  $("elapsed").textContent = step;
  $("fresh-count").textContent = run.fresh_counts[frame];
  for (const b of document.querySelectorAll("[data-arm]"))
    b.setAttribute("aria-pressed", String(Number(b.dataset.arm) === arm));
  $("spread").textContent = fmt(stats.spread);
  $("deviation").textContent = fmt(stats.deviation);
  const position = (i) => [100 + (i % 3) * 200, 100 + Math.floor(i / 3) * 100],
    beta = betaAt(run, arm, frame);
  const lines = run.links
    .map(([receiver, sender], k) => {
      const from =
          sender < 6 ? position(sender) : [sender === 6 ? 200 : 400, 22],
        to = position(receiver),
        chosen = receiver === node;
      return `<path class="link ${chosen ? (beta[k] >= 0 ? "accepted" : "rejected") : ""}" d="M${from[0]} ${from[1]}L${to[0]} ${to[1]}"/>`;
    })
    .join("");
  $("network").innerHTML =
    `<svg viewBox="0 0 600 240" aria-hidden="true">${lines}${[0, 1, 2, 3, 4, 5]
      .map((i) => {
        const [x, y] = position(i);
        return `<circle class="node ${i === node ? "chosen" : ""}" cx="${x}" cy="${y}" r="25"/><text class="${i === node ? "chosen-label" : ""}" x="${x}" y="${y + 8}" text-anchor="middle">${i + 1}</text>`;
      })
      .join(
        "",
      )}<rect class="malicious" x="178" y="1" width="44" height="42"/><text x="200" y="29" text-anchor="middle">M1</text><rect class="malicious" x="378" y="1" width="44" height="42"/><text x="400" y="29" text-anchor="middle">M2</text></svg><div class="node-buttons">${saved.states[frame].map((v, i) => `<button type="button" data-node="${i}" aria-pressed="${i === node}" aria-label="Robot ${i + 1}, value ${fmt(v)}">R${i + 1}<strong>${fmt(v, 2)}</strong></button>`).join("")}</div>`;
  for (const b of document.querySelectorAll("[data-node]"))
    b.onclick = () => {
      node = Number(b.dataset.node);
      anchor = saved.lambda[frame];
      render();
    };
  const x = (t) => 48 + (t / 1200) * 610,
    y = (v) => 224 - (v / 40) * 190;
  const paths = saved.states[0]
    .map(
      (_, i) =>
        `<polyline points="${saved.states.map((values, f) => `${x(run.steps[f])},${y(values[i])}`).join(" ")}" fill="none" stroke="${colors[i]}" stroke-width="${i === node ? 2.8 : 1.3}"/>`,
    )
    .join("");
  $("trajectory").innerHTML =
    `<title>Six saved state trajectories for ${arms[arm]}</title><desc>Nominal target5; displayed frame step${step}; current spread${fmt(stats.spread)}, maximum target deviation${fmt(stats.deviation)}.</desc>${[0, 5, 20, 40].map((v) => `<path d="M48 ${y(v)}H658" stroke="${v === 5 ? "var(--good)" : "var(--line)"}" stroke-dasharray="${v === 5 ? "6 4" : "0"}"/><text x="35" y="${y(v) + 4}" text-anchor="end">${v}</text>`).join("")}${[0, 400, 800, 1200].map((t) => `<text x="${x(t)}" y="249" text-anchor="middle">${t}</text>`).join("")}${paths}<path d="M${x(step)} 25V226" stroke="var(--ink)" stroke-dasharray="3 3"/>`;
  $("robot-legend").innerHTML = colors
    .map((c, i) => `<span style="--node-color:${c}">R${i + 1}</span>`)
    .join("");
  $("clock-note").textContent =
    step === 1200
      ? "Final recorded state. No new trust observation or next update is available at this frame."
      : `Round ${step}: ${run.fresh_flags[step] ? "a fresh observation arrived" : "the previous observation was repeated"}. ${arm < 3 ? "This arm accumulates the tag on every round." : "This arm accumulates only fresh tags."} The target line is 5.`;
  $("metric-rows").innerHTML = run.arms
    .map(
      (a, k) =>
        `<tr><td>${arms[k]}${k === arm ? " · selected" : ""}</td><td>${fmt(a.final_deviation)}</td><td>${fmt(a.final_range)}</td><td>${a.agreement_time === null ? "Not reached by 1200" : a.agreement_time}</td></tr>`,
    )
    .join("");
  $("extra-metrics").innerHTML = run.arms
    .map(
      (a, k) =>
        `<div class="extra-row"><span>${arms[k]} · mean trajectory error</span><strong>${fmt(a.trajectory_mean_absolute_error)}</strong></div>`,
    )
    .join("");
  $("suffix-note").textContent =
    `Selected arm: last observed classification error ${saved.last_observed_error_round === null ? "none" : `round ${saved.last_observed_error_round}`}. This is retrospective within the recorded horizon, not a certificate of future detection.`;
  renderUpdate();
}
function renderUpdate() {
  $("node-title").textContent = `Node ${node + 1} · ${arms[arm]}`;
  const terminal = frame === 120;
  $("anchor").disabled = terminal;
  $("restore-anchor").disabled = terminal;
  if (terminal) {
    $("anchor-output").textContent = "No next step";
    $("incoming").textContent =
      "Choose an earlier frame to calculate an update.";
    $("update-result").textContent = "The saved trace ends here.";
    return;
  }
  $("anchor").value = anchor;
  $("anchor-output").textContent = fmt(anchor, 6);
  const result = updateNode(run, arm, frame, node, anchor),
    custom = Math.abs(anchor - run.arms[arm].lambda[frame]) > 1e-12;
  $("incoming").innerHTML =
    `<div class="incoming-row"><span>Self R${node + 1} · included</span><strong>${fmt(result.current)}</strong></div>` +
    result.incoming
      .map(
        (v) =>
          `<div class="incoming-row ${v.trusted ? "" : "rejected"}"><span>${v.sender < 6 ? `R${v.sender + 1}` : `M${v.sender - 5}`} · ${v.trusted ? "accepted" : "rejected"}<br>trust sum ${fmt(v.beta)}</span><strong>${fmt(v.value)}</strong></div>`,
      )
      .join("");
  $("update-result").textContent =
    `${custom ? "Your calculation" : "Saved-weight calculation"}: next value ${fmt(result.next, 6)}. Saved actual next value ${fmt(run.arms[arm].next_states[frame][node], 6)}. Only one update is calculated.`;
}
function conditions() {
  $("condition-controls").replaceChildren(
    ...index.conditions.map((c) => {
      const b = document.createElement("button");
      b.type = "button";
      const delta =
        c.arms[4].mean_final_deviation - c.arms[3].mean_final_deviation;
      b.innerHTML = `<strong>B = ${c.B} / ${c.topology}</strong><span>Mean E − D: ${signed(delta)}</span><span>${c.arms[4].agreement_censored}/32 fresh/unique agreement times censored</span>`;
      b.onclick = () => {
        $("cadence").value = c.B;
        $("topology").value = c.topology;
        $("search").value = "";
        $("desk").hidden = false;
        options();
        scrollDesk();
      };
      return b;
    }),
  );
  $("conditions").hidden = false;
}
function download(filename, body, type) {
  const url = URL.createObjectURL(new Blob([body], { type })),
    a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  $("note-status").textContent = "Export prepared for download.";
}
$("open-desk").onclick = openDesk;
$("close-desk").onclick = () => {
  stop();
  $("desk").hidden = true;
  $("open-desk").focus();
};
$("cadence").onchange = options;
$("topology").onchange = options;
$("search").oninput = options;
$("case").onchange = () => choose($("case").value);
for (const b of document.querySelectorAll("[data-arm]"))
  b.onclick = () => {
    stop();
    arm = Number(b.dataset.arm);
    anchor = run.arms[arm].lambda[frame];
    render();
  };
$("time").oninput = () => setFrame($("time").value);
$("back-step").onclick = () => setFrame(Math.max(0, run.steps[frame] - 10));
$("next-step").onclick = () => setFrame(Math.min(1200, run.steps[frame] + 10));
$("reset").onclick = () => setFrame(0);
$("play").onclick = () => {
  if (timer) {
    stop();
    return;
  }
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setFrame(frame === 120 ? 0 : run.steps[frame] + 10);
    return;
  }
  frame = 0;
  anchor = run.arms[arm].lambda[0];
  render();
  $("play").textContent = "Pause replay";
  timer = setInterval(() => {
    frame++;
    anchor = run.arms[arm].lambda[frame];
    render();
    if (frame === 120) stop();
  }, 100);
};
new IntersectionObserver(
  (entries) => {
    if (!entries[0].isIntersecting) stop();
  },
  { threshold: 0 },
).observe($("network"));
document.addEventListener("visibilitychange", () => {
  if (document.hidden) stop();
});
$("anchor").oninput = () => {
  anchor = Number($("anchor").value);
  renderUpdate();
};
$("restore-anchor").onclick = () => {
  anchor = run.arms[arm].lambda[frame];
  renderUpdate();
};
$("note").oninput = () => {
  try {
    localStorage.setItem(noteKey(), $("note").value);
    $("note-status").textContent = "Note saved on this device.";
  } catch {
    $("note-status").textContent =
      "Local storage unavailable; export the note instead.";
  }
};
$("clear-note").onclick = () => {
  $("note").value = "";
  try {
    localStorage.removeItem(noteKey());
    $("note-status").textContent = "Note cleared.";
  } catch {
    $("note-status").textContent = "Local storage unavailable.";
  }
};
$("json-export").onclick = () =>
  download(
    `signal-clock-run-${run.id + 1}.json`,
    JSON.stringify(
      {
        project: "Signal Clock",
        paper: index.paper,
        protocol_commit: index.protocol_commit,
        assumptions: index.assumptions,
        saved_case: run,
        selection: { arm, frame, step: run.steps[frame], node },
        note: $("note").value,
        user_one_step_calculation:
          frame === 120 ? null : updateNode(run, arm, frame, node, anchor),
      },
      null,
      2,
    ),
    "application/json",
  );
$("csv-export").onclick = () => {
  const rows = [
    ["run", "arm", "step", "robot", "saved_value", "nominal_target"],
  ];
  run.arms.forEach((a) =>
    a.states.forEach((values, f) =>
      values.forEach((v, i) =>
        rows.push([run.id + 1, a.arm, run.steps[f], i + 1, v, run.nominal]),
      ),
    ),
  );
  download(
    `signal-clock-run-${run.id + 1}.csv`,
    rows.map((r) => r.join(",")).join("\n") + "\n",
    "text/csv",
  );
};
$("theme").onclick = () => {
  const dark = document.body.classList.toggle("dark");
  $("theme").textContent = dark ? "Light view" : "Dark view";
  $("theme").setAttribute("aria-pressed", String(dark));
  if (run && !$("run-body").hidden) render();
};
async function loadIndex() {
  $("open-desk").disabled = true;
  try {
    const response = await fetch("index.json");
    if (!response.ok) throw new Error();
    index = await response.json();
    if (index.cases?.length !== 192) throw new Error();
    $("catalog-state").replaceChildren();
    $("open-desk").disabled = false;
    conditions();
  } catch {
    $("catalog-state").textContent =
      "The saved run index could not be loaded. ";
    const b = document.createElement("button");
    b.textContent = "Retry loading index";
    b.onclick = loadIndex;
    $("catalog-state").append(b);
  }
}
loadIndex();
